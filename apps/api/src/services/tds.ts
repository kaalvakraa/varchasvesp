import { and, asc, desc, eq, gte, inArray, lte, sql } from "drizzle-orm";
import { tables, type Tx } from "@varchasv/db";
import { dec, fiscalYearFor, fiscalYearOf, money, sectionOn, quarterlyStatement, statuteSection, tdsDeductionDate, tdsOn, tdsQuarter, tdsSection, TDS_SECTIONS, type RateException, type TdsResult } from "@varchasv/domain";
import { audit } from "../lib/audit.js";
import { badRequest, conflict, notFound } from "../lib/errors.js";
import { cancelVoucher, postVoucher, resolveCompany } from "./accounting.js";
import { resolvePostingAccountId } from "./ledgerparameters.js";
import { payrollSettings } from "./hr.js";
import { csvLine } from "../lib/csv.js";

interface Actor { tenantId: string; userId: string; ip?: string | undefined }

export async function lockTaxMutation(tx: Tx, companyId: string) {
  await tx.execute(sql`select pg_advisory_xact_lock(hashtextextended(${`${companyId}:accounting-boundary`}, 0))`);
}

/** Customers and suppliers: the accounts a payment can be made to with tax held back. */
export async function assertParty(tx: Tx, accountId: string) {
  const [a] = await tx.select().from(tables.accounts).where(eq(tables.accounts.id, accountId));
  if (!a) throw badRequest("unknown_account");
  if (a.archived) throw badRequest("account_archived");
  const [g] = await tx.execute<{ key: string | null; parent: string | null }>(sql`
    select g.key, (select p.key from account_groups p where p.id = g.parent_id) as parent from account_groups g where g.id = ${a.groupId}`);
  const party = ["sundry_debtors", "sundry_creditors"];
  if (!(party.includes(g?.key ?? "") || party.includes(g?.parent ?? ""))) throw badRequest("not_a_party");
  return a;
}

/** The section label in force on the date (1961 Act, or the 2025 Act from 1 April 2026), and whether its 2025 mapping is still unconfirmed. */
const statuteLabel = (code: string, date: string) => { const s = statuteSection(code, date); return { sectionLabel: s.label, sectionMappingPending: s.mappingPending }; };

/** A PAN's fourth letter says who holds it: P is an individual, H a Hindu undivided family. */
const isIndividual = (pan: string | null) => !!pan && (pan[3] === "P" || pan[3] === "H");

/**
 * CA-007: tax is deducted on the earlier of the date the sum is credited to the payee and the date it is paid, so that date picks the rule in force
 * (threshold and rate), the year whose running total counts, and the date of the entry. `date` is the payment date; `creditDate` is optional.
 */
const onDeductionDate = <T extends { date: string; creditDate?: string | undefined }>(i: T): T =>
  (i.creditDate ? { ...i, date: tdsDeductionDate({ creditDate: i.creditDate, paymentDate: i.date })! } : i);

/** What tax a payment would attract, given what the payee was already paid this year under the section. */
export async function previewDeduction(tx: Tx, given: { deducteeId: string; section: string; date: string; creditDate?: string | undefined; base: string; rate?: string | null | undefined; rentalMonths?: number | undefined; rentalPeriods?: { month: string; base: string }[] | undefined; exception?: RateException | null | undefined }): Promise<TdsResult & { rentalPeriods: { month: string; base: string; taxableBase: string }[] | null; priorBase: string; section: string; individual: boolean; date: string }> {
  const input = onDeductionDate(given);
  const sec = tdsSection(input.section);
  if (!sec) throw badRequest("unknown_section");
  if (!dec(input.base).gt(0)) throw badRequest("invalid_amount");
  const payee = await assertParty(tx, input.deducteeId);
  const fy = fiscalYearOf(input.date);
  const [prior] = await tx.select({ base: sql<string>`coalesce(sum(${tables.tdsDeductions.base}), 0)`, taxed: sql<string>`coalesce(sum(${tables.tdsDeductions.taxableBase}), 0)` }).from(tables.tdsDeductions)
    .where(and(eq(tables.tdsDeductions.deducteeId, payee.id), eq(tables.tdsDeductions.section, sec.code), eq(tables.tdsDeductions.status, "posted"), gte(tables.tdsDeductions.date, fy.start), lte(tables.tdsDeductions.date, fy.end)));
  const individual = isIndividual(payee.pan);
  if (dec(prior!.taxed).lt(0) || dec(prior!.taxed).gt(prior!.base)) throw conflict(sectionOn(sec, input.date).monthlyLimit !== undefined ? "legacy_rental_period_review_required" : "tax_basis_review_required");
  let rentalPeriods: { month: string; base: string; taxableBase: string }[] | null = null;
  let periodBase = "0", periodTaxedBase = "0";
  if (sectionOn(sec, input.date).monthlyLimit !== undefined) {
    if ((input.rentalMonths ?? 1) > 1 && !input.rentalPeriods) throw badRequest("rental_periods_required");
    const periods = input.rentalPeriods ?? [{ month: input.date.slice(0, 7), base: input.base }];
    if (!periods.length || periods.length > 120 || new Set(periods.map(p => p.month)).size !== periods.length || periods.some(p => !/^\d{4}-(0[1-9]|1[0-2])$/.test(p.month) || !dec(p.base).gt(0))) throw badRequest("invalid_rental_periods");
    if (!periods.reduce((n, p) => n.plus(p.base), dec(0)).eq(input.base)) throw badRequest("rental_allocation_total_mismatch");
    const earlier = await tx.select({ rentalPeriods: tables.tdsDeductions.rentalPeriods }).from(tables.tdsDeductions).where(and(eq(tables.tdsDeductions.companyId, payee.companyId), eq(tables.tdsDeductions.deducteeId, payee.id), eq(tables.tdsDeductions.section, sec.code), eq(tables.tdsDeductions.status, "posted"), gte(tables.tdsDeductions.date, "2025-04-01")));
    if (earlier.some(d => d.rentalPeriods === null)) throw conflict("legacy_rental_period_review_required");
    rentalPeriods = periods.map(period => {
      const previous = earlier.flatMap(d => d.rentalPeriods ?? []).filter(p => p.month === period.month);
      const previousBase = previous.reduce((n, p) => n.plus(p.base), dec(0));
      const previousTaxed = previous.reduce((n, p) => n.plus(p.taxableBase), dec(0));
      if (previousTaxed.lt(0) || previousTaxed.gt(previousBase)) throw conflict("legacy_rental_period_review_required");
      const calculated = tdsOn(sec, { base: period.base, date: input.date, individual, hasPan: !!payee.pan,
        periodBase: previousBase, periodTaxedBase: previousTaxed, rateOverride: input.rate, exception: input.exception });
      if (dec(calculated.taxableBase).lt(0)) throw conflict("legacy_rental_period_review_required");
      return { ...period, base: money(period.base), taxableBase: calculated.taxableBase };
    });
  }
  const r = tdsOn(sec, {
    base: input.base, date: input.date, priorBase: prior!.base, priorTaxedBase: prior!.taxed, periodBase, periodTaxedBase, rentalMonths: input.rentalMonths,
    individual, hasPan: !!payee.pan, rateOverride: input.rate ?? null, exception: input.exception ?? null,
  });
  if (rentalPeriods) {
    const taxable = rentalPeriods.reduce((n, p) => n.plus(p.taxableBase), dec(0));
    r.taxableBase = money(taxable); r.tds = taxable.times(r.rate).div(100).toDecimalPlaces(0).toFixed(2);
  }
  if (dec(r.taxableBase).lt(0) || dec(r.tds).lt(0)) throw conflict("tax_basis_review_required");
  return { ...r, rentalPeriods, priorBase: money(prior!.base), section: sec.code, individual, date: input.date };
}

/**
 * Holds tax back from a payment: Dr the payee (so less is owed to them), Cr TDS payable. The row stays on record even when no tax is due
 * yet, because it counts toward the payee's yearly limit.
 */
export async function recordDeduction(tx: Tx, actor: Actor, given: { deducteeId: string; section: string; date: string; creditDate?: string | undefined; base: string; rate?: string | null | undefined; note?: string | null | undefined; rentalMonths?: number | undefined; rentalPeriods?: { month: string; base: string }[] | undefined; exception?: RateException | null | undefined }) {
  const input = onDeductionDate(given);
  const company = await resolveCompany(tx);
  const party = await assertParty(tx, input.deducteeId);
  if (party.companyId !== company.id) throw badRequest("account_company_mismatch");
  await lockTaxMutation(tx, company.id);
  await tx.select({ id: tables.accounts.id }).from(tables.accounts).where(eq(tables.accounts.id, input.deducteeId)).for("update");
  const p = await previewDeduction(tx, input);
  let voucherId: string | null = null;
  if (dec(p.tds).gt(0)) {
    const payableAccountId = await resolvePostingAccountId(tx, company.id, "tds_payable");
    const payee = await assertParty(tx, input.deducteeId);
    const { voucher } = await postVoucher(tx, actor, {
      companyId: company.id, type: "journal", date: input.date, reference: `TDS ${p.section}`,
      narration: `TDS ${p.section} at ${Number(p.rate)}% on ${payee.name}${input.note ? ` (${input.note})` : ""}`,
      lines: [{ accountId: input.deducteeId, debit: p.tds }, { accountId: payableAccountId, credit: p.tds }],
    });
    voucherId = voucher.id;
  }
  const [row] = await tx.insert(tables.tdsDeductions).values({
    tenantId: actor.tenantId, companyId: company.id, deducteeId: input.deducteeId, section: p.section, date: input.date, base: money(input.base), taxableBase: p.taxableBase,
    rate: p.rate, tds: p.tds, noPan: p.noPan, rentalPeriods: p.rentalPeriods, voucherId, note: input.note ?? null, createdBy: actor.userId,
  }).returning();
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "create", entity: "tds_deduction", entityId: row!.id, after: { section: p.section, base: row!.base, tds: row!.tds, rate: p.rate, ...(given.creditDate ? { creditDate: given.creditDate, paidOn: given.date, deductedOn: input.date } : {}), ...(input.rate != null ? { typedRate: input.rate, typedRateIgnored: p.overrideIgnored } : {}), ...(input.exception ? { exception: input.exception, exceptionApplied: p.exceptionApplied } : {}) }, ip: actor.ip });
  return row!;
}

export async function cancelDeduction(tx: Tx, actor: Actor, id: string, reason: string) {
  const [target] = await tx.select({companyId: tables.tdsDeductions.companyId}).from(tables.tdsDeductions).where(eq(tables.tdsDeductions.id,id));
  if (!target) throw notFound();
  await lockTaxMutation(tx,target.companyId);
  const [d] = await tx.select().from(tables.tdsDeductions).where(eq(tables.tdsDeductions.id, id)).for("update");
  if (!d) throw notFound();
  if (d.status === "cancelled") throw conflict("already_cancelled");
  const allocations = await tx.select({ id: tables.taxChallanAllocations.id }).from(tables.taxChallanAllocations).where(eq(tables.taxChallanAllocations.deductionId, id));
  if (d.challanId || allocations.length) throw conflict("tds_deposited");
  if (d.rentalPeriods?.length) {
    const sec = tdsSection(d.section)!;
    const peers = await tx.select({ id: tables.tdsDeductions.id, date: tables.tdsDeductions.date, rentalPeriods: tables.tdsDeductions.rentalPeriods }).from(tables.tdsDeductions)
      .where(and(eq(tables.tdsDeductions.companyId, d.companyId), eq(tables.tdsDeductions.deducteeId, d.deducteeId), eq(tables.tdsDeductions.section, d.section), eq(tables.tdsDeductions.status, "posted"), gte(tables.tdsDeductions.date, "2025-04-01")));
    const remaining = peers.filter(p => p.id !== d.id);
    if (remaining.some(p => p.rentalPeriods === null)) throw conflict("legacy_rental_period_review_required");
    for (const period of d.rentalPeriods) {
      const affected = remaining.flatMap(p => (p.rentalPeriods ?? []).filter(r => r.month === period.month).map(r => ({ ...r, date: p.date })));
      const base = affected.reduce((n, p) => n.plus(p.base), dec(0));
      const taxed = affected.reduce((n, p) => n.plus(p.taxableBase), dec(0));
      // Cancellation cannot silently change the taxable basis of another posted
      // deduction. Check its effective rule; any reclassification needs review.
      for (const peer of affected) {
        const expected = tdsOn(sec, { base, date: peer.date, individual: false, hasPan: true }).taxableBase;
        if (!taxed.eq(expected)) throw conflict("rental_period_dependency");
      }
    }
  }
  if (sectionOn(tdsSection(d.section)!, d.date).monthlyLimit === undefined) {
    const fy = fiscalYearOf(d.date);
    const peers = await tx.select({id: tables.tdsDeductions.id, date: tables.tdsDeductions.date, base: tables.tdsDeductions.base, taxableBase: tables.tdsDeductions.taxableBase}).from(tables.tdsDeductions)
      .where(and(eq(tables.tdsDeductions.companyId, d.companyId), eq(tables.tdsDeductions.deducteeId, d.deducteeId), eq(tables.tdsDeductions.section, d.section), eq(tables.tdsDeductions.status, "posted"), gte(tables.tdsDeductions.date, fy.start), lte(tables.tdsDeductions.date, fy.end)));
    const remaining = peers.filter(p => p.id !== d.id);
    const base = remaining.reduce((n, p) => n.plus(p.base), dec(0));
    const taxed = remaining.reduce((n, p) => n.plus(p.taxableBase), dec(0));
    for (const peer of remaining) {
      const rule = sectionOn(tdsSection(d.section)!, peer.date);
      const annual = dec(rule.annualLimit);
      const expected = rule.excessOnly ? (base.gt(annual) ? base.minus(annual) : dec(0)) : base.gt(annual) ? base :
        remaining.reduce((n, p) => n.plus(dec(rule.singleLimit).gt(0) && dec(p.base).gt(rule.singleLimit) ? p.base : 0), dec(0));
      if (!taxed.eq(expected)) throw conflict("tax_basis_dependency");
    }
  }
  if (d.voucherId) await cancelVoucher(tx, actor, d.voucherId, reason);
  await tx.update(tables.tdsDeductions).set({ status: "cancelled" }).where(eq(tables.tdsDeductions.id, id));
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "cancel", entity: "tds_deduction", entityId: id, after: { reason }, ip: actor.ip });
}

export async function listDeductions(tx: Tx, filter: { fy?: string | undefined; quarter?: number | undefined } = {}) {
  const fy = filter.fy ? fiscalYearFor(Number(filter.fy.slice(0, 4))) : null;
  const rows = await tx.select({ d: tables.tdsDeductions, name: tables.accounts.name, pan: tables.accounts.pan }).from(tables.tdsDeductions)
    .innerJoin(tables.accounts, eq(tables.accounts.id, tables.tdsDeductions.deducteeId))
    .where(fy ? and(gte(tables.tdsDeductions.date, fy.start), lte(tables.tdsDeductions.date, fy.end)) : undefined)
    .orderBy(desc(tables.tdsDeductions.date), desc(tables.tdsDeductions.createdAt));
  const allocations = rows.length ? await tx.select().from(tables.taxChallanAllocations).where(inArray(tables.taxChallanAllocations.deductionId, rows.map(r=>r.d.id))) : [];
  return rows.filter((r) => !filter.quarter || tdsQuarter(r.d.date) === filter.quarter)
    .map((r) => {
      const allocated = allocations.filter(a=>a.deductionId===r.d.id).reduce((n,a)=>n.plus(a.amount),dec(0));
      return { id: r.d.id, deducteeId: r.d.deducteeId, deductee: r.name, pan: r.pan, section: r.d.section, ...statuteLabel(r.d.section, r.d.date), date: r.d.date, base: r.d.base, taxableBase: r.d.taxableBase, rate: r.d.rate, tds: r.d.tds, noPan: r.d.noPan, challanId: r.d.challanId, status: r.d.status, note: r.d.note, rentalPeriods: r.d.rentalPeriods, allocatedAmount: money(allocated), outstandingAmount: money(dec(r.d.tds).minus(allocated)), evidenceReviewRequired: !!r.d.challanId && allocated.isZero() && dec(r.d.tds).gt(0) };
    });
}

// ---- challans -------------------------------------------------------------------------------------------

/**
 * The challans a quarter's return reports and the tax deposited against that quarter's own deductions. A challan belongs to the quarter of the deductions
 * it pays for, not to the quarter it was paid in: June tax deposited on 7 July is reported in the June quarter. So the challans are those linked to this
 * quarter's deductions, plus any challan paid in the quarter that pays for no deduction at all (kept for what was entered without the link). The amount
 * deposited is what the linked deductions account for, so a challan that also pays for another quarter is not counted twice, and a deduction with no
 * challan stays unpaid.
 */
export async function quarterChallans(tx: Tx, companyId: string, kind: "tds" | "tcs", deductions: { id: string; challanId: string | null; amount: string }[], first: string, last: string) {
  const all = await tx.select({ allocation: tables.taxChallanAllocations, challan: tables.tdsChallans }).from(tables.taxChallanAllocations)
    .innerJoin(tables.tdsChallans, eq(tables.tdsChallans.id, tables.taxChallanAllocations.challanId))
    .where(and(eq(tables.taxChallanAllocations.companyId, companyId), eq(tables.tdsChallans.kind, kind), eq(tables.tdsChallans.status, "posted")));
  const ids = new Set(deductions.map(d => d.id));
  const allocations = all.filter(r => ids.has((kind === "tds" ? r.allocation.deductionId : r.allocation.collectionId) ?? ""));
  const linked = [...new Map(allocations.map(r => [r.challan.id, r.challan])).values()];
  const paid = await tx.select().from(tables.tdsChallans).where(and(eq(tables.tdsChallans.companyId, companyId),eq(tables.tdsChallans.kind, kind),eq(tables.tdsChallans.status, "posted"),gte(tables.tdsChallans.paidOn, first),lte(tables.tdsChallans.paidOn, last)));
  const unlinked = [] as typeof paid;
  for (const c of paid) {
    if (all.some(r => r.challan.id === c.id)) continue;
    // Unfunded legacy pointers must not turn a deposit into a fictional allocation.
    const [legacy] = await tx.execute<{ count: string }>(sql`select (select count(*) from tds_deductions where challan_id=${c.id})+(select count(*) from tcs_collections where challan_id=${c.id}) as count`);
    if (Number(legacy?.count ?? 0) === 0) unlinked.push(c);
  }
  const challans = [...linked,...unlinked].sort((a,b)=>a.paidOn.localeCompare(b.paidOn)||a.challanSerial.localeCompare(b.challanSerial));
  const deposited = allocations.reduce((n,r)=>n.plus(r.allocation.amount),dec(0)).plus(unlinked.reduce((n,c)=>n.plus(c.amount),dec(0)));
  return { challans, allocations, deposited };
}

export interface ChallanAllocationInput { deductionId: string; amount: string }

/** Locks the deposit and each tax fact before consuming globally shared capacity. */
export async function allocateChallan(tx: Tx, actor: Actor, challanId: string, allocations: ChallanAllocationInput[]) {
  const [target] = await tx.select({ companyId: tables.tdsChallans.companyId }).from(tables.tdsChallans).where(eq(tables.tdsChallans.id, challanId));
  if (!target) throw badRequest("unknown_challan");
  await lockTaxMutation(tx, target.companyId);
  const [c] = await tx.select().from(tables.tdsChallans).where(eq(tables.tdsChallans.id, challanId)).for("update");
  if (!c || c.status !== "posted") throw badRequest("unknown_challan");
  if (!allocations.length || new Set(allocations.map(a => a.deductionId)).size !== allocations.length || allocations.some(a=>!dec(a.amount).gt(0))) throw badRequest("invalid_challan_allocations");
  const table = c.kind === "tcs" ? tables.tcsCollections : tables.tdsDeductions;
  const amountColumn = c.kind === "tcs" ? tables.tcsCollections.tcs : tables.tdsDeductions.tds;
  const sources = await tx.select({ id: table.id, companyId: table.companyId, status: table.status, amount: amountColumn }).from(table).where(inArray(table.id, allocations.map(a=>a.deductionId))).orderBy(asc(table.id)).for("update");
  if (sources.length!==allocations.length || sources.some(s=>s.companyId!==c.companyId || s.status!=="posted")) throw badRequest("unknown_deduction");
  const existing = await tx.select().from(tables.taxChallanAllocations).where(eq(tables.taxChallanAllocations.companyId, c.companyId));
  const used = existing.filter(a=>a.challanId===c.id).reduce((n,a)=>n.plus(a.amount),dec(0));
  if (used.plus(allocations.reduce((n,a)=>n.plus(a.amount),dec(0))).gt(c.amount)) throw badRequest("challan_allocation_exceeds_deposit");
  for (const a of allocations) {
    const source = sources.find(s=>s.id===a.deductionId)!;
    const previous = existing.filter(r=>(c.kind==="tcs"?r.collectionId:r.deductionId)===a.deductionId).reduce((n,r)=>n.plus(r.amount),dec(0));
    if (previous.plus(a.amount).gt(source.amount)) throw badRequest("tax_allocation_exceeds_deduction");
  }
  await tx.insert(tables.taxChallanAllocations).values(allocations.map(a=>({tenantId:actor.tenantId,companyId:c.companyId,challanId:c.id,amount:money(a.amount),...(c.kind==="tcs"?{collectionId:a.deductionId}:{deductionId:a.deductionId})})));
  await audit(tx,{tenantId:actor.tenantId,userId:actor.userId,action:"update",entity:"tds_challan",entityId:c.id,after:{allocations},ip:actor.ip});
  return { allocated: money(allocations.reduce((n,a)=>n.plus(a.amount),dec(0))) };
}

/** Tax deposited: Dr TDS payable, Cr the bank. The deductions named are filed under this challan. */
export async function recordChallan(tx: Tx, actor: Actor, input: { paidOn: string; amount: string; accountId: string; bsrCode: string; challanSerial: string; deductionIds?: string[] | undefined; allocations?: ChallanAllocationInput[] | undefined; kind?: "tds" | "tcs" | undefined; companyId?: string | undefined }) {
  const kind = input.kind ?? "tds";
  if (!dec(input.amount).gt(0)) throw badRequest("invalid_amount");
  if (!/^\d{7}$/.test(input.bsrCode) || !/^\d{1,8}$/.test(input.challanSerial)) throw badRequest("challan_details_required");
  const company = await resolveCompany(tx, input.companyId);
  await lockTaxMutation(tx, company.id);
  const payableKey = kind === "tcs" ? "tcs_payable" : "tds_payable";
  const payableAccountId = await resolvePostingAccountId(tx, company.id, payableKey);
  const ids = input.deductionIds ?? [];
  if (input.allocations && ids.length) throw badRequest("ambiguous_challan_allocations");
  let allocations = input.allocations ?? [];
  if (ids.length) {
    const table = kind === "tcs" ? tables.tcsCollections : tables.tdsDeductions;
    const linked = await tx.select({ id: table.id, challanId: table.challanId, status: table.status, companyId: table.companyId, amount: kind === "tcs" ? tables.tcsCollections.tcs : tables.tdsDeductions.tds })
      .from(table).where(inArray(table.id, ids)).orderBy(asc(table.id)).for("update");
    if (linked.length !== ids.length || linked.some((d) => d.companyId !== company.id || d.status !== "posted" || d.challanId)) throw badRequest("unknown_deduction");
    allocations = linked.filter(d => dec(d.amount).gt(0)).map(d => ({ deductionId: d.id, amount: d.amount }));
  }
  if (allocations.reduce((n, a) => n.plus(a.amount), dec(0)).gt(input.amount)) throw badRequest("challan_allocation_exceeds_deposit");
  const { voucher } = await postVoucher(tx, actor, {
    companyId: company.id, type: "payment", date: input.paidOn, reference: `${kind.toUpperCase()} challan ${input.challanSerial}`,
    narration: `${kind.toUpperCase()} deposited (BSR ${input.bsrCode}, challan ${input.challanSerial})`,
    lines: [{ accountId: payableAccountId, debit: money(input.amount) }, { accountId: input.accountId, credit: money(input.amount) }],
  });
  const [row] = await tx.insert(tables.tdsChallans).values({
    tenantId: actor.tenantId, companyId: company.id, paidOn: input.paidOn, amount: money(input.amount), accountId: input.accountId, bsrCode: input.bsrCode, challanSerial: input.challanSerial, kind,
    voucherId: voucher.id, createdBy: actor.userId,
  }).returning();
  if (allocations.length) await allocateChallan(tx, actor, row!.id, allocations);
  if (ids.length) {
    if (kind === "tcs") await tx.update(tables.tcsCollections).set({ challanId: row!.id }).where(inArray(tables.tcsCollections.id, ids));
    else await tx.update(tables.tdsDeductions).set({ challanId: row!.id }).where(inArray(tables.tdsDeductions.id, ids));
  }
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "create", entity: "tds_challan", entityId: row!.id, after: { amount: row!.amount, bsr: input.bsrCode, deductions: ids.length }, ip: actor.ip });
  return row!;
}

export async function cancelChallan(tx: Tx, actor: Actor, id: string, reason: string) {
  const [target] = await tx.select({companyId: tables.tdsChallans.companyId}).from(tables.tdsChallans).where(eq(tables.tdsChallans.id,id));
  if (!target) throw notFound();
  await lockTaxMutation(tx,target.companyId);
  const [c] = await tx.select().from(tables.tdsChallans).where(eq(tables.tdsChallans.id, id)).for("update");
  if (!c) throw notFound();
  if (c.status === "cancelled") throw conflict("already_cancelled");
  if (c.voucherId) await cancelVoucher(tx, actor, c.voucherId, reason);
  await tx.delete(tables.taxChallanAllocations).where(eq(tables.taxChallanAllocations.challanId, id));
  await tx.update(tables.tdsDeductions).set({ challanId: null }).where(eq(tables.tdsDeductions.challanId, id));
  await tx.update(tables.tcsCollections).set({ challanId: null }).where(eq(tables.tcsCollections.challanId, id));
  await tx.update(tables.tdsChallans).set({ status: "cancelled" }).where(eq(tables.tdsChallans.id, id));
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "cancel", entity: "tds_challan", entityId: id, after: { reason }, ip: actor.ip });
}

export async function listChallans(tx: Tx, fy?: string | undefined, kind: "tds" | "tcs" = "tds", companyId?: string) {
  const company = await resolveCompany(tx, companyId);
  const range = fy ? fiscalYearFor(Number(fy.slice(0, 4))) : null;
  const where = and(eq(tables.tdsChallans.companyId, company.id), eq(tables.tdsChallans.kind, kind), range ? gte(tables.tdsChallans.paidOn, range.start) : undefined, range ? lte(tables.tdsChallans.paidOn, range.end) : undefined);
  const rows = await tx.select().from(tables.tdsChallans).where(where).orderBy(desc(tables.tdsChallans.paidOn));
  const allocations = rows.length ? await tx.select().from(tables.taxChallanAllocations).where(inArray(tables.taxChallanAllocations.challanId,rows.map(c=>c.id))) : [];
  return rows.map(c=>{
    const allocated = allocations.filter(a=>a.challanId===c.id).reduce((n,a)=>n.plus(a.amount),dec(0));
    return {...c,allocatedAmount:money(allocated),availableAmount:money(dec(c.amount).minus(allocated))};
  });
}

/** Detection only: uncertain historical evidence remains intact for reviewed repair. */
export async function taxEvidenceGaps(tx: Tx, companyId?: string) {
  const company = await resolveCompany(tx, companyId);
  const rentalPeriods = await tx.select({ id: tables.tdsDeductions.id, date: tables.tdsDeductions.date, deducteeId: tables.tdsDeductions.deducteeId, section: tables.tdsDeductions.section, base: tables.tdsDeductions.base })
    .from(tables.tdsDeductions).where(and(eq(tables.tdsDeductions.companyId, company.id), eq(tables.tdsDeductions.status, "posted"), inArray(tables.tdsDeductions.section, ["194I(a)", "194I(b)"]), gte(tables.tdsDeductions.date, "2025-04-01"), sql`${tables.tdsDeductions.rentalPeriods} is null`));
  const challanLinks = await tx.execute<{ id: string; kind: string; challan_id: string; tax: string }>(sql`
    select d.id, 'tds' as kind, d.challan_id, d.tds::text as tax from tds_deductions d
    where d.company_id=${company.id} and d.status='posted' and d.tds>0 and d.challan_id is not null
      and not exists(select 1 from tax_challan_allocations a where a.deduction_id=d.id and a.challan_id=d.challan_id)
    union all
    select d.id, 'tcs' as kind, d.challan_id, d.tcs::text as tax from tcs_collections d
    where d.company_id=${company.id} and d.status='posted' and d.tcs>0 and d.challan_id is not null
      and not exists(select 1 from tax_challan_allocations a where a.collection_id=d.id and a.challan_id=d.challan_id)
  `);
  return { companyId: company.id, rentalPeriods, challanLinks: [...challanLinks] };
}

// ---- Form 26Q ---------------------------------------------------------------------------------------------

/**
 * The quarterly return for tax deducted on payments other than salary: the challans and, under each, the payees and what was deducted.
 * Agent commission TDS (194H) is included: a brokerage bill records its tax as a deduction like any other, so it is read here with the rest and a
 * challan can be linked to it. It used to be read straight off the brokerage bills instead, which left it counted as deducted and never as deposited.
 * Exported for the NSDL Return Preparation Utility, which makes the file for TIN-NSDL.
 */
export async function form26q(tx: Tx, fy: string, quarter: 1 | 2 | 3 | 4, companyId?: string) {
  const company = await resolveCompany(tx, companyId);
  const settings = await payrollSettings(tx, company.id);
  const year = fiscalYearFor(Number(fy.slice(0, 4)));
  const startMonth = 4 + (quarter - 1) * 3;
  const month = (m: number) => ((m - 1) % 12) + 1;
  const first = `${month(startMonth) >= 4 ? year.startYear : year.startYear + 1}-${String(month(startMonth)).padStart(2, "0")}-01`;
  const lastMonth = month(startMonth + 2);
  const lastYear = lastMonth >= 4 ? year.startYear : year.startYear + 1;
  const last = new Date(Date.UTC(lastYear, lastMonth, 0)).toISOString().slice(0, 10);

  const own = await tx.select({ d: tables.tdsDeductions, name: tables.accounts.name, pan: tables.accounts.pan }).from(tables.tdsDeductions)
    .innerJoin(tables.accounts, eq(tables.accounts.id, tables.tdsDeductions.deducteeId))
    .where(and(eq(tables.tdsDeductions.companyId, company.id), eq(tables.tdsDeductions.status, "posted"), gte(tables.tdsDeductions.date, first), lte(tables.tdsDeductions.date, last)))
    .orderBy(asc(tables.tdsDeductions.date));
  const { challans, allocations, deposited: depositedFor } = await quarterChallans(tx, company.id, "tds", own.map((r) => ({ id: r.d.id, challanId: r.d.challanId, amount: r.d.tds })), first, last);
  const challanOf = (id: string | null) => challans.find((c) => c.id === id) ?? null;

  const deductees = [
    ...own.map((r) => ({ source: "tds" as const, depositedAmount: money(allocations.filter(a=>a.allocation.deductionId===r.d.id).reduce((n,a)=>n.plus(a.allocation.amount),dec(0))), challanAllocations: allocations.filter(a=>a.allocation.deductionId===r.d.id).map(a=>({challanId:a.challan.id,amount:a.allocation.amount,bsrCode:a.challan.bsrCode,challanSerial:a.challan.challanSerial,paidOn:a.challan.paidOn})), name: r.name, pan: r.pan, section: r.d.section, ...statuteLabel(r.d.section, r.d.date), date: r.d.date, amountPaid: r.d.base, taxableBase: r.d.taxableBase, rate: r.d.rate, tds: r.d.tds,
      bsrCode: challanOf(r.d.challanId)?.bsrCode ?? null, challanSerial: challanOf(r.d.challanId)?.challanSerial ?? null, depositedOn: challanOf(r.d.challanId)?.paidOn ?? null })),
  ].filter((d) => dec(d.tds).gt(0));

  const refs = new Map((await sectionMap(tx)).map((m) => [m.legacySection, m]));
  for (const d of deductees) Object.assign(d, { newRef: refs.get(d.section)?.newRef ?? null, paymentCode: refs.get(d.section)?.paymentCode ?? null });
  const warnings: { code: string; detail: string }[] = [];
  if (!settings.tan) warnings.push({ code: "tan_missing", detail: "" });
  for (const d of deductees) if (!d.pan) warnings.push({ code: "pan_missing", detail: d.name });
  const deducted = deductees.reduce((t, d) => t.plus(d.tds), dec(0));
  const deposited = depositedFor;
  if (!deducted.eq(deposited)) warnings.push({ code: "deposit_mismatch", detail: `${money(deducted)} / ${money(deposited)}` });
  return {
    fy, quarter, from: first, to: last, ...quarterlyStatement("resident", fy, quarter), tan: settings.tan, deductor: company.legalName ?? company.name, pan: company.pan,
    challans: challans.map((c) => ({ id: c.id, paidOn: c.paidOn, amount: c.amount, bsrCode: c.bsrCode, challanSerial: c.challanSerial })),
    deductees: deductees as ((typeof deductees)[number] & { newRef: string | null; paymentCode: string | null })[], totals: { deducted: money(deducted), deposited: money(deposited) }, warnings,
  };
}

export function form26qCsv(r: Awaited<ReturnType<typeof form26q>>) {
  const form = (r.form ?? quarterlyStatement("resident", r.fy, r.quarter as 1 | 2 | 3 | 4).form).replace(/\s+/g, "");
  const rows = [
    csvLine(["Deductee PAN", "Deductee name", "Section", "Section 393 reference", "Payment code", "Date of payment", "Amount paid", "Amount taxed", "Rate %", "TDS", "BSR code", "Challan serial", "Date of deposit", "Deposited amount", "Deposit allocations"]),
    ...r.deductees.map((d) => csvLine([d.pan, d.name, statuteSection(d.section, d.date).label, d.newRef, d.paymentCode, d.date, d.amountPaid, d.taxableBase, d.rate, d.tds, d.bsrCode, d.challanSerial, d.depositedOn, d.depositedAmount, JSON.stringify(d.challanAllocations)])),
  ].join("\n");
  const challans = [
    csvLine(["BSR code", "Challan serial", "Date of deposit", "Amount"]),
    ...r.challans.map((c) => csvLine([c.bsrCode, c.challanSerial, c.paidOn, c.amount])),
  ].join("\n");
  return { deductees: { filename: `${form}_${r.fy}_Q${r.quarter}_deductees.csv`, content: rows }, challans: { filename: `${form}_${r.fy}_Q${r.quarter}_challans.csv`, content: challans } };
}

// ---- certificate (Form 16A) and the 194Q tracker ---------------------------------------------------------

/**
 * What a certificate of tax deducted (Form 16A) says for one payee in one quarter: who deducted, who it was deducted from, each payment with the
 * tax and the challan it was deposited under. Part A comes from the TRACES portal in law; this is the working copy the deductor signs and hands over.
 */
export async function certificate(tx: Tx, deducteeId: string, fy: string, quarter: 1 | 2 | 3 | 4) {
  const company = await resolveCompany(tx);
  const settings = await payrollSettings(tx, company.id);
  const [payee] = await tx.select().from(tables.accounts).where(eq(tables.accounts.id, deducteeId));
  if (!payee) throw notFound();
  if (payee.companyId !== company.id) throw badRequest("account_company_mismatch");
  const year = fiscalYearFor(Number(fy.slice(0, 4)));
  const rows = await tx.select({ d: tables.tdsDeductions, c: tables.tdsChallans }).from(tables.tdsDeductions).leftJoin(tables.tdsChallans, eq(tables.tdsChallans.id, tables.tdsDeductions.challanId))
    .where(and(eq(tables.tdsDeductions.deducteeId, deducteeId), eq(tables.tdsDeductions.status, "posted"), gte(tables.tdsDeductions.date, year.start), lte(tables.tdsDeductions.date, year.end)))
    .orderBy(tables.tdsDeductions.date);
  const mine = rows.filter((r) => tdsQuarter(r.d.date) === quarter && dec(r.d.tds).gt(0));
  if (!mine.length) throw badRequest("no_deductions");
  const [branch] = await tx.select().from(tables.branches).where(and(eq(tables.branches.companyId, company.id), eq(tables.branches.isHeadOffice, true)));
  const refs = new Map((await sectionMap(tx)).map((m) => [m.legacySection, m]));
  const paid = mine.reduce((t, r) => t.plus(r.d.base), dec(0));
  const tax = mine.reduce((t, r) => t.plus(r.d.tds), dec(0));
  const allocations = await tx.select({ allocation: tables.taxChallanAllocations, challan: tables.tdsChallans }).from(tables.taxChallanAllocations)
    .innerJoin(tables.tdsChallans, eq(tables.tdsChallans.id, tables.taxChallanAllocations.challanId))
    .where(and(inArray(tables.taxChallanAllocations.deductionId, mine.map(r => r.d.id)), eq(tables.tdsChallans.status, "posted")));
  const funding = (id: string) => allocations.filter(a => a.allocation.deductionId === id).map(a => ({ amount: a.allocation.amount, challanId: a.challan.id, bsrCode: a.challan.bsrCode, challanSerial: a.challan.challanSerial, paidOn: a.challan.paidOn }));
  const fundedAmount = (id: string) => funding(id).reduce((n, a) => n.plus(a.amount), dec(0));
  return {
    fy, assessmentYear: `${year.startYear + 1}-${String((year.startYear + 2) % 100).padStart(2, "0")}`, quarter,
    number: `16A/${fy}/Q${quarter}/${(payee.code ?? payee.id.slice(0, 6)).toUpperCase()}`,
    deductor: { name: company.legalName ?? company.name, pan: company.pan, tan: settings.tan, address: branch?.address ?? null },
    deductee: { name: payee.name, pan: payee.pan, address: payee.address ?? null },
    rows: mine.map((r) => ({ depositedAmount: money(fundedAmount(r.d.id)), challanAllocations: funding(r.d.id), newRef: refs.get(r.d.section)?.newRef ?? null, paymentCode: refs.get(r.d.section)?.paymentCode ?? null, date: r.d.date, section: r.d.section, ...statuteLabel(r.d.section, r.d.date), amountPaid: r.d.base, tds: r.d.tds, rate: r.d.rate, bsrCode: funding(r.d.id).length === 1 ? funding(r.d.id)[0]!.bsrCode : null, challanSerial: funding(r.d.id).length === 1 ? funding(r.d.id)[0]!.challanSerial : null, depositedOn: funding(r.d.id).length === 1 ? funding(r.d.id)[0]!.paidOn : null })),
    totals: { paid: money(paid), tds: money(tax) },
    undeposited: mine.filter((r) => fundedAmount(r.d.id).lt(r.d.tds)).length,
  };
}

/**
 * Section 194Q: a buyer with turnover over Rs 10 crore deducts 0.1% on purchases from one seller above Rs 50 lakh in the year. For each
 * supplier: purchases so far from the bills, the part over the limit, the tax due on it, and what has actually been deducted.
 */
export async function tracker194Q(tx: Tx, fy: string) {
  const company = await resolveCompany(tx);
  const year = fiscalYearFor(Number(fy.slice(0, 4)));
  const sec = tdsSection("194Q")!;
  const rows = await tx.execute<{ supplier_id: string; name: string; pan: string | null; purchases: string; bills: number }>(sql`
    select b.supplier_id, a.name, a.pan, sum(b.taxable)::text as purchases, count(*)::int as bills
    from purchase_bills b join accounts a on a.id = b.supplier_id
    where b.company_id = ${company.id} and b.status = 'posted' and b.date between ${year.start}::date and ${year.end}::date
    group by b.supplier_id, a.name, a.pan order by sum(b.taxable) desc`);
  const done = await tx.select({ id: tables.tdsDeductions.deducteeId, tds: sql<string>`sum(${tables.tdsDeductions.tds})` }).from(tables.tdsDeductions)
    .where(and(eq(tables.tdsDeductions.section, "194Q"), eq(tables.tdsDeductions.status, "posted"), gte(tables.tdsDeductions.date, year.start), lte(tables.tdsDeductions.date, year.end))).groupBy(tables.tdsDeductions.deducteeId);
  const limit = dec(sec.annualLimit);
  const list = [...rows].map((r) => {
    const over = dec(r.purchases).minus(limit);
    const taxable = over.gt(0) ? over : dec(0);
    // 194Q is marked excessOnly, so tdsOn takes the Rs 50 lakh limit off itself. Hand it the year's
    // whole purchases: passing the already-net figure took the limit off twice and asked for nothing
    // from a supplier under Rs 1 crore.
    const due = tdsOn(sec, { base: dec(r.purchases), individual: false, hasPan: !!r.pan }).tds;
    const deducted = done.find((d) => d.id === r.supplier_id)?.tds ?? "0";
    return { supplierId: r.supplier_id, supplier: r.name, pan: r.pan, bills: r.bills, purchases: money(r.purchases), overLimit: money(taxable), headroom: money(over.lt(0) ? over.neg() : 0), due, deducted: money(deducted), shortfall: money(dec(due).minus(deducted).gt(0) ? dec(due).minus(deducted) : 0) };
  });
  return { fy, limit: money(limit), rate: sec.rateOther, rows: list, totalShortfall: money(list.reduce((t, r) => t.plus(r.shortfall), dec(0))) };
}

// ---- section 393 numbering --------------------------------------------------------------------------

/**
 * The Income-tax Act, 2025 renumbers TDS under section 393 (tables, with payment codes). The official mapping is the business's to enter or paste
 * from the table it follows, so nothing here is assumed: every section the software knows is listed with whatever reference has been set.
 */
export async function sectionMap(tx: Tx) {
  const company = await resolveCompany(tx);
  const rows = await tx.select().from(tables.tdsSectionMap).where(eq(tables.tdsSectionMap.companyId, company.id));
  const by = new Map(rows.map((r) => [r.legacySection, r]));
  // The per-company map (tdsSectionMap) overrides, but the Income-tax Act 2025 section-393 reference built into each
  // section (TdsSection.newRef) is the default, so the quarterly return carries a §393 code for every section — including
  // 194T/194R — without needing a per-company row (CA review Q27).
  return TDS_SECTIONS.map((s) => ({ legacySection: s.code, nature: s.nature, newRef: by.get(s.code)?.newRef ?? s.newRef ?? null, paymentCode: by.get(s.code)?.paymentCode ?? null, note: by.get(s.code)?.note ?? null }));
}

export interface SectionMapEntry { legacySection: string; newRef: string; paymentCode?: string | null | undefined; note?: string | null | undefined }

export async function setSectionMap(tx: Tx, actor: Actor, entries: SectionMapEntry[]) {
  const company = await resolveCompany(tx);
  const known = new Set(TDS_SECTIONS.map((s) => s.code));
  for (const e of entries) if (!known.has(e.legacySection)) throw badRequest("unknown_section");
  for (const e of entries) {
    const values = { newRef: e.newRef.trim(), paymentCode: e.paymentCode?.trim() || null, note: e.note?.trim() || null, updatedBy: actor.userId, updatedAt: new Date() };
    await tx.insert(tables.tdsSectionMap).values({ tenantId: actor.tenantId, companyId: company.id, legacySection: e.legacySection, ...values })
      .onConflictDoUpdate({ target: [tables.tdsSectionMap.companyId, tables.tdsSectionMap.legacySection], set: values });
  }
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "tds_section_map", entityId: company.id, after: { sections: entries.map((e) => e.legacySection) }, ip: actor.ip });
}

export async function clearSectionMap(tx: Tx, actor: Actor, legacySection: string) {
  const company = await resolveCompany(tx);
  await tx.delete(tables.tdsSectionMap).where(and(eq(tables.tdsSectionMap.companyId, company.id), eq(tables.tdsSectionMap.legacySection, legacySection)));
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "delete", entity: "tds_section_map", entityId: legacySection, ip: actor.ip });
}

/** Reads pasted text, one section per line: legacy section, new reference, optional payment code, separated by tabs, commas or semicolons. */
export function parseSectionMap(text: string): SectionMapEntry[] {
  const out: SectionMapEntry[] = [];
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line) continue;
    const cells = line.split(/	|;|,/).map((c) => c.trim().replace(/^"|"$/g, ""));
    if (cells.length < 2 || !cells[0] || !cells[1]) throw badRequest("bad_map_line");
    out.push({ legacySection: cells[0], newRef: cells[1], paymentCode: cells[2] || null });
  }
  if (!out.length) throw badRequest("empty_map");
  return out;
}
