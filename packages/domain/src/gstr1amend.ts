import { dec, money } from "./money.js";
import { GST_RATES } from "./gst.js";
import { validateGstin } from "./gstin.js";
import { gstPeriodOf, taxPeriod } from "./gstr.js";

/**
 * Amendments to supplies already reported in an earlier GSTR-1: the B2BA (invoices), CDNRA (credit and debit notes to
 * registered buyers) and B2CSA (B2C summaries) tables. Each amendment names the original and carries the corrected values.
 * The JSON keys follow the published offline-tool names; they have not been run through the current offline tool.
 */
export type AmendmentKind = "b2b" | "cdn" | "b2cs" | "b2cl" | "exp" | "cdnu";

export interface AmendmentLine { rate: string; taxable: string; igst: string; cgst: string; sgst: string; cess: string }
export interface AmendmentInput {
  kind: AmendmentKind; period: string; ctin?: string | null | undefined;
  originalNumber?: string | null | undefined; originalDate?: string | null | undefined; originalPeriod?: string | null | undefined;
  number?: string | null | undefined; docDate?: string | null | undefined; noteType?: string | null | undefined;
  pos: string; intra: boolean; reverseCharge?: boolean | undefined; invoiceType?: string | null | undefined; value?: string | undefined; lines: AmendmentLine[];
}

const idt = (iso: string) => `${iso.slice(8, 10)}-${iso.slice(5, 7)}-${iso.slice(0, 4)}`;
const n = (v: string) => Number(money(v));
const monthOf = (fp: string) => taxPeriod(fp).from;

/** The reasons an amendment cannot be accepted, as short codes (empty when it is fine). */
export function amendmentProblems(a: AmendmentInput, currentPeriod = false): string[] {
  const out: string[] = [];
  if (!/^(0[1-9]|1[0-2])\d{4}$/.test(a.period)) { out.push("invalid_period"); return out; }
  if (a.originalPeriod && !/^(0[1-9]|1[0-2])\d{4}$/.test(a.originalPeriod)) return ["original_period_required"];
  const validDate = (s: string) => /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s)) && new Date(s).toISOString().slice(0, 10) === s;
  if ([a.originalDate, a.docDate].some((s) => s && !validDate(s))) return ["invalid_date"];
  const exported = a.kind === "exp" || (a.kind === "cdnu" && (a.invoiceType === "WPAY" || a.invoiceType === "WOPAY"));
  if (!/^\d{2}$/.test(a.pos) || (a.pos !== "96" && (Number(a.pos) < 1 || Number(a.pos) > 38)) || (a.pos === "96" && !exported)) out.push("invalid_pos");
  if (!a.lines.length) out.push("no_lines");
  if (a.kind !== "b2cs") {
    if ((a.kind === "b2b" || a.kind === "cdn") && (!a.ctin || !validateGstin(a.ctin).valid)) out.push("invalid_gstin");
    if (["b2cl", "exp", "cdnu"].includes(a.kind) && a.ctin) out.push("unregistered_gstin_not_allowed");
    if (!a.originalNumber?.trim() || !a.originalDate) out.push("original_required");
    if (!a.number?.trim() || !a.docDate) out.push("corrected_required");
    // The original must belong to an earlier return than the one reporting the correction.
    if (!currentPeriod && a.originalDate && monthOf(a.originalPeriod || gstPeriodOf(a.originalDate)) >= monthOf(a.period)) out.push("original_not_earlier");
  } else {
    if (!a.originalPeriod || !/^(0[1-9]|1[0-2])\d{4}$/.test(a.originalPeriod)) out.push("original_period_required");
    else if (!currentPeriod && monthOf(a.originalPeriod) >= monthOf(a.period)) out.push("original_not_earlier");
  }
  if ((a.kind === "cdn" || a.kind === "cdnu") && a.noteType !== "C" && a.noteType !== "D") out.push("note_type_required");
  if (a.kind === "exp" && a.invoiceType !== "WPAY" && a.invoiceType !== "WOPAY") out.push("export_payment_type_required");
  if (a.kind === "cdnu" && !["B2CL", "WPAY", "WOPAY"].includes(a.invoiceType ?? "")) out.push("unregistered_note_type_required");
  if ((a.kind === "b2b" || a.kind === "cdn") && a.invoiceType && !["R", "SEWP", "SEWOP"].includes(a.invoiceType)) out.push("invalid_invoice_type");
  if ((a.kind === "b2cl" || a.kind === "b2cs") && a.invoiceType && a.invoiceType !== "R") out.push("invalid_invoice_type");
  if ((a.kind === "b2cl" || exported) && a.intra) out.push("interstate_required");
  if ((a.invoiceType === "SEWP" || a.invoiceType === "SEWOP") && a.intra) out.push("interstate_required");
  if (a.reverseCharge && a.kind !== "b2b" && a.kind !== "cdn") out.push("unregistered_reverse_charge_not_allowed");
  if (a.kind === "b2cl" && a.value && /^\d+(\.\d{1,2})?$/.test(a.value) && dec(a.value).lte(monthOf(a.originalPeriod || (a.originalDate ? gstPeriodOf(a.originalDate) : a.period)) < "2024-08-01" ? 250000 : 100000)) out.push("b2cl_value_below_threshold");
  for (const l of a.lines) {
    if (![l.rate, l.taxable, l.igst, l.cgst, l.sgst, l.cess].every((v) => typeof v === "string" && /^\d+(?:\.\d{1,2})?$/.test(v))) { out.push("invalid_amount"); continue; }
    const rate = dec(l.rate);
    if (!(GST_RATES as readonly string[]).includes(rate.toString())) out.push("invalid_rate");
    if (dec(l.taxable).lt(0)) out.push("negative_amount");
    if (a.intra && !dec(l.igst).isZero()) out.push("igst_on_intra");
    if (a.intra && dec(l.cgst).minus(l.sgst).abs().gt("0.01")) out.push("unequal_cgst_sgst");
    if (!a.intra && (!dec(l.cgst).isZero() || !dec(l.sgst).isZero())) out.push("cgst_sgst_on_inter");
    // Tax must follow the rate, within a rupee for rounding.
    const expected = a.invoiceType === "SEWOP" || a.invoiceType === "WOPAY" ? dec(0) : dec(l.taxable).times(rate).div(100);
    const given = dec(l.igst).plus(l.cgst).plus(l.sgst);
    if (expected.minus(given).abs().gt(1)) out.push("tax_does_not_match_rate");
    if ((a.invoiceType === "SEWOP" || a.invoiceType === "WOPAY") && (!given.isZero() || !dec(l.cess).isZero())) out.push("tax_on_without_payment_export");
  }
  return [...new Set(out)];
}

/** Section 37's November limit; an annual return filed earlier also closes the window. */
export function amendmentCutoff(supplyDate: string): string {
  const year = Number(supplyDate.slice(0, 4)), month = Number(supplyDate.slice(5, 7));
  return `${year + (month >= 4 ? 1 : 0)}-11-30`;
}

export interface Gstr1aCorrection extends AmendmentInput {
  operation: "add" | "correct";
  /** Reference to the filed GSTR-1 row or the omitted supply, retained for accountant review. */
  sourceReference: string;
  /** Original figures as reported, rather than a second set of book figures. */
  beforeLines: AmendmentLine[];
  beforeIntra?: boolean;
  beforeReverseCharge?: boolean;
  beforeInvoiceType?: string;
  reason: string;
}

export function gstr1aProblems(a: Gstr1aCorrection): string[] {
  const total = (lines: AmendmentLine[]) => money(lines.reduce((s, l) => s.plus(l.taxable).plus(l.igst).plus(l.cgst).plus(l.sgst).plus(l.cess), dec(0)));
  const out = amendmentProblems(a, true);
  if (!out.includes("invalid_amount") && a.kind === "b2cl") out.push(...amendmentProblems({ ...a, value: total(a.lines) }, true));
  if (a.originalPeriod !== a.period) out.push("gstr1a_same_period_only");
  if (!a.sourceReference?.trim()) out.push("source_reference_required");
  if (!a.reason?.trim()) out.push("reason_required");
  if (a.operation !== "add" && a.operation !== "correct") out.push("invalid_operation");
  if (a.operation === "correct") {
    if (!a.beforeLines.length) out.push("gstr1a_original_figures_required");
    else out.push(...amendmentProblems({ ...a, intra: a.beforeIntra ?? a.intra, reverseCharge: a.beforeReverseCharge ?? a.reverseCharge, invoiceType: a.beforeInvoiceType ?? a.invoiceType, lines: a.beforeLines, value: undefined }, true));
  } else if (a.beforeLines.length) out.push("gstr1a_add_has_original_figures");
  return [...new Set(out)];
}

/** For comparison with the portal's 3B only; never a ledger posting or GSTN upload payload. */
export function gstr1aDelta(rows: Gstr1aCorrection[]) {
  const heads = ["taxable", "igst", "cgst", "sgst", "cess"] as const;
  return Object.fromEntries(heads.map((head) => [head, money(rows.reduce((sum, row) => {
    const after = row.reverseCharge ? dec(0) : row.lines.reduce((s, l) => s.plus(l[head]), dec(0));
    const before = row.operation === "correct" && !(row.beforeReverseCharge ?? row.reverseCharge) ? row.beforeLines.reduce((s, l) => s.plus(l[head]), dec(0)) : dec(0);
    return sum.plus(after.minus(before).times((row.kind === "cdn" || row.kind === "cdnu") && row.noteType === "C" ? -1 : 1));
  }, dec(0)))])) as Record<typeof heads[number], string>;
}

const items = (lines: AmendmentLine[], intra: boolean) => lines.map((l, i) => ({
  num: i + 1,
  itm_det: { txval: n(l.taxable), rt: Number(l.rate), ...(intra ? { camt: n(l.cgst), samt: n(l.sgst) } : { iamt: n(l.igst) }), csamt: n(l.cess) },
}));

export interface AmendmentRow extends AmendmentInput { value: string }

/** The three amendment tables of a GSTR-1 for the rows reported in it. Tables with no rows are left out. */
export function amendmentSections(rows: AmendmentRow[]) {
  const group = <T,>(xs: AmendmentRow[], row: (r: AmendmentRow) => T, key: (r: AmendmentRow) => string = (r) => r.ctin!) => {
    const m = new Map<string, T[]>();
    for (const r of xs) { const k = key(r); m.set(k, [...(m.get(k) ?? []), row(r)]); }
    return [...m.entries()];
  };
  const b2ba = group(rows.filter((r) => r.kind === "b2b"), (r) => ({
    oinum: r.originalNumber, oidt: idt(r.originalDate!), inum: r.number, idt: idt(r.docDate!), val: n(r.value), pos: r.pos,
    rchrg: r.reverseCharge ? "Y" : "N", inv_typ: r.invoiceType ?? "R", itms: items(r.lines, r.intra),
  })).map(([ctin, inv]) => ({ ctin, inv }));
  const cdnra = group(rows.filter((r) => r.kind === "cdn"), (r) => ({
    ont_num: r.originalNumber, ont_dt: idt(r.originalDate!), nt_num: r.number, nt_dt: idt(r.docDate!), ntty: r.noteType, val: n(r.value), pos: r.pos,
    rchrg: r.reverseCharge ? "Y" : "N", inv_typ: r.invoiceType ?? "R", itms: items(r.lines, r.intra),
  })).map(([ctin, nt]) => ({ ctin, nt }));
  const b2csa = rows.filter((r) => r.kind === "b2cs").flatMap((r) => r.lines.map((l) => ({
    omon: r.originalPeriod, sply_ty: r.intra ? "INTRA" : "INTER", pos: r.pos, typ: "OE", rt: Number(l.rate), txval: n(l.taxable),
    ...(r.intra ? { camt: n(l.cgst), samt: n(l.sgst) } : { iamt: n(l.igst) }), csamt: n(l.cess),
  })));
  const b2cla = group(rows.filter((r) => r.kind === "b2cl"), (r) => ({
    oinum: r.originalNumber, oidt: idt(r.originalDate!), inum: r.number, idt: idt(r.docDate!), val: n(r.value), itms: items(r.lines, false),
  }), (r) => r.pos).map(([pos, inv]) => ({ pos, inv }));
  const expa = group(rows.filter((r) => r.kind === "exp"), (r) => ({
    oinum: r.originalNumber, oidt: idt(r.originalDate!), inum: r.number, idt: idt(r.docDate!), val: n(r.value),
    itms: r.lines.map((l) => ({ txval: n(l.taxable), rt: Number(l.rate), iamt: n(l.igst), csamt: n(l.cess) })),
  }), (r) => r.invoiceType!).map(([exp_typ, inv]) => ({ exp_typ, inv }));
  const cdnura = rows.filter((r) => r.kind === "cdnu").map((r) => ({
    typ: r.invoiceType === "WPAY" ? "EXPWP" : r.invoiceType === "WOPAY" ? "EXPWOP" : "B2CL", ont_num: r.originalNumber, ont_dt: idt(r.originalDate!),
    nt_num: r.number, nt_dt: idt(r.docDate!), ntty: r.noteType, val: n(r.value), pos: r.pos, itms: items(r.lines, r.intra),
  }));
  return { ...(b2ba.length ? { b2ba } : {}), ...(cdnra.length ? { cdnra } : {}), ...(b2csa.length ? { b2csa } : {}), ...(b2cla.length ? { b2cla } : {}), ...(expa.length ? { expa } : {}), ...(cdnura.length ? { cdnura } : {}) };
}
