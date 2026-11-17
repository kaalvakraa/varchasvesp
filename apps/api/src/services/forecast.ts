import { and, asc, eq, sql } from "drizzle-orm";
import { tables, type Tx } from "@varchasv/db";
import { balanceAfter, businessDate, commitments, dec, emiSchedule, money, totalInterest } from "@varchasv/domain";
import { audit } from "../lib/audit.js";
import { badRequest, conflict, notFound } from "../lib/errors.js";
import { resolveCompany } from "./accounting.js";

interface Actor { tenantId: string; userId: string; ip?: string | undefined }

export interface LoanInput { name: string; lenderAccountId?: string | null | undefined; principal: string; annualRate: string; firstEmiOn: string; months: number; note?: string | undefined }

async function checkLender(tx: Tx, companyId: string, accountId: string) {
  const [a] = await tx.select({ companyId: tables.accounts.companyId }).from(tables.accounts).where(eq(tables.accounts.id, accountId));
  if (!a || a.companyId !== companyId) throw badRequest("unknown_account");
}

export async function createLoan(tx: Tx, actor: Actor, input: LoanInput) {
  const company = await resolveCompany(tx);
  if (!dec(input.principal).gt(0)) throw badRequest("amount_required");
  if (dec(input.annualRate).lt(0) || dec(input.annualRate).gt(100)) throw badRequest("invalid_rate");
  if (!Number.isInteger(input.months) || input.months < 1 || input.months > 600) throw badRequest("invalid_months");
  if (input.lenderAccountId) await checkLender(tx, company.id, input.lenderAccountId);
  const [dup] = await tx.select({ id: tables.loanPlans.id }).from(tables.loanPlans).where(and(eq(tables.loanPlans.companyId, company.id), eq(tables.loanPlans.status, "active"), sql`lower(${tables.loanPlans.name}) = lower(${input.name.trim()})`));
  if (dup) throw conflict("name_taken");
  const [row] = await tx.insert(tables.loanPlans).values({
    tenantId: actor.tenantId, companyId: company.id, name: input.name.trim(), lenderAccountId: input.lenderAccountId ?? null, principal: money(input.principal),
    annualRate: dec(input.annualRate).toFixed(4), firstEmiOn: input.firstEmiOn, months: input.months, note: input.note?.trim() || null, createdBy: actor.userId,
  }).returning();
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "create", entity: "loan_plan", entityId: row!.id, after: { name: row!.name, principal: row!.principal, months: row!.months }, ip: actor.ip });
  return row!;
}

export async function listLoans(tx: Tx, today = businessDate()) {
  const company = await resolveCompany(tx);
  const rows = await tx.select({ l: tables.loanPlans, lender: sql<string | null>`(select name from accounts where id = ${tables.loanPlans.lenderAccountId})` })
    .from(tables.loanPlans).where(eq(tables.loanPlans.companyId, company.id)).orderBy(asc(tables.loanPlans.firstEmiOn));
  return rows.map(({ l, lender }) => {
    const schedule = emiSchedule({ principal: l.principal, annualRatePercent: l.annualRate, months: l.months, firstEmiOn: l.firstEmiOn });
    const paid = schedule.filter((r) => r.date <= today).length;
    const next = schedule.find((r) => r.date > today) ?? null;
    return {
      id: l.id, name: l.name, lender, lenderAccountId: l.lenderAccountId, principal: l.principal, annualRate: l.annualRate, firstEmiOn: l.firstEmiOn, months: l.months, status: l.status, note: l.note,
      emi: schedule[0]!.emi, totalInterest: totalInterest(schedule), instalmentsDue: paid, owedNow: l.status === "closed" ? "0.00" : balanceAfter(schedule, paid), next,
      schedule,
    };
  });
}

export async function closeLoan(tx: Tx, actor: Actor, id: string) {
  const [l] = await tx.select().from(tables.loanPlans).where(eq(tables.loanPlans.id, id)).for("update");
  if (!l) throw notFound();
  if (l.status === "closed") throw conflict("already_closed");
  await tx.update(tables.loanPlans).set({ status: "closed" }).where(eq(tables.loanPlans.id, id));
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "loan_plan", entityId: id, after: { status: "closed" }, ip: actor.ip });
}

export interface CapexInput { name: string; plannedOn: string; amount: string; usefulLifeMonths?: number | null | undefined; fundedByLoanId?: string | null | undefined; note?: string | undefined }

export async function createCapex(tx: Tx, actor: Actor, input: CapexInput) {
  const company = await resolveCompany(tx);
  if (!dec(input.amount).gt(0)) throw badRequest("amount_required");
  if (input.fundedByLoanId) {
    const [loan] = await tx.select({ companyId: tables.loanPlans.companyId }).from(tables.loanPlans).where(eq(tables.loanPlans.id, input.fundedByLoanId));
    if (!loan || loan.companyId !== company.id) throw badRequest("unknown_loan");
  }
  const [row] = await tx.insert(tables.capexPlans).values({
    tenantId: actor.tenantId, companyId: company.id, name: input.name.trim(), plannedOn: input.plannedOn, amount: money(input.amount), usefulLifeMonths: input.usefulLifeMonths ?? null,
    fundedByLoanId: input.fundedByLoanId ?? null, note: input.note?.trim() || null, createdBy: actor.userId,
  }).returning();
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "create", entity: "capex_plan", entityId: row!.id, after: { name: row!.name, amount: row!.amount, plannedOn: row!.plannedOn }, ip: actor.ip });
  return row!;
}

export async function listCapex(tx: Tx) {
  const company = await resolveCompany(tx);
  return tx.select({ c: tables.capexPlans, loan: sql<string | null>`(select name from loan_plans where id = ${tables.capexPlans.fundedByLoanId})` })
    .from(tables.capexPlans).where(eq(tables.capexPlans.companyId, company.id)).orderBy(asc(tables.capexPlans.plannedOn))
    .then((rows) => rows.map(({ c, loan }) => ({ ...c, fundedBy: loan, monthlyDepreciation: c.usefulLifeMonths ? money(dec(c.amount).div(c.usefulLifeMonths)) : null })));
}

export async function setCapexStatus(tx: Tx, actor: Actor, id: string, status: "planned" | "done" | "cancelled") {
  const [row] = await tx.update(tables.capexPlans).set({ status }).where(eq(tables.capexPlans.id, id)).returning({ id: tables.capexPlans.id });
  if (!row) throw notFound();
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "capex_plan", entityId: id, after: { status }, ip: actor.ip });
}

/** Cash going out month by month: instalments of active loans (principal and interest) and planned capital spending not paid for by a loan. */
export async function commitmentForecast(tx: Tx, months = 12, from = businessDate().slice(0, 7)) {
  if (!/^\d{4}-\d{2}$/.test(from)) throw badRequest("invalid_period");
  if (!Number.isInteger(months) || months < 1 || months > 60) throw badRequest("invalid_months");
  const company = await resolveCompany(tx);
  const loans = await tx.select().from(tables.loanPlans).where(and(eq(tables.loanPlans.companyId, company.id), eq(tables.loanPlans.status, "active")));
  const capex = await tx.select().from(tables.capexPlans).where(and(eq(tables.capexPlans.companyId, company.id), eq(tables.capexPlans.status, "planned")));
  const rows = commitments(
    loans.map((l) => ({ id: l.id, name: l.name, principal: l.principal, annualRatePercent: l.annualRate, months: l.months, firstEmiOn: l.firstEmiOn })),
    capex.map((c) => ({ id: c.id, name: c.name, plannedOn: c.plannedOn, amount: c.amount, fundedByLoanId: c.fundedByLoanId })), from, months,
  );
  const sum = (k: "principal" | "interest" | "capex" | "total") => money(rows.reduce((s, r) => s.plus(r[k]), dec(0)));
  return { from, months, rows, totals: { principal: sum("principal"), interest: sum("interest"), capex: sum("capex"), total: sum("total") } };
}
