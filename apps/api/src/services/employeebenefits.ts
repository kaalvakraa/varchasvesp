import { and, asc, eq, gt, isNull, lte, or, sql } from "drizzle-orm";
import { tables, type Tx } from "@varchasv/db";
import { benefitProvision, dec, fiscalYearOf, money, provisionTrueUp } from "@varchasv/domain";
import { audit, diff } from "../lib/audit.js";
import { badRequest } from "../lib/errors.js";
import { isCalendarDate } from "../lib/validation.js";
import { accountBalances, postVoucher, resolveCompany } from "./accounting.js";
import { resolvePostingAccountIds } from "./ledgerparameters.js";
import { gratuityCapOn, gratuityWagesOn, leaveBalances, payrollSettings, structureOn } from "./hr.js";

interface Actor { tenantId: string; userId: string; ip?: string | undefined }

const ACCOUNTS = ["gratuity_expense", "gratuity_provision", "leave_encashment_expense", "leave_encashment_provision"] as const;

/** A provision held: the credit balance on its account at the date. */
const heldOn = (rows: Awaited<ReturnType<typeof accountBalances>>, id: string) => {
  const bal = rows.find((r) => r.accountId === id);
  return bal ? dec(bal.closing).neg() : dec(0);
};

/**
 * CA-005. Gratuity and leave encashment provided at a balance-sheet date, not only expensed when someone leaves.
 *
 * For each employee on the rolls at `asOf` the required closing provision is worked out by formula (domain `benefitProvision`:
 * last drawn wages x 15/26 x completed years, capped, five years' service or one for fixed-term employees; encashable leave
 * x wages / 26), with wages per the Labour Codes 50% rule. At the year end (31 March) an actuary's figure recorded for that
 * year replaces the formula for that benefit. The difference from the provision already held is the entry to post, so a
 * second run for the same date finds nothing to post.
 */
export async function benefitProvisionWorking(tx: Tx, asOf: string, companyId?: string) {
  if (!isCalendarDate(asOf)) throw badRequest("invalid_date");
  const company = await resolveCompany(tx, companyId);
  const settings = await payrollSettings(tx, company.id);
  const cap = await gratuityCapOn(tx, asOf);
  const fy = fiscalYearOf(asOf);
  const staff = await tx.select().from(tables.employees).where(and(
    eq(tables.employees.companyId, company.id), lte(tables.employees.joinedOn, asOf), or(isNull(tables.employees.leftOn), gt(tables.employees.leftOn, asOf)),
  )).orderBy(asc(tables.employees.code));

  const lines = [];
  let gratuityTotal = dec(0);
  let leaveTotal = dec(0);
  const noStructure: string[] = [];
  for (const e of staff) {
    const s = await structureOn(tx, e.id, asOf);
    if (!s) { noStructure.push(e.code); continue; }
    const wages = gratuityWagesOn(s.components, settings, asOf, e);
    const balances = await leaveBalances(tx, e.id, fy.label);
    const encashable = balances.types.filter((t) => t.encashable).reduce((sum, t) => sum.plus(t.balance ?? 0), dec(0));
    const p = benefitProvision({ monthlyWages: wages, joinedOn: e.joinedOn, asOf, fixedTerm: e.fixedTerm, encashableDays: encashable, gratuityCap: cap, divisor: settings.encashmentDivisor === 30 ? 30 : 26 });
    gratuityTotal = gratuityTotal.plus(p.gratuity);
    leaveTotal = leaveTotal.plus(p.leaveEncashment);
    lines.push({ employeeId: e.id, code: e.code, name: e.name, joinedOn: e.joinedOn, fixedTerm: e.fixedTerm, wages, ...p });
  }

  const [valuation] = await tx.select().from(tables.employeeBenefitValuations)
    .where(and(eq(tables.employeeBenefitValuations.companyId, company.id), eq(tables.employeeBenefitValuations.fy, fy.label)));
  // The actuary's figure is a year-end figure: it applies to the provision at 31 March of its year, not to a date inside it.
  const actuarial = valuation && asOf === fy.end ? valuation : null;

  const acc = await resolvePostingAccountIds(tx, company.id, ACCOUNTS);
  const balances = await accountBalances(tx, company.id, null, asOf);
  const gratuity = provisionTrueUp(gratuityTotal, heldOn(balances, acc.gratuity_provision!), actuarial?.gratuity ?? null);
  const leaveEncashment = provisionTrueUp(leaveTotal, heldOn(balances, acc.leave_encashment_provision!), actuarial?.leaveEncashment ?? null);
  return {
    companyId: company.id, asOf, fy: fy.label, gratuityCap: money(cap),
    lines, noStructure,
    formula: { gratuity: money(gratuityTotal), leaveEncashment: money(leaveTotal) },
    actuarial: actuarial ? { gratuity: actuarial.gratuity, leaveEncashment: actuarial.leaveEncashment, note: actuarial.note } : null,
    gratuity, leaveEncashment,
  };
}

/** Posts the journal that brings both provisions to the required figures at `asOf`. Nothing is posted when they already are. */
export async function postBenefitProvision(tx: Tx, actor: Actor, asOf: string) {
  const company = await resolveCompany(tx);
  // One provision balance per business: runs take turns, so two at once cannot both post the same difference.
  await tx.execute(sql`select pg_advisory_xact_lock(hashtextextended(${`employee_benefit_provision:${company.id}`}, 0))`);
  const w = await benefitProvisionWorking(tx, asOf, company.id);
  const acc = await resolvePostingAccountIds(tx, company.id, ACCOUNTS);
  const lines: { accountId: string; debit?: string; credit?: string }[] = [];
  const adjust = (change: string, expense: string, provision: string) => {
    const amount = money(dec(change).abs());
    if (dec(change).gt(0)) lines.push({ accountId: expense, debit: amount }, { accountId: provision, credit: amount });
    else if (dec(change).lt(0)) lines.push({ accountId: provision, debit: amount }, { accountId: expense, credit: amount });
  };
  adjust(w.gratuity.change, acc.gratuity_expense!, acc.gratuity_provision!);
  adjust(w.leaveEncashment.change, acc.leave_encashment_expense!, acc.leave_encashment_provision!);
  if (!lines.length) return { ...w, voucherId: null as string | null };
  const basis = w.gratuity.basis === "actuarial" || w.leaveEncashment.basis === "actuarial" ? "actuarial valuation" : "formula";
  const { voucher } = await postVoucher(tx, actor, {
    companyId: company.id, type: "journal", date: asOf, reference: `EBP ${asOf}`,
    narration: `Provision for gratuity and leave encashment as of ${asOf} (${basis})`, lines,
  });
  await audit(tx, {
    tenantId: actor.tenantId, userId: actor.userId, action: "create", entity: "employee_benefit_provision", entityId: voucher.id,
    after: { asOf, gratuity: w.gratuity, leaveEncashment: w.leaveEncashment, employees: w.lines.length }, ip: actor.ip,
  });
  return { ...w, voucherId: voucher.id as string | null };
}

export async function listValuations(tx: Tx) {
  const company = await resolveCompany(tx);
  return tx.select().from(tables.employeeBenefitValuations).where(eq(tables.employeeBenefitValuations.companyId, company.id))
    .orderBy(asc(tables.employeeBenefitValuations.fy));
}

/** Records (or replaces) the actuary's year-end figures for a financial year. A figure left out keeps that benefit on the formula. */
export async function saveValuation(tx: Tx, actor: Actor, input: { fy: string; gratuity?: string | null | undefined; leaveEncashment?: string | null | undefined; note: string }) {
  const company = await resolveCompany(tx);
  const gratuity = input.gratuity ?? null;
  const leaveEncashment = input.leaveEncashment ?? null;
  if (gratuity === null && leaveEncashment === null) throw badRequest("valuation_empty");
  const [before] = await tx.select().from(tables.employeeBenefitValuations)
    .where(and(eq(tables.employeeBenefitValuations.companyId, company.id), eq(tables.employeeBenefitValuations.fy, input.fy))).for("update");
  const values = { gratuity: gratuity === null ? null : money(gratuity), leaveEncashment: leaveEncashment === null ? null : money(leaveEncashment), note: input.note };
  const [row] = before
    ? await tx.update(tables.employeeBenefitValuations).set({ ...values, recordedBy: actor.userId, updatedAt: new Date() }).where(eq(tables.employeeBenefitValuations.id, before.id)).returning()
    : await tx.insert(tables.employeeBenefitValuations).values({ tenantId: actor.tenantId, companyId: company.id, fy: input.fy, ...values, recordedBy: actor.userId }).returning();
  const d = before ? diff(before, values) : null;
  await audit(tx, {
    tenantId: actor.tenantId, userId: actor.userId, action: before ? "update" : "create", entity: "employee_benefit_valuation", entityId: row!.id,
    before: d ? d.before : null, after: d ? d.after : { fy: input.fy, ...values }, ip: actor.ip,
  });
  return row!;
}
