import { and, asc, desc, eq, gte, inArray, lte } from "drizzle-orm";
import { tables, type Tx } from "@varchasv/db";
import { businessDate, dec, fiscalYearFor, luxuryTcsBase, money, quarterlyStatement, statuteSection, tcsOn, tcsSection, tcsSectionEffective, type LuxuryTcsBasis, type RateException } from "@varchasv/domain";
import { audit } from "../lib/audit.js";
import { badRequest, conflict, notFound } from "../lib/errors.js";
import { cancelVoucher, postVoucher, resolveCompany } from "./accounting.js";
import { payrollSettings } from "./hr.js";
import { assertParty, lockTaxMutation, quarterChallans } from "./tds.js";
import { resolvePostingAccountId } from "./ledgerparameters.js";
import { assertTcsSectionEnabled } from "./tcssections.js";
import { csvLine } from "../lib/csv.js";

interface Actor { tenantId: string; userId: string; ip?: string | undefined }

export async function previewCollection(tx: Tx, input: { customerId: string; section: string; base: string; date?: string | undefined; rate?: string | null | undefined; exception?: RateException | null | undefined }, companyId?: string) {
  const sec = tcsSection(input.section);
  if (!sec) throw badRequest("unknown_section");
  if (!tcsSectionEffective(sec, input.date ?? businessDate())) throw badRequest("section_not_effective");
  const company = await resolveCompany(tx, companyId);
  await assertTcsSectionEnabled(tx, company.id, sec.code);
  if (!dec(input.base).gt(0)) throw badRequest("invalid_amount");
  const customer = await assertParty(tx, input.customerId);
  if (customer.companyId !== company.id) throw badRequest("account_company_mismatch");
  return { section: sec.code, ...tcsOn(sec, { base: input.base, hasPan: !!customer.pan, date: input.date ?? businessDate(), rateOverride: input.rate ?? null, exception: input.exception ?? null }) };
}

/** Tax collected from a customer on a sale: Dr the customer (they owe it on top of the bill), Cr TCS payable. */
export async function recordCollection(tx: Tx, actor: Actor, input: { customerId: string; section: string; date: string; base: string; rate?: string | null | undefined; note?: string | null | undefined; exception?: RateException | null | undefined; invoiceId?: string | undefined }, companyId?: string) {
  const company = await resolveCompany(tx, companyId);
  await lockTaxMutation(tx,company.id);
  const p = await previewCollection(tx, input, company.id);
  const customer = await assertParty(tx, input.customerId);
  let voucherId: string | null = null;
  if (dec(p.tcs).gt(0)) {
    const payableId = await resolvePostingAccountId(tx, company.id, "tcs_payable");
    const { voucher } = await postVoucher(tx, actor, {
      companyId: company.id, type: "journal", date: input.date, reference: `TCS ${p.section}`,
      narration: `TCS ${p.section} at ${Number(p.rate)}% from ${customer.name}${input.note ? ` (${input.note})` : ""}`,
      lines: [{ accountId: input.customerId, debit: p.tcs }, { accountId: payableId, credit: p.tcs }],
    });
    voucherId = voucher.id;
  }
  const [row] = await tx.insert(tables.tcsCollections).values({
    tenantId: actor.tenantId, companyId: company.id, customerId: input.customerId, section: p.section, date: input.date, base: money(input.base), rate: p.rate, tcs: p.tcs,
    noPan: p.noPan, voucherId, note: input.note ?? null, invoiceId: input.invoiceId ?? null, createdBy: actor.userId,
  }).returning();
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "create", entity: "tcs_collection", entityId: row!.id, after: { section: p.section, base: row!.base, tcs: row!.tcs, rate: p.rate, ...(input.invoiceId ? { invoiceId: input.invoiceId } : {}), ...(input.rate != null ? { typedRate: input.rate, typedRateIgnored: p.overrideIgnored } : {}), ...(input.exception ? { exception: input.exception, exceptionApplied: p.exceptionApplied } : {}) }, ip: actor.ip });
  return row!;
}

// ---- 206C(1F): notified luxury goods, collected on the sales invoice (CA-003) ------------------------------------

/**
 * TCS on the notified luxury goods of a sales invoice (CBDT Notification 36/2025, from 22 April 2025): 1% of the whole value of the luxury lines once
 * it is over Rs 10 lakh, posted like any other collection (Dr the customer, Cr TCS payable) and linked to the invoice. Coded to the owner/CA decision
 * sheet of 8 December 2026, pending the CA's sign-off.
 * - The seller's applicability is the company's TCS section setting: an individual or HUF seller whose previous-year turnover was not over Rs 1 crore
 *   (business) or Rs 50 lakh (profession) is not covered and turns "206C(1F) luxury" off; nothing is then collected.
 * - Whether the Rs 10 lakh test is per item or per invoice is STILL OPEN WITH THE CA; it is the company setting tax.luxuryTcsBasis (default per item).
 * - The value tested and taxed is each line's total including GST (the consideration the buyer pays). The CA should confirm this too.
 */
export async function collectLuxuryTcsOnInvoice(tx: Tx, actor: Actor, input: { companyId: string; customerId: string; invoiceId: string; number: string; date: string; basis: LuxuryTcsBasis; lines: { luxuryGoods: string | null | undefined; qty: string; value: string }[] }) {
  const sec = tcsSection(LUXURY_SECTION)!;
  if (!tcsSectionEffective(sec, input.date)) return null;
  const { base } = luxuryTcsBase(input.lines, input.basis);
  if (!dec(base).gt(0)) return null;
  const [setting] = await tx.select({ enabled: tables.tcsSectionSettings.enabled }).from(tables.tcsSectionSettings)
    .where(and(eq(tables.tcsSectionSettings.companyId, input.companyId), eq(tables.tcsSectionSettings.section, sec.code)));
  if (setting && !setting.enabled) return null;
  const row = await recordCollection(tx, actor, { customerId: input.customerId, section: sec.code, date: input.date, base, note: `Invoice ${input.number}`, invoiceId: input.invoiceId }, input.companyId);
  return { ...row, ...statuteLabel(row.section, row.date) };
}

/** Cancels the TCS collected on a sales invoice when the invoice is cancelled. A collection already deposited blocks it (tds_deposited). */
export async function cancelInvoiceCollections(tx: Tx, actor: Actor, invoiceId: string, reason: string) {
  const rows = await tx.select({ id: tables.tcsCollections.id }).from(tables.tcsCollections).where(and(eq(tables.tcsCollections.invoiceId, invoiceId), eq(tables.tcsCollections.status, "posted")));
  for (const r of rows) await cancelCollection(tx, actor, r.id, reason);
}

const LUXURY_SECTION = "206C(1F) luxury";
/** The section label in force on the date (1961 Act, or the 2025 Act from 1 April 2026), and whether its 2025 mapping is still unconfirmed. */
const statuteLabel = (code: string, date: string) => { const s = statuteSection(code, date); return { sectionLabel: s.label, sectionMappingPending: s.mappingPending }; };

export async function cancelCollection(tx: Tx, actor: Actor, id: string, reason: string, companyId?: string) {
  const [target] = await tx.select({ companyId: tables.tcsCollections.companyId }).from(tables.tcsCollections).where(and(eq(tables.tcsCollections.id, id), companyId ? eq(tables.tcsCollections.companyId, companyId) : undefined));
  if (!target) throw notFound();
  await lockTaxMutation(tx,target.companyId);
  const [c] = await tx.select().from(tables.tcsCollections).where(and(eq(tables.tcsCollections.id, id), companyId ? eq(tables.tcsCollections.companyId, companyId) : undefined)).for("update");
  if (!c) throw notFound();
  if (c.status === "cancelled") throw conflict("already_cancelled");
  const allocations = await tx.select({ id: tables.taxChallanAllocations.id }).from(tables.taxChallanAllocations).where(eq(tables.taxChallanAllocations.collectionId, id));
  if (c.challanId || allocations.length) throw conflict("tds_deposited");
  if (c.voucherId) await cancelVoucher(tx, actor, c.voucherId, reason);
  await tx.update(tables.tcsCollections).set({ status: "cancelled" }).where(eq(tables.tcsCollections.id, id));
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "cancel", entity: "tcs_collection", entityId: id, after: { reason }, ip: actor.ip });
}

export async function listCollections(tx: Tx, fy?: string | undefined, companyId?: string) {
  const company = await resolveCompany(tx, companyId);
  const range = fy ? fiscalYearFor(Number(fy.slice(0, 4))) : null;
  const rows = await tx.select({ c: tables.tcsCollections, name: tables.accounts.name, pan: tables.accounts.pan }).from(tables.tcsCollections)
    .innerJoin(tables.accounts, eq(tables.accounts.id, tables.tcsCollections.customerId))
    .where(and(eq(tables.tcsCollections.companyId, company.id), range ? gte(tables.tcsCollections.date, range.start) : undefined, range ? lte(tables.tcsCollections.date, range.end) : undefined)).orderBy(desc(tables.tcsCollections.date), desc(tables.tcsCollections.createdAt));
  const allocations=rows.length?await tx.select().from(tables.taxChallanAllocations).where(inArray(tables.taxChallanAllocations.collectionId,rows.map(r=>r.c.id))):[];
  return rows.map((r) => {
    const allocated=allocations.filter(a=>a.collectionId===r.c.id).reduce((n,a)=>n.plus(a.amount),dec(0));
    return { id: r.c.id, customerId: r.c.customerId, customer: r.name, pan: r.pan, section: r.c.section, ...statuteLabel(r.c.section, r.c.date), invoiceId: r.c.invoiceId, date: r.c.date, base: r.c.base, rate: r.c.rate, tcs: r.c.tcs, noPan: r.c.noPan, challanId: r.c.challanId, status: r.c.status, note: r.c.note, allocatedAmount:money(allocated),outstandingAmount:money(dec(r.c.tcs).minus(allocated)),evidenceReviewRequired:!!r.c.challanId&&allocated.isZero()&&dec(r.c.tcs).gt(0) };
  });
}

const quarterRange = (fy: string, quarter: number) => {
  const year = fiscalYearFor(Number(fy.slice(0, 4)));
  const startMonth = 4 + (quarter - 1) * 3;
  const m = (x: number) => ((x - 1) % 12) + 1;
  const first = `${m(startMonth) >= 4 ? year.startYear : year.startYear + 1}-${String(m(startMonth)).padStart(2, "0")}-01`;
  const lastMonth = m(startMonth + 2);
  const last = new Date(Date.UTC(lastMonth >= 4 ? year.startYear : year.startYear + 1, lastMonth, 0)).toISOString().slice(0, 10);
  return { first, last };
};

/** The quarterly return on tax collected at source (Form 27EQ up to 2025-26, Form 143 from 2026-27): the collections by customer and the challans they were deposited under. */
export async function form27eq(tx: Tx, fy: string, quarter: 1 | 2 | 3 | 4, companyId?: string) {
  const company = await resolveCompany(tx, companyId);
  const settings = await payrollSettings(tx, company.id);
  const { first, last } = quarterRange(fy, quarter);
  const rows = await tx.select({ c: tables.tcsCollections, name: tables.accounts.name, pan: tables.accounts.pan }).from(tables.tcsCollections)
    .innerJoin(tables.accounts, eq(tables.accounts.id, tables.tcsCollections.customerId))
    .where(and(eq(tables.tcsCollections.companyId, company.id), eq(tables.tcsCollections.status, "posted"), gte(tables.tcsCollections.date, first), lte(tables.tcsCollections.date, last))).orderBy(asc(tables.tcsCollections.date));
  const { challans, allocations, deposited: depositedFor } = await quarterChallans(tx, company.id, "tcs", rows.map((r) => ({ id: r.c.id, challanId: r.c.challanId, amount: r.c.tcs })), first, last);
  const of = (id: string | null) => challans.find((c) => c.id === id) ?? null;
  const collectees = rows.filter((r) => dec(r.c.tcs).gt(0)).map((r) => ({ depositedAmount: money(allocations.filter(a=>a.allocation.collectionId===r.c.id).reduce((n,a)=>n.plus(a.allocation.amount),dec(0))), challanAllocations: allocations.filter(a=>a.allocation.collectionId===r.c.id).map(a=>({challanId:a.challan.id,amount:a.allocation.amount,bsrCode:a.challan.bsrCode,challanSerial:a.challan.challanSerial,paidOn:a.challan.paidOn})), name: r.name, pan: r.pan, section: r.c.section, ...statuteLabel(r.c.section, r.c.date), date: r.c.date, amount: r.c.base, rate: r.c.rate, tcs: r.c.tcs, bsrCode: of(r.c.challanId)?.bsrCode ?? null, challanSerial: of(r.c.challanId)?.challanSerial ?? null, depositedOn: of(r.c.challanId)?.paidOn ?? null }));
  const warnings: { code: string; detail: string }[] = [];
  if (!settings.tan) warnings.push({ code: "tan_missing", detail: "" });
  for (const d of collectees) if (!d.pan) warnings.push({ code: "pan_missing", detail: d.name });
  const collected = collectees.reduce((t, d) => t.plus(d.tcs), dec(0));
  const deposited = depositedFor;
  if (!collected.eq(deposited)) warnings.push({ code: "deposit_mismatch", detail: `${money(collected)} / ${money(deposited)}` });
  return {
    companyId: company.id, fy, quarter, from: first, to: last, ...quarterlyStatement("tcs", fy, quarter), tan: settings.tan, collector: company.legalName ?? company.name,
    challans: challans.map((c) => ({ id: c.id, paidOn: c.paidOn, amount: c.amount, bsrCode: c.bsrCode, challanSerial: c.challanSerial })),
    collectees, totals: { collected: money(collected), deposited: money(deposited) }, warnings,
  };
}

/** The statement's form for its file names (Form 143 from TY 2026-27, 27EQ before), worked out from the year when the caller has none. */
const fileForm = (r: { form?: string; fy: string; quarter: number }) => (r.form ?? quarterlyStatement("tcs", r.fy, r.quarter as 1 | 2 | 3 | 4).form).replace(/\s+/g, "");

export function form27eqCsv(r: Awaited<ReturnType<typeof form27eq>>) {
  return {
    collectees: { filename: `${fileForm(r)}_${r.fy}_Q${r.quarter}_collectees.csv`, content: [csvLine(["Buyer PAN", "Buyer name", "Section", "Date of collection", "Amount", "Rate %", "TCS", "BSR code", "Challan serial", "Date of deposit", "Deposited amount", "Deposit allocations"]),
      ...r.collectees.map((d) => csvLine([d.pan, d.name, statuteSection(d.section, d.date).label, d.date, d.amount, d.rate, d.tcs, d.bsrCode, d.challanSerial, d.depositedOn, d.depositedAmount, JSON.stringify(d.challanAllocations)]))].join("\n") },
    challans: { filename: `${fileForm(r)}_${r.fy}_Q${r.quarter}_challans.csv`, content: [csvLine(["BSR code", "Challan serial", "Date of deposit", "Amount"]), ...r.challans.map((c) => csvLine([c.bsrCode, c.challanSerial, c.paidOn, c.amount]))].join("\n") },
  };
}
