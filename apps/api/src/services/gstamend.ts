import { and, asc, eq, inArray } from "drizzle-orm";
import { tables, type Tx } from "@varchasv/db";
import { amendmentProblems, amendmentCutoff, businessDate, taxPeriod, gstPeriodOf, gstr1aProblems, gstr1aDelta, cleanCompareFigures, compareFigureProblems, compare3b, money, dec, type Gstr1aCorrection, type AmendmentKind, type AmendmentLine, type CompareFigures, type CompareLine, type ItcHeads } from "@varchasv/domain";
import { audit } from "../lib/audit.js";
import { badRequest, conflict, notFound } from "../lib/errors.js";
import { resolveCompany } from "./accounting.js";
import { gstr3b } from "./returns.js";

interface Actor { tenantId: string; userId: string; ip?: string | undefined }

// ---- GSTR-1 amendments ---------------------------------------------------------------------------

export interface AmendmentBody {
  kind: AmendmentKind; period: string; ctin?: string | null | undefined; originalNumber?: string | null | undefined; originalDate?: string | null | undefined;
  originalPeriod?: string | null | undefined; number?: string | null | undefined; docDate?: string | null | undefined; noteType?: string | null | undefined;
  pos: string; intra: boolean; reverseCharge?: boolean | undefined; invoiceType?: string | null | undefined; value?: string | undefined; lines: AmendmentLine[]; reason: string; companyId?: string | undefined;
}

export async function listAmendments(tx: Tx, period: string, companyId?: string) {
  const company = await resolveCompany(tx, companyId);
  return tx.select().from(tables.gstr1Amendments).where(and(eq(tables.gstr1Amendments.companyId, company.id), eq(tables.gstr1Amendments.period, period)))
    .orderBy(asc(tables.gstr1Amendments.createdAt));
}

/** Records a correction to an earlier return's supply, to be reported in `period`. Refused with the first problem found. */
export async function addAmendment(tx: Tx, actor: Actor, b: AmendmentBody) {
  const problems = amendmentProblems(b);
  if (problems.length) throw badRequest(problems[0]!);
  const company = await resolveCompany(tx, b.companyId);
  await tx.select({ id: tables.companies.id }).from(tables.companies).where(eq(tables.companies.id, company.id)).for("update");
  const [wp] = await tx.select().from(tables.gstWorkpapers).where(and(eq(tables.gstWorkpapers.companyId, company.id), eq(tables.gstWorkpapers.returnType, "GSTR1"), eq(tables.gstWorkpapers.period, b.period)));
  if (wp?.status === "filed") throw conflict("workpaper_filed_reopen_first");
  const sourcePeriod = b.originalPeriod || gstPeriodOf(b.originalDate!);
  if (taxPeriod(sourcePeriod).from >= taxPeriod(b.period).from) throw badRequest("original_not_earlier");
  const cutoff = amendmentCutoff(b.originalDate || taxPeriod(sourcePeriod).from);
  if (businessDate() > cutoff || taxPeriod(b.period).from > cutoff) throw badRequest("amendment_time_limit_expired");
  const sourceDate = b.originalDate || taxPeriod(sourcePeriod).from;
  const sourceFyEnd = Number(sourceDate.slice(0, 4)) + (Number(sourceDate.slice(5, 7)) >= 4 ? 1 : 0);
  const [annual] = await tx.select().from(tables.gstWorkpapers).where(and(eq(tables.gstWorkpapers.companyId, company.id), eq(tables.gstWorkpapers.returnType, "GSTR9"), eq(tables.gstWorkpapers.period, `03${sourceFyEnd}`)));
  if (annual?.status === "filed" && annual.filedOn && annual.filedOn <= businessDate()) throw badRequest("annual_return_already_filed");
  const existing = await listAmendments(tx, b.period, company.id);
  const duplicate = existing.some((r) => r.kind === b.kind && (r.originalPeriod || (r.originalDate ? gstPeriodOf(r.originalDate) : "")) === sourcePeriod &&
    (b.kind === "b2cs" ? r.pos === b.pos && r.intra === b.intra && r.lines.some((l) => b.lines.some((x) => dec(x.rate).eq(l.rate))) :
      (r.ctin ?? "") === (b.ctin?.toUpperCase() ?? "") && r.originalNumber?.toUpperCase() === b.originalNumber?.trim().toUpperCase() && r.originalDate === b.originalDate));
  if (duplicate) throw conflict("duplicate_amendment");
  const value = b.value && dec(b.value).gt(0) ? money(b.value) : money(b.lines.reduce((s, l) => s.plus(l.taxable).plus(l.igst).plus(l.cgst).plus(l.sgst).plus(l.cess), dec(0)));
  const valuedProblems = amendmentProblems({ ...b, value });
  if (valuedProblems.length) throw badRequest(valuedProblems[0]!);
  const [row] = await tx.insert(tables.gstr1Amendments).values({
    tenantId: actor.tenantId, companyId: company.id, period: b.period, kind: b.kind, ctin: b.kind === "b2b" || b.kind === "cdn" ? b.ctin!.toUpperCase() : null,
    originalNumber: b.originalNumber?.trim() || null, originalDate: b.originalDate || null, originalPeriod: sourcePeriod,
    number: b.number?.trim() || null, docDate: b.docDate || null, noteType: b.kind === "cdn" || b.kind === "cdnu" ? b.noteType! : null,
    pos: b.pos, intra: b.intra, reverseCharge: !!b.reverseCharge, invoiceType: b.kind === "b2cs" ? null : (b.invoiceType || "R"), value,
    lines: b.lines.map((l) => ({ rate: String(Number(l.rate)), taxable: money(l.taxable), igst: money(l.igst), cgst: money(l.cgst), sgst: money(l.sgst), cess: money(l.cess) })),
    reason: b.reason.trim(), createdBy: actor.userId,
  }).returning();
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "create", entity: "gstr1_amendment", entityId: row!.id, after: row, ip: actor.ip });
  return row!;
}

export async function deleteAmendment(tx: Tx, actor: Actor, id: string) {
  const [row] = await tx.select().from(tables.gstr1Amendments).where(eq(tables.gstr1Amendments.id, id));
  if (!row) throw notFound();
  await tx.select({ id: tables.companies.id }).from(tables.companies).where(eq(tables.companies.id, row.companyId)).for("update");
  // A filed return must not change: once its workpaper is filed the amendment stays as filed.
  const [wp] = await tx.select({ status: tables.gstWorkpapers.status }).from(tables.gstWorkpapers).where(and(
    eq(tables.gstWorkpapers.companyId, row.companyId), eq(tables.gstWorkpapers.returnType, "GSTR1"), eq(tables.gstWorkpapers.period, row.period)));
  if (wp?.status === "filed") throw conflict("workpaper_filed_reopen_first");
  await tx.delete(tables.gstr1Amendments).where(eq(tables.gstr1Amendments.id, id));
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "delete", entity: "gstr1_amendment", entityId: id, before: row, ip: actor.ip });
}

// GSTR-1A remains a separate, single filing record. These are accountant-attested portal corrections,
// not ledger mutations and not a GSTN upload schema. The existing workpaper uniqueness covers it.
interface Gstr1aManual { corrections?: Gstr1aCorrection[]; gstr1DueOn?: string; revision?: number }
const oneAWhere = (companyId: string, period: string) => and(eq(tables.gstWorkpapers.companyId, companyId), eq(tables.gstWorkpapers.returnType, "GSTR1A"), eq(tables.gstWorkpapers.period, period));
async function oneAState(tx: Tx, companyId: string, period: string) {
  const records = await tx.select().from(tables.gstWorkpapers).where(and(eq(tables.gstWorkpapers.companyId, companyId), eq(tables.gstWorkpapers.period, period)));
  const source = records.find((r) => r.returnType === "GSTR1"), threeB = records.find((r) => r.returnType === "GSTR3B"), row = records.find((r) => r.returnType === "GSTR1A");
  const manual = (row?.manual ?? {}) as Gstr1aManual;
  const blockedReason = row?.status === "filed" ? "gstr1a_already_filed" : source?.status !== "filed" ? "gstr1_not_filed" : threeB?.status === "filed" ? "gstr3b_already_filed" :
    manual.gstr1DueOn && manual.gstr1DueOn > businessDate() ? "gstr1a_not_open_yet" : null;
  return { row, manual, source, threeB, blockedReason };
}

export async function getGstr1a(tx: Tx, period: string, companyId?: string) {
  taxPeriod(period);
  const company = await resolveCompany(tx, companyId);
  const s = await oneAState(tx, company.id, period);
  const corrections = s.manual.corrections ?? [], delta = gstr1aDelta(corrections);
  return { period, status: s.row?.status ?? "prepared", revision: s.manual.revision ?? 0, gstr1DueOn: s.manual.gstr1DueOn ?? null, corrections, delta,
    filing: s.row?.status === "filed" ? { arn: s.row.arn, filedOn: s.row.filedOn, evidenceFileIds: s.row.evidenceFileIds } : null,
    blockedReason: s.blockedReason,
    workingExport: { format: "VARCHASV_GSTR1A_WORKING_V1", period, corrections, delta },
    notice: "Accountant working record only. Not a GSTN upload file or confirmation of portal acceptance. Compare the signed supplier liability difference with the portal GSTR-3B; reverse-charge supplies are excluded from this difference and retained in the detailed working export. Books are unchanged." };
}

export async function saveGstr1aCorrections(tx: Tx, actor: Actor, b: { period: string; gstr1DueOn: string; corrections: Gstr1aCorrection[]; expectedRevision: number; companyId?: string | undefined }) {
  taxPeriod(b.period);
  const company = await resolveCompany(tx, b.companyId);
  await tx.select({ id: tables.companies.id }).from(tables.companies).where(eq(tables.companies.id, company.id)).for("update");
  const s = await oneAState(tx, company.id, b.period);
  if (s.blockedReason && s.blockedReason !== "gstr1a_not_open_yet") throw conflict(s.blockedReason);
  if ((s.manual.revision ?? 0) !== b.expectedRevision) throw conflict("gstr1a_changed_reload");
  // An explicitly confirmed portal due date supports extensions and monthly/quarterly filing.
  if (!/^\d{4}-\d{2}-\d{2}$/.test(b.gstr1DueOn) || Number.isNaN(Date.parse(b.gstr1DueOn)) || new Date(b.gstr1DueOn).toISOString().slice(0, 10) !== b.gstr1DueOn || b.gstr1DueOn <= taxPeriod(b.period).to) throw badRequest("invalid_gstr1_due_date");
  if (b.gstr1DueOn > businessDate() || (s.source?.filedOn && s.source.filedOn > businessDate())) throw conflict("gstr1a_not_open_yet");
  const keys = new Set<string>();
  for (const correction of b.corrections) {
    // The route accepts unknown JSON so validation here also protects direct callers.
    const obj = correction as unknown;
    if (!obj || typeof obj !== "object" || Array.isArray(obj)) throw badRequest("invalid_correction");
    if (!["b2b", "cdn", "b2cs", "b2cl", "exp", "cdnu"].includes(correction.kind) || typeof correction.intra !== "boolean" || typeof correction.pos !== "string" ||
      [correction.beforeIntra, correction.reverseCharge, correction.beforeReverseCharge].some((v) => v != null && typeof v !== "boolean") ||
      typeof correction.sourceReference !== "string" || correction.sourceReference.length > 200 || typeof correction.reason !== "string" || correction.reason.length > 200 ||
      !Array.isArray(correction.lines) || !Array.isArray(correction.beforeLines) || correction.lines.length > 20 || correction.beforeLines.length > 20) throw badRequest("invalid_correction");
    for (const key of ["ctin", "originalNumber", "number", "originalDate", "docDate", "originalPeriod", "noteType", "invoiceType", "beforeInvoiceType"] as const) {
      if (correction[key] != null && (typeof correction[key] !== "string" || correction[key]!.length > 40)) throw badRequest("invalid_correction");
    }
    for (const line of [...correction.lines, ...correction.beforeLines]) {
      if (!line || typeof line !== "object" || ![line.rate, line.taxable, line.igst, line.cgst, line.sgst, line.cess].every((v) => typeof v === "string" && v.length <= 22)) throw badRequest("invalid_correction");
    }
    if (correction.period !== b.period) throw badRequest("gstr1a_same_period_only");
    const problems = gstr1aProblems(correction);
    if (problems.length) throw badRequest(problems[0]!);
    const key = correction.kind === "b2cs" ? `${correction.kind}:${correction.pos}:${correction.intra}` : `${correction.kind}:${correction.ctin?.toUpperCase()}:${correction.originalNumber?.trim().toUpperCase()}:${correction.originalDate}`;
    for (const suffix of correction.kind === "b2cs" ? correction.lines.map((l) => dec(l.rate).toString()) : [""]) {
      if (keys.has(`${key}:${suffix}`)) throw conflict("duplicate_amendment");
      keys.add(`${key}:${suffix}`);
    }
    if ([correction.invoiceType, correction.beforeInvoiceType].some((type) => type && !["R", "SEWP", "SEWOP", "WPAY", "WOPAY", "B2CL"].includes(type))) throw badRequest("invalid_invoice_type");
    if ([correction.invoiceType, correction.beforeInvoiceType].some((type) => type === "SEWP" || type === "SEWOP") && correction.intra) throw badRequest("sez_must_be_interstate");
  }
  const manual = { corrections: b.corrections, gstr1DueOn: b.gstr1DueOn, revision: b.expectedRevision + 1 };
  const values = { manual, updatedBy: actor.userId, updatedAt: new Date() };
  await tx.insert(tables.gstWorkpapers).values({ tenantId: actor.tenantId, companyId: company.id, returnType: "GSTR1A", period: b.period, ...values })
    .onConflictDoUpdate({ target: [tables.gstWorkpapers.companyId, tables.gstWorkpapers.returnType, tables.gstWorkpapers.period], set: values });
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "gstr1a_corrections", entityId: s.row?.id ?? company.id, before: s.manual, after: manual, ip: actor.ip });
  return getGstr1a(tx, b.period, company.id);
}

export async function recordGstr1aFiling(tx: Tx, actor: Actor, b: { period: string; arn: string; filedOn: string; evidenceFileIds: string[]; expectedRevision: number; companyId?: string | undefined }) {
  const company = await resolveCompany(tx, b.companyId);
  await tx.select({ id: tables.companies.id }).from(tables.companies).where(eq(tables.companies.id, company.id)).for("update");
  const s = await oneAState(tx, company.id, b.period);
  if (s.blockedReason) throw conflict(s.blockedReason);
  if (!s.row || !s.manual.corrections?.length || !s.manual.gstr1DueOn) throw badRequest("gstr1a_corrections_required");
  if (s.manual.revision !== b.expectedRevision) throw conflict("gstr1a_changed_reload");
  const arn = b.arn.trim().toUpperCase();
  if (!/^[A-Z]{2}\d{13}$/.test(arn)) throw badRequest("invalid_arn");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(b.filedOn) || Number.isNaN(Date.parse(b.filedOn)) || new Date(b.filedOn).toISOString().slice(0, 10) !== b.filedOn || b.filedOn < s.manual.gstr1DueOn || b.filedOn < (s.source?.filedOn ?? "") || b.filedOn > businessDate()) throw badRequest("invalid_gstr1a_filed_date");
  const ids = [...new Set(b.evidenceFileIds)];
  if (!ids.length) throw badRequest("gstr1a_evidence_required");
  const found = await tx.select({ id: tables.files.id }).from(tables.files).where(and(eq(tables.files.companyId, company.id), inArray(tables.files.id, ids)));
  if (found.length !== ids.length) throw badRequest("evidence_file_not_found");
  await tx.update(tables.gstWorkpapers).set({ status: "filed", arn, filedOn: b.filedOn, filedBy: actor.userId, evidenceFileIds: ids, updatedBy: actor.userId, updatedAt: new Date() }).where(oneAWhere(company.id, b.period));
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "filed", entity: "gstr1a_corrections", entityId: s.row.id, before: { status: s.row.status }, after: { arn, filedOn: b.filedOn, evidenceFileIds: ids, manual: s.manual }, ip: actor.ip });
  return getGstr1a(tx, b.period, company.id);
}

// ---- GSTR-3B side by side -------------------------------------------------------------------------

/** The ERP's figures for the five compared lines, the portal and final figures typed in, and the differences. */
export async function threeBCompare(tx: Tx, period: string, basis: "books" | "2b" | undefined, companyId?: string) {
  const company = await resolveCompany(tx, companyId);
  const [wp] = await tx.select({ manual: tables.gstWorkpapers.manual }).from(tables.gstWorkpapers).where(and(
    eq(tables.gstWorkpapers.companyId, company.id), eq(tables.gstWorkpapers.returnType, "GSTR3B"), eq(tables.gstWorkpapers.period, period)));
  const r = await gstr3b(tx, company.id, period, (wp?.manual ?? {}) as Parameters<typeof gstr3b>[3], basis);
  const heads = (x: { igst: string; cgst: string; sgst: string; cess: string }): ItcHeads => ({ igst: money(x.igst), cgst: money(x.cgst), sgst: money(x.sgst), cess: money(x.cess) });
  const cash = Object.fromEntries((["igst", "cgst", "sgst", "cess"] as const).map((h) => [h, r["6.1"][h].cashTax])) as unknown as ItcHeads;
  const erp: Record<CompareLine, ItcHeads> = {
    zeroRatedTax:heads(r["3.1"].b_zeroRated),reverseChargeTax:heads(r["3.1"].d_inwardReverseCharge),ecoTax:heads(r["3.1.1"].operator),interest:heads(r["5.1"].interest),lateFee:heads(r["5.1"].lateFee),
    outwardTax: heads(r["3.1"].a_taxable), itcAvailable: heads(r["4"].available), itcReversed: heads(r["4"].reversed), itcNet: heads(r["4"].netItc), cashPayable: cash,
  };
  const [saved] = await tx.select().from(tables.gstCompareFigures).where(and(eq(tables.gstCompareFigures.companyId, company.id), eq(tables.gstCompareFigures.period, period)));
  const portal = (saved?.portal ?? {}) as CompareFigures, final = (saved?.final ?? {}) as CompareFigures;
  return { period, basis:r["4"].itcBasis, rows: compare3b(erp, portal, final), portal, final, updatedAt: saved?.updatedAt ?? null };
}

export async function saveThreeBCompare(tx: Tx, actor: Actor, b: { period: string; portal: unknown; final: unknown; companyId?: string | undefined }) {
  if (compareFigureProblems(b.portal).length || compareFigureProblems(b.final).length) throw badRequest("invalid_comparison_amount");
  const company = await resolveCompany(tx, b.companyId);
  const values = { portal: cleanCompareFigures(b.portal) as Record<string, Record<string, string>>, final: cleanCompareFigures(b.final) as Record<string, Record<string, string>>, updatedBy: actor.userId, updatedAt: new Date() };
  await tx.insert(tables.gstCompareFigures).values({ tenantId: actor.tenantId, companyId: company.id, period: b.period, ...values })
    .onConflictDoUpdate({ target: [tables.gstCompareFigures.companyId, tables.gstCompareFigures.period], set: values });
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "gst_compare_figures", entityId: company.id, after: { period: b.period }, ip: actor.ip });
  return threeBCompare(tx, b.period, undefined, company.id);
}
