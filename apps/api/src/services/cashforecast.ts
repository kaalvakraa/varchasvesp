import { and, asc, eq, sql } from "drizzle-orm";
import { tables, type Tx } from "@varchasv/db";
import { WEEKS, businessDate, compareCash, dec, emiSchedule, money, nextGstDates, type CashAssumptions, type CashBase } from "@varchasv/domain";
import { audit } from "../lib/audit.js";
import { badRequest, conflict, notFound } from "../lib/errors.js";
import { accountBalances, resolveCompany } from "./accounting.js";
import { outstanding } from "./returns.js";
import { scenarioBaseline } from "./scenarios.js";

/**
 * The thirteen week cash view over the books. The base is read from the ledger as it stands (cash and bank, open customer and supplier bills by
 * due date, the GST balance, loan instalments and planned capital spending from the loan and capex plans) plus the last thirteen weeks' pace;
 * the pure model in the domain package works the weeks out for the base case and for each what-if. Saved what-ifs keep only their assumptions.
 */
interface Actor { tenantId: string; userId: string; ip?: string | undefined }

const addDays = (d: string, n: number) => new Date(Date.parse(`${d}T00:00:00Z`) + n * 86_400_000).toISOString().slice(0, 10);
const GST_KEYS = ["output_cgst", "output_sgst", "output_utgst", "output_igst", "output_cess", "input_cgst", "input_sgst", "input_utgst", "input_igst", "input_cess"];

export async function cashBase(tx: Tx, today = businessDate()): Promise<CashBase & { from: string; to: string; gstBalance: string }> {
  const company = await resolveCompany(tx);
  const baseline = await scenarioBaseline(tx, today);
  const end = addDays(today, WEEKS * 7 - 1);
  const items = async (kind: "receivable" | "payable") => (await outstanding(tx, company.id, kind, today)).rows.flatMap((r) => r.openItems).filter((i) => dec(i.amount).isPositive()).map((i) => ({ date: i.dueOn, amount: i.amount }));

  // The last thirteen weeks' pace, with GST, since that is what customers pay and suppliers are paid.
  const since = addDays(today, -90);
  const [pace] = await tx.execute<{ credit: string; cash: string; purchases: string }>(sql`
    select
      (coalesce((select sum(total) from sales_invoices where company_id = ${company.id} and status <> 'cancelled' and date between ${since}::date and ${today}::date), 0)
        - coalesce((select sum(total) from credit_notes where company_id = ${company.id} and status <> 'cancelled' and date between ${since}::date and ${today}::date), 0))::text as credit,
      coalesce((select sum(total) from pos_bills where company_id = ${company.id} and status = 'paid' and date between ${since}::date and ${today}::date), 0)::text as cash,
      (coalesce((select sum(total) from purchase_bills where company_id = ${company.id} and status = 'posted' and date between ${since}::date and ${today}::date), 0)
        - coalesce((select sum(total) from purchase_returns where company_id = ${company.id} and status = 'posted' and date between ${since}::date and ${today}::date), 0))::text as purchases`);
  const weekly = (v: string | undefined) => money(dec(v ?? "0").isNegative() ? 0 : dec(v ?? "0").div(13));

  // GST: what the books owe now (output less input) falls due on the next 20th, and the same amount is assumed for the two after it.
  const gstAccounts = await tx.execute<{ id: string }>(sql`select id from accounts where company_id = ${company.id} and key = any(${sql.raw(`array[${GST_KEYS.map((k) => `'${k}'`).join(",")}]`)})`);
  const ids = new Set([...gstAccounts].map((g) => g.id));
  const balance = (await accountBalances(tx, company.id, null, today)).filter((r) => ids.has(r.accountId)).reduce((s, r) => s.plus(r.closing), dec(0)); // debit positive: output is credit
  const payable = balance.isNegative() ? balance.neg() : dec(0);
  const gstDue = payable.gt(0) ? nextGstDates(today, 3).filter((d) => d <= end).map((date) => ({ date, amount: money(payable) })) : [];

  const loans = await tx.select().from(tables.loanPlans).where(and(eq(tables.loanPlans.companyId, company.id), eq(tables.loanPlans.status, "active")));
  const capex = await tx.select().from(tables.capexPlans).where(and(eq(tables.capexPlans.companyId, company.id), eq(tables.capexPlans.status, "planned"), sql`${tables.capexPlans.fundedByLoanId} is null`));
  const loanInstalments = loans.flatMap((l) => emiSchedule({ principal: l.principal, annualRatePercent: l.annualRate, months: l.months, firstEmiOn: l.firstEmiOn }).filter((r) => r.date >= today && r.date <= end).map((r) => ({ date: r.date, amount: r.emi })));
  const plannedCapex = capex.map((c) => ({ date: c.plannedOn < today ? today : c.plannedOn, amount: c.amount })).filter((c) => c.date <= end);

  return {
    start: today, from: today, to: end, openingCash: baseline.cash, receivables: await items("receivable"), payables: await items("payable"),
    weeklyCreditSales: weekly(pace?.credit), weeklyCashSales: weekly(pace?.cash), weeklyPurchases: weekly(pace?.purchases), weeklyCosts: money(dec(baseline.operatingCost).div(52)),
    receivableDays: baseline.receivableDays, payableDays: baseline.payableDays, gstDue, loanInstalments, plannedCapex, gstBalance: money(payable),
  };
}

export type Assumptions = Partial<CashAssumptions>;

/** The base case and each what-if for the next thirteen weeks, with the figures the base was built from so a person can see what the weeks rest on. */
export async function runCash(tx: Tx, scenarios: { name: string; assumptions: Assumptions }[], today = businessDate()) {
  if (scenarios.length > 6) throw badRequest("too_many_scenarios");
  const base = await cashBase(tx, today);
  const { from, to, gstBalance, ...model } = base;
  return {
    asOf: today, from, to,
    basis: {
      openingCash: base.openingCash, receivableDays: base.receivableDays, payableDays: base.payableDays, weeklyCreditSales: base.weeklyCreditSales, weeklyCashSales: base.weeklyCashSales,
      weeklyPurchases: base.weeklyPurchases, weeklyCosts: base.weeklyCosts, openReceivables: money(base.receivables.reduce((s, r) => s.plus(r.amount), dec(0))), openPayables: money(base.payables.reduce((s, r) => s.plus(r.amount), dec(0))),
      gstPayable: gstBalance, loanInstalments: money(base.loanInstalments.reduce((s, r) => s.plus(r.amount), dec(0))), plannedCapex: money(base.plannedCapex.reduce((s, r) => s.plus(r.amount), dec(0))),
    },
    ...compareCash(model, scenarios),
  };
}

export async function saveCashScenario(tx: Tx, actor: Actor, input: { name: string; assumptions: Assumptions; note?: string | null | undefined }) {
  const name = input.name.trim();
  if (!name) throw badRequest("name_required");
  const company = await resolveCompany(tx);
  const [dup] = await tx.select({ id: tables.cashScenarios.id }).from(tables.cashScenarios).where(sql`${tables.cashScenarios.companyId} = ${company.id} and lower(${tables.cashScenarios.name}) = lower(${name})`);
  if (dup) throw conflict("scenario_name_taken");
  const [row] = await tx.insert(tables.cashScenarios).values({ tenantId: actor.tenantId, companyId: company.id, name, assumptions: input.assumptions as Record<string, unknown>, note: input.note?.trim() || null, createdBy: actor.userId }).returning();
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "create", entity: "cash_scenario", entityId: row!.id, after: { name }, ip: actor.ip });
  return { id: row!.id };
}

export async function listCashScenarios(tx: Tx) {
  const company = await resolveCompany(tx);
  const rows = await tx.select().from(tables.cashScenarios).where(eq(tables.cashScenarios.companyId, company.id)).orderBy(asc(tables.cashScenarios.name));
  return rows.map((r) => ({ id: r.id, name: r.name, note: r.note, assumptions: r.assumptions as Assumptions, createdAt: r.createdAt.toISOString() }));
}

export async function deleteCashScenario(tx: Tx, actor: Actor, id: string) {
  const gone = await tx.delete(tables.cashScenarios).where(eq(tables.cashScenarios.id, id)).returning({ name: tables.cashScenarios.name });
  if (!gone.length) throw notFound();
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "delete", entity: "cash_scenario", entityId: id, before: { name: gone[0]!.name }, ip: actor.ip });
}
