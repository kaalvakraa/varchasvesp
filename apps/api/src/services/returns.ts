import { and, asc, desc, eq, gte, inArray, lte, sql } from "drizzle-orm";
import { tables, type Tx } from "@varchasv/db";
import { amendmentSections, b2bInvoiceType, computeInterest, dec, gstSetOff, gstr1Section, itcFrom2b, money, paymentDetail, rule42, rule43, taxPeriod, type AmendmentKind, type Dec } from "@varchasv/domain";
import type { ThreeBControlInput } from "./gst3binputs.js";
import { badRequest } from "../lib/errors.js";
import { resolveCompany } from "./accounting.js";
import { eligibleAssetCredits, matchAssetsToStatement } from "./assets.js";

/**
 * GSTR-1 in the GSTN offline-tool / portal JSON format, and a GSTR-3B summary with the ITC set-off.
 * Dates in GSTR-1 JSON are dd-mm-yyyy; amounts are numbers with 2 decimals.
 */
const n = (v: Dec | string) => Number(money(v));
const idt = (iso: string) => `${iso.slice(8, 10)}-${iso.slice(5, 7)}-${iso.slice(0, 4)}`;

interface TaxRow { taxable: string; cgst: string; sgst: string; utgst: string; igst: string; cess: string; gstRate: string }

/** GSTR-1 item rows: one per tax rate. */
function itemsByRate(lines: TaxRow[], intra: boolean) {
  const byRate = new Map<string, { txval: Dec; iamt: Dec; camt: Dec; samt: Dec; csamt: Dec }>();
  for (const l of lines) {
    const r = String(Number(l.gstRate));
    const cur = byRate.get(r) ?? { txval: dec(0), iamt: dec(0), camt: dec(0), samt: dec(0), csamt: dec(0) };
    cur.txval = cur.txval.plus(l.taxable);
    cur.iamt = cur.iamt.plus(l.igst);
    cur.camt = cur.camt.plus(l.cgst);
    cur.samt = cur.samt.plus(l.sgst).plus(l.utgst);
    cur.csamt = cur.csamt.plus(l.cess);
    byRate.set(r, cur);
  }
  return [...byRate.entries()].sort((a, b) => Number(a[0]) - Number(b[0])).map(([rt, v], i) => ({
    num: i + 1,
    itm_det: { txval: n(v.txval), rt: Number(rt), ...(intra ? { camt: n(v.camt), samt: n(v.samt) } : { iamt: n(v.iamt) }), csamt: n(v.csamt) },
  }));
}

export async function gstr1(tx: Tx, companyId: string | undefined, fp: string, quarterly = false) {
  const { to } = taxPeriod(fp);
  const periods = quarterly ? [2, 1, 0].map(i => String(Number(fp.slice(0, 2)) - i).padStart(2, "0") + fp.slice(2)) : [fp];
  const { from } = taxPeriod(periods[0]!);
  const company = await resolveCompany(tx, companyId);
  const [branch] = await tx.select().from(tables.branches).where(and(eq(tables.branches.companyId, company.id), eq(tables.branches.isHeadOffice, true)));
  if (!branch?.gstin) throw badRequest("branch_gstin_required");

  const invoices = await tx.select().from(tables.salesInvoices)
    .where(and(eq(tables.salesInvoices.companyId, company.id), gte(tables.salesInvoices.date, from), lte(tables.salesInvoices.date, to)))
    .orderBy(asc(tables.salesInvoices.number));
  const lines = invoices.length ? await tx.select({ line: tables.salesInvoiceLines, hsn: sql<string | null>`${tables.salesInvoiceLines.statutoryFacts}->>'hsn'`, uom: sql<string>`${tables.salesInvoiceLines.statutoryFacts}->>'uom'`, kind: sql<string>`${tables.salesInvoiceLines.statutoryFacts}->>'kind'` })
    .from(tables.salesInvoiceLines)
    .where(sql`${tables.salesInvoiceLines.invoiceId} in (select id from sales_invoices where company_id = ${company.id} and date between ${from}::date and ${to}::date and status = 'posted')`) : [];
  const notes = await tx.select({ note: tables.creditNotes, inv: tables.salesInvoices }).from(tables.creditNotes)
    .innerJoin(tables.salesInvoices, eq(tables.salesInvoices.id, tables.creditNotes.invoiceId))
    .where(and(eq(tables.creditNotes.companyId, company.id), gte(tables.creditNotes.date, from), lte(tables.creditNotes.date, to)));
  const noteLines = notes.length ? await tx.select({ line: tables.creditNoteLines, hsn: sql<string | null>`${tables.creditNoteLines.statutoryFacts}->>'hsn'`, uom: sql<string>`${tables.creditNoteLines.statutoryFacts}->>'uom'`, kind: sql<string>`${tables.creditNoteLines.statutoryFacts}->>'kind'` })
    .from(tables.creditNoteLines)
    .where(sql`${tables.creditNoteLines.noteId} in (select id from credit_notes where company_id = ${company.id} and date between ${from}::date and ${to}::date and status = 'posted')`) : [];

  if ([...lines, ...noteLines].some(l => !l.line.statutoryFacts)) throw badRequest("gst_item_facts_review_required");
  const posted = invoices.filter((i) => i.status === "posted");
  const disposalAssets = await tx.select().from(tables.assets).where(and(eq(tables.assets.companyId, company.id), eq(tables.assets.status, "disposed"), gte(tables.assets.disposedOn, from), lte(tables.assets.disposedOn, to)));
  if (disposalAssets.some(a => !a.disposalTax)) throw badRequest("gst_asset_facts_review_required");
  const disposals = disposalAssets.flatMap(a => a.disposalTax && dec(a.disposalTax.taxable).gt(0) ? [a.disposalTax] : []);
  // Lines at a nil rate are reported in Table 8 (nil-rated, exempt and non-GST), not in the invoice and note tables, so nothing is reported twice; exports keep every line.
  const reportable = <T extends { gstRate: string }>(ls: T[], supplyKind: string) => (supplyKind === "export" || supplyKind === "sez" ? ls : ls.filter((l) => dec(l.gstRate).gt(0)));
  const linesOf = (id: string) => lines.filter((l) => l.line.invoiceId === id).map((l) => l.line);
  const b2b = new Map<string, unknown[]>();
  const b2cl = new Map<string, unknown[]>();
  const b2cs = new Map<string, { sply_ty: string; pos: string; rt: number; typ: "OE"; txval: Dec; iamt: Dec; camt: Dec; samt: Dec; csamt: Dec }>();
  const exp = { WPAY: [] as unknown[], WOPAY: [] as unknown[] };
  const exportIds = posted.filter(inv => inv.supplyKind === "export").map(inv => inv.id);
  const shipments = new Map((exportIds.length ? await tx.select().from(tables.exportShipments)
    .where(and(eq(tables.exportShipments.companyId, company.id), inArray(tables.exportShipments.invoiceId, exportIds))) : []).map(sh => [sh.invoiceId, sh]));
  const sectionOf = new Map<string, string>();

  const addB2cs = (pos: string, intra: boolean, ls: TaxRow[], sign: 1 | -1) => {
    for (const l of ls) {
      const rt = Number(l.gstRate);
      const key = `${pos}|${rt}|${intra}`;
      const cur = b2cs.get(key) ?? { sply_ty: intra ? "INTRA" : "INTER", pos, rt, typ: "OE" as const, txval: dec(0), iamt: dec(0), camt: dec(0), samt: dec(0), csamt: dec(0) };
      cur.txval = cur.txval.plus(dec(l.taxable).times(sign));
      cur.iamt = cur.iamt.plus(dec(l.igst).times(sign));
      cur.camt = cur.camt.plus(dec(l.cgst).times(sign));
      cur.samt = cur.samt.plus(dec(l.sgst).plus(l.utgst).times(sign));
      cur.csamt = cur.csamt.plus(dec(l.cess).times(sign));
      b2cs.set(key, cur);
    }
  };

  for (const inv of posted) {
    const section = gstr1Section({ customerGstin: inv.customerGstin, supplyKind: inv.supplyKind as "intra", invoiceDate: inv.date, invoiceValue: inv.total });
    sectionOf.set(inv.id, section);
    const ls = reportable(linesOf(inv.id), inv.supplyKind);
    if (!ls.length) continue;                       // every line is nil-rated, exempt or non-GST: it is in Table 8
    const row = { inum: inv.number, idt: idt(inv.date), val: n(inv.total), itms: itemsByRate(ls, inv.supplyKind === "intra") };
    if (section === "B2B") {
      const list = b2b.get(inv.customerGstin!) ?? [];
      list.push({ ...row, pos: inv.placeOfSupply, rchrg: inv.reverseCharge ? "Y" : "N", inv_typ: b2bInvoiceType(inv.supplyKind, inv.lut) });
      b2b.set(inv.customerGstin!, list);
    } else if (section === "B2CL") {
      const list = b2cl.get(inv.placeOfSupply) ?? [];
      list.push(row);
      b2cl.set(inv.placeOfSupply, list);
    } else if (section === "EXP") {
      const shipment = shipments.get(inv.id);
      exp[inv.lut ? "WOPAY" : "WPAY"].push({ ...row,
        ...(shipment?.portCode ? { sbpcode: shipment.portCode.trim().toUpperCase() } : {}),
        ...(shipment?.shippingBillNo ? { sbnum: shipment.shippingBillNo.trim() } : {}),
        ...(shipment?.shippingBillDate ? { sbdt: idt(shipment.shippingBillDate) } : {}),
        itms: row.itms.map((i) => ({ txval: i.itm_det.txval, rt: i.itm_det.rt, iamt: "iamt" in i.itm_det ? i.itm_det.iamt : 0, csamt: i.itm_det.csamt })) });
    } else {
      addB2cs(inv.placeOfSupply, inv.supplyKind === "intra", ls, 1);
    }
  }

  for (const d of disposals) {
    if (!dec(d.gstRate).gt(0)) continue;
    const section = gstr1Section({customerGstin: d.buyerGstin, supplyKind: d.supplyKind as "intra", invoiceDate: d.date, invoiceValue: d.total});
    const row = {inum: d.number, idt: idt(d.date), val: n(d.total), itms: itemsByRate([d], d.supplyKind === "intra")};
    if (section === "B2B") {
      const list = b2b.get(d.buyerGstin!) ?? [];
      list.push({...row, pos: d.placeOfSupply, rchrg: "N", inv_typ: "R"}); b2b.set(d.buyerGstin!, list);
    } else if (section === "B2CL") {
      const list = b2cl.get(d.placeOfSupply) ?? []; list.push(row); b2cl.set(d.placeOfSupply, list);
    } else addB2cs(d.placeOfSupply, d.supplyKind === "intra", [d], 1);
  }

  // Credit notes: registered → CDNR; unregistered B2CL invoices → CDNUR; B2CS ones reduce the B2CS totals.
  const cdnr = new Map<string, unknown[]>();
  const cdnur: unknown[] = [];
  for (const { note, inv } of notes.filter((x) => x.note.status === "posted")) {
    const nls = reportable(noteLines.filter((l) => l.line.noteId === note.id).map((l) => l.line), note.supplyKind);
    if (!nls.length) continue;
    const section = gstr1Section({ customerGstin: inv.customerGstin, supplyKind: inv.supplyKind as "intra", invoiceDate: inv.date, invoiceValue: inv.total });
    const row = { ntty: "C", nt_num: note.number, nt_dt: idt(note.date), val: n(note.total), itms: itemsByRate(nls, note.supplyKind === "intra") };
    if (section === "B2B") {
      const list = cdnr.get(inv.customerGstin!) ?? [];
      list.push({ ...row, pos: note.placeOfSupply, rchrg: inv.reverseCharge ? "Y" : "N", inv_typ: b2bInvoiceType(inv.supplyKind, inv.lut) });
      cdnr.set(inv.customerGstin!, list);
    } else if (section === "B2CL" || section === "EXP") {
      cdnur.push({ ...row, typ: section === "EXP" ? (inv.lut ? "EXPWOP" : "EXPWP") : "B2CL", pos: note.placeOfSupply });
    } else {
      addB2cs(note.placeOfSupply, note.supplyKind === "intra", nls, -1);
    }
  }

  // POS bills are B2C sales in our own state: B2CS by rate, and their lines in the B2C HSN summary.
  const posBills = await tx.select().from(tables.posBills)
    .where(and(eq(tables.posBills.companyId, company.id), gte(tables.posBills.date, from), lte(tables.posBills.date, to)));
  const paidPos = posBills.filter((b) => b.status === "paid");
  const posLines = paidPos.length ? await tx.select({ line: tables.posBillLines, uom: sql<string>`${tables.posBillLines.statutoryFacts}->>'uom'`, kind: sql<string>`${tables.posBillLines.statutoryFacts}->>'kind'` }).from(tables.posBillLines)
    .where(sql`${tables.posBillLines.billId} in (select id from pos_bills where company_id = ${company.id} and date between ${from}::date and ${to}::date and status = 'paid')`) : [];
  if (posLines.some(l => !l.line.statutoryFacts)) throw badRequest("gst_item_facts_review_required");
  for (const b of paidPos) {
    addB2cs(branch.stateCode, true, b.taxByRate.filter((r) => dec(r.rate).gt(0)).map((r) => ({ taxable: r.taxable, cgst: r.cgst, sgst: r.sgst, utgst: "0", igst: "0", cess: r.cess, gstRate: r.rate })), 1);
  }
  // Goods returned at the counter come off B2CS (and the B2C HSN summary) in the month of the return.
  const posRets = await tx.select().from(tables.posReturns)
    .where(and(eq(tables.posReturns.companyId, company.id), gte(tables.posReturns.date, from), lte(tables.posReturns.date, to)));
  for (const r of posRets) addB2cs(branch.stateCode, true, r.lines.filter((l) => dec(l.gstRate).gt(0)).map((l) => ({ ...l, utgst: "0", igst: "0" })), -1);
  if (posRets.some(r => r.lines.some(l => !l.statutoryFacts))) throw badRequest("gst_item_facts_review_required");

  // HSN summary (net of credit notes), split B2B / B2C as the portal now requires.
  const hsnRows = new Map<string, { hsn_sc: string; uqc: string; rt: number; b2b: boolean; qty: Dec; txval: Dec; iamt: Dec; camt: Dec; samt: Dec; csamt: Dec }>();
  const addHsn = (hsn: string | null, uqc: string, l: TaxRow & { qty: string }, isB2b: boolean, sign: 1 | -1) => {
    if (uqc === "NA") uqc = "OTH";
    const key = `${hsn}|${uqc}|${Number(l.gstRate)}|${isB2b}`;
    const cur = hsnRows.get(key) ?? { hsn_sc: hsn ?? "", uqc, rt: Number(l.gstRate), b2b: isB2b, qty: dec(0), txval: dec(0), iamt: dec(0), camt: dec(0), samt: dec(0), csamt: dec(0) };
    cur.qty = cur.qty.plus(dec(l.qty).times(sign));
    cur.txval = cur.txval.plus(dec(l.taxable).times(sign));
    cur.iamt = cur.iamt.plus(dec(l.igst).times(sign));
    cur.camt = cur.camt.plus(dec(l.cgst).times(sign));
    cur.samt = cur.samt.plus(dec(l.sgst).plus(l.utgst).times(sign));
    cur.csamt = cur.csamt.plus(dec(l.cess).times(sign));
    hsnRows.set(key, cur);
  };
  for (const l of lines) addHsn(l.hsn, l.kind === "service" ? "NA" : l.uom, l.line, sectionOf.get(l.line.invoiceId) === "B2B", 1);
  for (const l of noteLines) {
    const inv = notes.find((x) => x.note.id === l.line.noteId)!.inv;
    addHsn(l.hsn, l.kind === "service" ? "NA" : l.uom, l.line, !!inv.customerGstin, -1);
  }
  for (const l of posLines) addHsn(l.line.hsn, l.kind === "service" ? "NA" : l.uom, { ...l.line, utgst: "0", igst: "0" }, false, 1);
  for (const r of posRets) for (const l of r.lines) {
    addHsn(l.hsn, l.statutoryFacts!.kind === "service" ? "NA" : l.statutoryFacts!.uom, { ...l, utgst: "0", igst: "0" }, false, -1);
  }
  for (const d of disposals) addHsn(d.hsn, "NOS", {...d, qty: "1"}, !!d.buyerGstin, 1);
  const hsnData = (b2bRows: boolean) => [...hsnRows.values()].filter((h) => h.b2b === b2bRows).map((h, i) => ({
    num: i + 1, hsn_sc: h.hsn_sc, uqc: h.uqc, qty: Number(h.qty.toFixed(2)), rt: h.rt, txval: n(h.txval), iamt: n(h.iamt), camt: n(h.camt), samt: n(h.samt), csamt: n(h.csamt),
  }));

  // Documents issued: invoice and credit-note number ranges, with cancelled counts.
  const range = (docs: { number: string; status: string }[], docNum: number) => {
    if (!docs.length) return null;
    const sorted = [...docs].sort((a, b) => a.number.localeCompare(b.number, "en", { numeric: true }));
    const cancelled = sorted.filter((d) => d.status === "cancelled").length;
    return { doc_num: docNum, docs: [{ num: 1, from: sorted[0]!.number, to: sorted.at(-1)!.number, totnum: sorted.length, cancel: cancelled, net_issue: sorted.length - cancelled }] };
  };

  // Invoices issued: the invoice series and each POS terminal's own series, numbered one after another.
  const docDetails = () => {
    const invoiceRanges = [range(invoices, 1), range(disposals.map(d => ({number: d.number, status: "posted"})), 1), ...[...new Set(posBills.map((b) => b.number.split("/")[0]))].sort()
      .map((prefix) => range(posBills.filter((b) => b.number.split("/")[0] === prefix).map((b) => ({ number: b.number, status: b.status === "void" ? "cancelled" : "posted" })), 1))]
      .filter((r): r is NonNullable<typeof r> => !!r);
    const merged = invoiceRanges.length ? [{ doc_num: 1, docs: invoiceRanges.flatMap((r) => r.docs).map((d, i) => ({ ...d, num: i + 1 })) }] : [];
    // Credit notes: the credit-note series and each counter's returns series.
    const noteRanges = [range(notes.map((x) => x.note), 5), ...[...new Set(posRets.map((r) => r.number.split("/")[0]))].sort()
      .map((prefix) => range(posRets.filter((r) => r.number.split("/")[0] === prefix).map((r) => ({ number: r.number, status: "posted" })), 5))]
      .filter((r): r is NonNullable<typeof r> => !!r);
    const notesMerged = noteRanges.length ? [{ doc_num: 5, docs: noteRanges.flatMap((r) => r.docs).map((d, i) => ({ ...d, num: i + 1 })) }] : [];
    return [...merged, ...notesMerged];
  };

  const nilTable = nilExemptNonGstTable(await outwardNature(tx, company.id, from, to));
  const amendments = await tx.select().from(tables.gstr1Amendments)
    .where(and(eq(tables.gstr1Amendments.companyId, company.id), inArray(tables.gstr1Amendments.period, periods))).orderBy(asc(tables.gstr1Amendments.createdAt));
  const json = {
    gstin: branch.gstin,
    fp,
    b2b: [...b2b.entries()].map(([ctin, inv]) => ({ ctin, inv })),
    b2cl: [...b2cl.entries()].map(([pos, inv]) => ({ pos, inv })),
    b2cs: [...b2cs.values()].map((r) => ({ sply_ty: r.sply_ty, pos: r.pos, typ: r.typ, rt: r.rt, txval: n(r.txval), ...(r.sply_ty === "INTER" ? { iamt: n(r.iamt) } : { camt: n(r.camt), samt: n(r.samt) }), csamt: n(r.csamt) })),
    exp: Object.entries(exp).filter(([, inv]) => inv.length).map(([exp_typ, inv]) => ({ exp_typ, inv })),
    cdnr: [...cdnr.entries()].map(([ctin, nt]) => ({ ctin, nt })),
    cdnur,
    // Table 8: nil-rated, exempt and non-GST outward supplies, worked out line by line, by inter or intra-state and registered or unregistered buyer.
    nil: { inv: nilTable.map(r => ({ sply_ty: r.sply_ty, nil_amt: n(r.nil_amt), expt_amt: n(r.expt_amt), ngsup_amt: n(r.ngsup_amt) })) },
    hsn: { hsn_b2b: hsnData(true), hsn_b2c: hsnData(false) },
    doc_issue: { doc_det: docDetails() },
    // Corrections to earlier months' supplies recorded for this return: B2BA, CDNRA and B2CSA.
    ...amendmentSections(amendments.map((a) => ({
      kind: a.kind as AmendmentKind, period: a.period, ctin: a.ctin, originalNumber: a.originalNumber, originalDate: a.originalDate, originalPeriod: a.originalPeriod,
      number: a.number, docDate: a.docDate, noteType: a.noteType, pos: a.pos, intra: a.intra, reverseCharge: a.reverseCharge, invoiceType: a.invoiceType, value: a.value, lines: a.lines,
    }))),
  };

  const sum = (xs: { taxable: string; cgst: string; sgst: string; utgst: string; igst: string; cess: string; total: string }[]) => ({
    count: xs.length,
    taxable: money(xs.reduce((s, x) => s.plus(x.taxable), dec(0))),
    tax: money(xs.reduce((s, x) => s.plus(x.cgst).plus(x.sgst).plus(x.utgst).plus(x.igst).plus(x.cess), dec(0))),
    total: money(xs.reduce((s, x) => s.plus(x.total), dec(0))),
  });
  const summary = {
    B2B: sum(posted.filter((i) => sectionOf.get(i.id) === "B2B")),
    B2CL: sum(posted.filter((i) => sectionOf.get(i.id) === "B2CL")),
    B2CS: sum(posted.filter((i) => sectionOf.get(i.id) === "B2CS")),
    EXP: sum(posted.filter((i) => sectionOf.get(i.id) === "EXP")),
    creditNotes: sum(notes.filter((x) => x.note.status === "posted").map((x) => x.note)),
    POS: sum(paidPos.map((b) => ({ ...b, utgst: "0", igst: "0" }))),
    posReturns: sum(posRets.map((r) => ({ ...r, utgst: "0", igst: "0" }))),
    assetDisposals: sum(disposals),
    nilExemptNonGst: {
      nilRated: money(nilTable.reduce((t, r) => t.plus(r.nil_amt), dec(0))), exempt: money(nilTable.reduce((t, r) => t.plus(r.expt_amt), dec(0))), nonGst: money(nilTable.reduce((t, r) => t.plus(r.ngsup_amt), dec(0))),
    },
    cancelledInvoices: invoices.length - posted.length,
    amendments: amendments.length,
  };
  return { period: { fp, from, to }, summary, json };
}


/** The nature of an outward supply for the returns, decided line by line. A rate above nil is taxable whatever else is on the bill; at nil it follows the item (nil-rated, exempt or non-GST); exports and SEZ supplies are zero-rated. */
export type SupplyNature = "taxable" | "zero_rated" | "nil_rated" | "exempt" | "non_gst";
export type OutwardRow = { nature: SupplyNature; kind: "intra" | "inter" | "export" | "sez"; registered: boolean; taxable: string; igst: string; cgst: string; sgst: string; cess: string };

/**
 * Every outward line of the period (invoices, credit notes, counter bills and counter returns) with its nature, the supply kind and whether the buyer is
 * registered, summed. Credit notes and returns count negative. This is the one place the returns read nature from, so GSTR-3B 3.1 and GSTR-1 Table 8 cannot
 * disagree and a mixed bill's nil lines are never counted as taxable.
 */
export async function outwardNature(tx: Tx, companyId: string, from: string, to: string): Promise<OutwardRow[]> {
  const [missingAssetFacts] = await tx.select({id: tables.assets.id}).from(tables.assets).where(and(eq(tables.assets.companyId, companyId), eq(tables.assets.status, "disposed"), gte(tables.assets.disposedOn, from), lte(tables.assets.disposedOn, to), sql`${tables.assets.disposalTax} is null`)).limit(1);
  if (missingAssetFacts) throw badRequest("gst_asset_facts_review_required");
  const rows = await tx.execute<OutwardRow>(sql`
    with src as (
      select 1 as sign, d.supply_kind as kind, (d.customer_gstin is not null) as registered, l.gst_rate, l.taxable, l.igst, l.cgst, (l.sgst + l.utgst) as sgst, l.cess, l.gst_treatment as treatment
      from sales_invoice_lines l join sales_invoices d on d.id = l.invoice_id
      where d.company_id = ${companyId} and d.status = 'posted' and d.date between ${from}::date and ${to}::date
      union all
      select -1, n.supply_kind, (inv.customer_gstin is not null), l.gst_rate, l.taxable, l.igst, l.cgst, (l.sgst + l.utgst), l.cess, l.gst_treatment
      from credit_note_lines l join credit_notes n on n.id = l.note_id join sales_invoices inv on inv.id = n.invoice_id
      where n.company_id = ${companyId} and n.status = 'posted' and n.date between ${from}::date and ${to}::date
      union all
      select 1, 'intra', false, l.gst_rate, l.taxable, 0, l.cgst, l.sgst, l.cess, l.gst_treatment
      from pos_bill_lines l join pos_bills b on b.id = l.bill_id
      where b.company_id = ${companyId} and b.status = 'paid' and b.date between ${from}::date and ${to}::date
      union all
      select -1, 'intra', false, x."gstRate"::numeric, x.taxable::numeric, 0, x.cgst::numeric, x.sgst::numeric, x.cess::numeric, coalesce(x."gstTreatment", original.gst_treatment)
      from pos_returns r cross join lateral jsonb_to_recordset(r.lines) as x("itemId" text, "billLineId" text, "gstRate" text, "gstTreatment" text, taxable text, cgst text, sgst text, cess text)
      left join pos_bill_lines original on original.id = x."billLineId"::uuid
      where r.company_id = ${companyId} and r.date between ${from}::date and ${to}::date
      union all
      -- An asset sale carries any extra tax section 18(6) adds over the tax on the sale value (services/assets.ts), so 3.1(a) holds what the output ledgers hold.
      select 1, d.disposal_tax->>'supplyKind', (d.disposal_tax->>'buyerGstin' is not null),
        (d.disposal_tax->>'gstRate')::numeric, (d.disposal_tax->>'taxable')::numeric,
        (d.disposal_tax->>'igst')::numeric + coalesce((d.disposal_tax->'s186'->'additionalHeads'->>'igst')::numeric, 0),
        (d.disposal_tax->>'cgst')::numeric + coalesce((d.disposal_tax->'s186'->'additionalHeads'->>'cgst')::numeric, 0),
        (d.disposal_tax->>'sgst')::numeric + (d.disposal_tax->>'utgst')::numeric + coalesce((d.disposal_tax->'s186'->'additionalHeads'->>'sgst')::numeric, 0) + coalesce((d.disposal_tax->'s186'->'additionalHeads'->>'utgst')::numeric, 0),
        (d.disposal_tax->>'cess')::numeric, 'nil_rated'
      from assets d where d.company_id = ${companyId} and d.status = 'disposed' and d.disposal_tax is not null
        and d.disposed_on between ${from}::date and ${to}::date and (d.disposal_tax->>'taxable')::numeric > 0
    )
    select case when kind in ('export', 'sez') then 'zero_rated' when gst_rate > 0 then 'taxable' when treatment = 'exempt' then 'exempt' when treatment = 'non_gst' then 'non_gst' when treatment in ('nil_rated','taxable') then 'nil_rated' else 'unreviewed' end as nature,
      kind, registered, sum(sign * taxable)::text as taxable, sum(sign * igst)::text as igst, sum(sign * cgst)::text as cgst, sum(sign * sgst)::text as sgst, sum(sign * cess)::text as cess
    from src group by 1, 2, 3`);
  if (rows.some(r => String(r.nature) === "unreviewed")) throw badRequest("gst_treatment_review_required");
  return [...rows].map((r) => ({ ...r, taxable: money(r.taxable), igst: money(r.igst), cgst: money(r.cgst), sgst: money(r.sgst), cess: money(r.cess) }));
}

const natureTotals = (rows: OutwardRow[], natures: SupplyNature[]) => {
  const pick = rows.filter((r) => natures.includes(r.nature));
  const sumOf = (k: "taxable" | "igst" | "cgst" | "sgst" | "cess") => money(pick.reduce((t, r) => t.plus(r[k]), dec(0)));
  return { taxable: sumOf("taxable"), igst: sumOf("igst"), cgst: sumOf("cgst"), sgst: sumOf("sgst"), cess: sumOf("cess") };
};

/** GSTR-1 Table 8: nil-rated, exempt and non-GST outward supplies, by inter or intra-state and registered or unregistered buyer. */
export function nilExemptNonGstTable(rows: OutwardRow[]) {
  const buckets: { sply_ty: "INTRB2B" | "INTRAB2B" | "INTRB2C" | "INTRAB2C"; inter: boolean; registered: boolean }[] = [
    { sply_ty: "INTRB2B", inter: true, registered: true }, { sply_ty: "INTRAB2B", inter: false, registered: true },
    { sply_ty: "INTRB2C", inter: true, registered: false }, { sply_ty: "INTRAB2C", inter: false, registered: false },
  ];
  const amount = (b: (typeof buckets)[number], nature: SupplyNature) => money(rows.filter((r) => r.nature === nature && r.kind !== "export" && r.kind !== "sez" && (r.kind === "inter") === b.inter && r.registered === b.registered).reduce((t, r) => t.plus(r.taxable), dec(0)));
  return buckets.map((b) => ({ sply_ty: b.sply_ty, nil_amt: amount(b, "nil_rated"), expt_amt: amount(b, "exempt"), ngsup_amt: amount(b, "non_gst") }));
}

/** Rupee amounts per tax head, as strings. */
export interface TaxHeadsIn { igst?: string | undefined; cgst?: string | undefined; sgst?: string | undefined; cess?: string | undefined }
/** Figures an accountant types for the return because the books cannot know them (kept in `gst_workpapers.manual`). */
export interface Manual3b {
  itcBasis?: "books" | "2b" | undefined;
  controls?: ThreeBControlInput | undefined;
  importGoods?: TaxHeadsIn | undefined; importServices?: TaxHeadsIn | undefined; isd?: TaxHeadsIn | undefined;
  /** 4(B)(1): ITC reversed under rules 38, 42, 43 and section 17(5). */
  reversalRules?: TaxHeadsIn | undefined;
  /**
   * 4(D), for information only (it does not reduce net ITC). Since Notification 14/2022-CT and Circular 170/02/2022-GST (para 4.3): 4(D)(1) is
   * ITC reclaimed that was reversed under 4(B)(2) in an earlier period (JSON itc_inelg ty "RUL"), and 4(D)(2) is ITC not available under
   * section 16(4) or restricted by place-of-supply rules (ty "OTH"). Credit blocked under section 17(5) is reversed in 4(B)(1), not shown here.
   */
  ineligibleRule?: TaxHeadsIn | undefined; ineligibleOther?: TaxHeadsIn | undefined;
  /** 3.1(e): outward supplies that are not GST. */
  nonGstOutward?: string | undefined;
  /** 5: exempt, nil-rated and non-GST inward supplies. */
  exemptInwardInter?: string | undefined; exemptInwardIntra?: string | undefined; nonGstInwardInter?: string | undefined; nonGstInwardIntra?: string | undefined;
  /** 5.1: interest and late fee by head. */
  interest?: TaxHeadsIn | undefined; lateFee?: TaxHeadsIn | undefined;
}

/**
 * GSTR-3B: outward tax (3.1), inter-state supplies to unregistered buyers (3.2), ITC with reversals (4), inward exempt
 * supplies (5), interest and late fee (5.1) and how credit pays the tax (6.1). `manualIn` carries what only the accountant knows.
 */
export async function gstr3b(tx: Tx, companyId: string | undefined, fp: string, manualIn?: Manual3b, selectedBasis?: "books" | "2b") {
  const manual = manualIn ?? {};
  const itcBasis=selectedBasis??manual.itcBasis??"books";
  const { from, to } = taxPeriod(fp);
  const company = await resolveCompany(tx, companyId);
  const totals = async (table: "sales_invoices" | "credit_notes" | "purchase_bills" | "purchase_returns", where: ReturnType<typeof sql>) => {
    const [r] = await tx.execute<{ taxable: string; igst: string; cgst: string; sgst: string; cess: string }>(sql`
      select coalesce(sum(taxable),0) as taxable, coalesce(sum(igst),0) as igst, coalesce(sum(cgst),0) as cgst,
             coalesce(sum(sgst + utgst),0) as sgst, coalesce(sum(cess),0) as cess
      from ${sql.raw(table)} where company_id = ${company.id} and status = 'posted' and date between ${from}::date and ${to}::date and ${where}`);
    return r!;
  };
  const minus = (a: Record<string, string>, b: Record<string, string>) =>
    Object.fromEntries(["taxable", "igst", "cgst", "sgst", "cess"].map((k) => [k, money(dec(a[k]!).minus(b[k]!))])) as Record<"taxable" | "igst" | "cgst" | "sgst" | "cess", string>;
  const plus = (a: Record<string, string>, b: Record<string, string>) =>
    Object.fromEntries(["taxable", "igst", "cgst", "sgst", "cess"].map((k) => [k, money(dec(a[k]!).plus(b[k]!))])) as Record<"taxable" | "igst" | "cgst" | "sgst" | "cess", string>;

  // Nature is decided line by line (invoices, credit notes, counter bills and returns alike): a bill with taxable and nil-rated lines reports each in its own place,
  // and a counter bill of only nil-rated goods is reported as nil-rated, not left out.
  const outward = await outwardNature(tx, company.id, from, to);
  const taxableOut = natureTotals(outward, ["taxable"]);
  const controls=manual.controls;
  // Supplies declared here are separated from ordinary outward liability if already in the books.
  if(controls?.ecoOperatorIncludedInBooks) for(const k of ["taxable","igst","cgst","sgst","cess"] as const) taxableOut[k]=money(dec(taxableOut[k]).minus(controls.ecoOperator[k]));
  if(controls?.ecoSupplierIncludedInBooks) taxableOut.taxable=money(dec(taxableOut.taxable).minus(controls.ecoSupplierTaxable));
  if((controls?.ecoOperatorIncludedInBooks||controls?.ecoSupplierIncludedInBooks)&&Object.values(taxableOut).some(v=>dec(v).lt(0)))throw badRequest("eco_control_exceeds_books");
  const zeroRated = natureTotals(outward, ["zero_rated"]);
  const nilRated = natureTotals(outward, ["nil_rated", "exempt"]);
  const nonGstBooks = natureTotals(outward, ["non_gst"]).taxable;
  const rcmReturn = sql`exists (select 1 from purchase_bills b where b.id = purchase_returns.bill_id and b.reverse_charge)`;
  const rcmInward = minus(await totals("purchase_bills", sql`reverse_charge`), await totals("purchase_returns", rcmReturn));
  // A fixed asset bought on a tax invoice is not a purchase bill, so its input tax lives on the asset
  // record rather than in `purchase_bills`. The ledger already debits input CGST/SGST/IGST the moment the
  // business records the credit as eligible (services/assets.ts), so the return has to claim the same
  // figure: leaving it out made 3B understate credit against a trial balance that already held it.
  const [assetItc] = await tx.execute<{ taxable: string; igst: string; cgst: string; sgst: string; cess: string }>(sql`
    select coalesce(sum((purchase_tax->>'taxable')::numeric), 0) as taxable,
           coalesce(sum((purchase_tax->>'igst')::numeric), 0) as igst,
           coalesce(sum((purchase_tax->>'cgst')::numeric), 0) as cgst,
           coalesce(sum((purchase_tax->>'sgst')::numeric), 0) + coalesce(sum((purchase_tax->>'utgst')::numeric), 0) as sgst,
           coalesce(sum((purchase_tax->>'cess')::numeric), 0) as cess
    from assets where company_id = ${company.id} and purchase_tax->>'itcTreatment' = 'eligible'
      and (purchase_tax->>'date')::date between ${from}::date and ${to}::date`);
  const itcPerBooks = plus(
    minus(await totals("purchase_bills", sql`not reverse_charge`), await totals("purchase_returns", sql`not ${rcmReturn}`)),
    assetItc!,
  );

  // The latest GSTR-2B statement imported for the period, if any.
  const [imp] = await tx.select().from(tables.gstr2bImports)
    .where(and(eq(tables.gstr2bImports.companyId, company.id), eq(tables.gstr2bImports.period, fp), eq(tables.gstr2bImports.source, "2b")))
    .orderBy(desc(tables.gstr2bImports.importedAt)).limit(1);
  const stmtRows = imp ? await tx.select().from(tables.gstr2bRows).where(eq(tables.gstr2bRows.importId, imp.id)) : [];
  // Credit driven by the statement: only as far as GSTR-2B shows it (Rule 36(4)), with what is held back and why.
  const bills = await tx.execute<{ id: string; igst: string; cgst: string; sgst: string; utgst: string; cess: string }>(sql`
    select id, igst, cgst, sgst, utgst, cess from purchase_bills where company_id = ${company.id} and status = 'posted' and not reverse_charge and date between ${from}::date and ${to}::date`);
  // A capital-goods invoice lives on the asset, not in purchase_bills, so the statement's bill matching never links it. Its
  // statement row is matched to the asset here (same GSTIN and invoice number) and claimed like a bill: the lower of the
  // books and the statement (Rule 36(4)). Without this the 2B basis left every asset invoice out of Table 4(A)(5).
  const assetCredits = await eligibleAssetCredits(tx, company.id);
  const assetMatches = matchAssetsToStatement(assetCredits, stmtRows);
  const periodAssets = assetCredits.filter((a) => a.date >= from && a.date <= to);
  const matchedAssetIds = new Set([...assetMatches.values()].map((m) => m.asset.id));
  const fromStatement = imp ? itcFrom2b(
    stmtRows.map((r) => { const am = assetMatches.get(r.id); return { kind: r.kind === "invoice" ? "invoice" as const : "note" as const, itcAvailable: r.itcAvailable, decision: r.decision, reviewRequired: r.match === "amount_diff" || !!am?.diff, billId: r.billId ?? (am ? `asset:${am.asset.id}` : null), igst: r.igst, cgst: r.cgst, sgst: r.sgst, cess: r.cess, ...((r.metadata??{}) as {section?:string;imsAction?:string;noteType?:"credit"|"debit";amendmentDelta?:{igst:string;cgst:string;sgst:string;cess:string}}) }; }),
    new Map([
      ...[...bills].map((b) => [b.id, { igst: money(b.igst), cgst: money(b.cgst), sgst: money(dec(b.sgst).plus(b.utgst)), cess: money(b.cess) }] as const),
      ...assetCredits.filter((a) => matchedAssetIds.has(a.id) || periodAssets.includes(a)).map((a) => [`asset:${a.id}`, a.heads] as const),
    ]),
  ) : null;
  const useStatement = itcBasis === "2b" && !!fromStatement;
  const itcAll = useStatement ? { taxable: itcPerBooks.taxable, ...fromStatement!.claim } : itcPerBooks;

  type H4 = { igst: string; cgst: string; sgst: string; cess: string };
  const heads = (x: H4) => ({ igst: x.igst, cgst: x.cgst, sgst: x.sgst, cess: x.cess });
  const add = (a: H4, b: H4): H4 => ({ igst: money(dec(a.igst).plus(b.igst)), cgst: money(dec(a.cgst).plus(b.cgst)), sgst: money(dec(a.sgst).plus(b.sgst)), cess: money(dec(a.cess).plus(b.cess)) });
  const h4 = (x?: TaxHeadsIn): H4 => ({ igst: money(x?.igst || "0"), cgst: money(x?.cgst || "0"), sgst: money(x?.sgst || "0"), cess: money(x?.cess || "0") });

  // Reversals under rules 37 and 37A (4(B)(2)) and credit taken again once the supplier is paid (4(A)(5)), by the date each happened.
  const sumReversals = async (col: "reversed_on" | "reclaimed_on", priorPeriod = false): Promise<H4> => {
    const [r] = await tx.execute<H4>(sql`select coalesce(sum(igst),0) as igst, coalesce(sum(cgst),0) as cgst, coalesce(sum(sgst),0) as sgst, coalesce(sum(cess),0) as cess
      from itc_reversals where company_id = ${company.id} and ${sql.raw(col)} between ${from}::date and ${to}::date
      ${priorPeriod ? sql`and reversed_on < ${from}::date` : sql``}`);
    return h4(r);
  };
  const reversedOthers = await sumReversals("reversed_on"), reclaimed = await sumReversals("reclaimed_on");
  let importGoods = h4(manual.importGoods), isdItc = h4(manual.isd);
  const importServices = h4(manual.importServices);
  if(useStatement&&!manual.isd){
    for(const r of stmtRows){const meta=r.metadata??{},section=String(meta.section??"");if(!["isd","isda"].includes(section)||!r.itcAvailable||r.decision!=="accepted"||["pending","rejected"].includes(String(meta.imsAction??"")))continue;
      if(section==="isda"){if(meta.amendmentDelta)isdItc=add(isdItc,h4(meta.amendmentDelta as TaxHeadsIn));}
      else isdItc=Object.fromEntries((["igst","cgst","sgst","cess"] as const).map(h=>[h,money(dec(isdItc[h]).plus(dec(r[h]).times(r.kind==="note"?-1:1)))])) as H4;
    }
  }
  if(controls?.useStatementImports){
    if(!imp)throw badRequest("gstr2b_import_required");
    const docs=(imp.metadata?.importDocuments??[]) as Record<string,unknown>[];
    if(docs.some(d=>["impga","impgseza"].includes(String(d.section))))throw badRequest("import_amendment_review_required");
    if(!controls.evidenceReference)throw badRequest("statement_reference_required");
    importGoods=h4();
    for(const d of docs){if(String(d.itcavl??"Y")==="N"||["pending","rejected"].includes(String(d.imsAction??d.ims_action??"")))continue;importGoods=add(importGoods,h4({igst:String(d.iamt??0),cess:String(d.csamt??0)}));}
  }
  const itcAvailable = [importGoods, importServices, rcmInward as H4, isdItc, itcAll as H4, reclaimed].reduce(add);
  const reversalRules = h4(manual.reversalRules);
  const itcReversed = add(reversalRules, reversedOthers);
  // Net ITC cannot pay tax below zero: a head where reversals exceed credit is shown as a shortfall to settle in cash.
  const net = (k: keyof H4) => dec(itcAvailable[k]).minus(itcReversed[k]);
  const credit: H4 = { igst: money(net("igst").lt(0) ? 0 : net("igst")), cgst: money(net("cgst").lt(0) ? 0 : net("cgst")), sgst: money(net("sgst").lt(0) ? 0 : net("sgst")), cess: money(net("cess").lt(0) ? 0 : net("cess")) };
  const shortfall: H4 = { igst: money(net("igst").lt(0) ? net("igst").neg() : 0), cgst: money(net("cgst").lt(0) ? net("cgst").neg() : 0), sgst: money(net("sgst").lt(0) ? net("sgst").neg() : 0), cess: money(net("cess").lt(0) ? net("cess").neg() : 0) };
  // Table 4C stays signed. Only the usable balance goes to the payment calculator.
  const netItc: H4 = { igst: money(net("igst")), cgst: money(net("cgst")), sgst: money(net("sgst")), cess: money(net("cess")) };
  // 4D(1) is a disclosure of earlier-period reversals now in 4A(5).
  // Existing manual figures are totals, not amounts to add a second time.
  const prior = await sumReversals("reclaimed_on", true);
  const disclosed = h4(manual.ineligibleRule);
  for (const key of Object.keys(prior) as (keyof H4)[]) {
    if (dec(disclosed[key]).lt(prior[key])) disclosed[key] = prior[key];
  }
  const ineligible = { rules: disclosed, others: h4(manual.ineligibleOther) };

  // 3.2 is a subset of taxable supplies. Classify once, before aggregating,
  // so a mixed invoice, note or recipient override cannot duplicate a value.
  const recipientRows = await tx.execute<{ customerId: string | null; pos: string; registered: boolean; taxable: string; igst: string }>(sql`
    select customer_id as "customerId", pos, registered, sum(taxable)::text as taxable, sum(igst)::text as igst from (
      select s.customer_id, s.place_of_supply as pos, coalesce(s.customer_gstin,'') <> '' as registered, l.taxable, l.igst
      from sales_invoices s join sales_invoice_lines l on l.invoice_id=s.id
      where s.company_id=${company.id} and s.status='posted' and s.supply_kind='inter' and l.gst_rate > 0 and s.date between ${from}::date and ${to}::date
      union all
      select s.customer_id, c.place_of_supply, coalesce(s.customer_gstin,'') <> '', -l.taxable, -l.igst
      from credit_notes c join sales_invoices s on s.id=c.invoice_id join credit_note_lines l on l.note_id=c.id
      where c.company_id=${company.id} and c.status='posted' and c.supply_kind='inter' and l.gst_rate > 0 and c.date between ${from}::date and ${to}::date
      union all
      select null, disposal_tax->>'placeOfSupply', coalesce(disposal_tax->>'buyerGstin','') <> '',
             (disposal_tax->>'taxable')::numeric, (disposal_tax->>'igst')::numeric
      from assets where company_id=${company.id} and status='disposed' and disposal_tax->>'supplyKind'='inter'
        and (disposal_tax->>'gstRate')::numeric > 0 and disposed_on between ${from}::date and ${to}::date
    ) x group by 1,2,3`);
  const classified = (type: "composition" | "uin" | "unregistered") => {
    const groups = new Map<string, { taxable: Dec; igst: Dec }>();
    for (const r of recipientRows) {
      const override = r.customerId && controls?.customerTypes[r.customerId];
      const category = override === "composition" || override === "uin" ? override : r.registered ? "registered" : "unregistered";
      if (type !== category) continue;
      const cur = groups.get(r.pos) ?? { taxable: dec(0), igst: dec(0) };
      groups.set(r.pos, { taxable: cur.taxable.plus(r.taxable), igst: cur.igst.plus(r.igst) });
    }
    return [...groups].filter(([, v]) => !v.taxable.isZero() || !v.igst.isZero())
      .sort(([a], [b]) => a.localeCompare(b)).map(([pos, v]) => ({ pos, taxable: money(v.taxable), igst: money(v.igst) }));
  };
  const unregistered = classified("unregistered"), composition = classified("composition"), uin = classified("uin");

  // ITC per books against the imported GSTR-2B for the period: what the portal says is available, and what the books hold that it does not.
  let comparison: Record<string, unknown> = { imported: false };
  if (imp) {
    const rows = stmtRows;
    const signed = rows.filter((r) => r.itcAvailable).map((r): H4 => {
      const sg = r.kind === "invoice" || r.metadata?.noteType === "debit" ? 1 : -1;
      return { igst: money(dec(r.igst).times(sg)), cgst: money(dec(r.cgst).times(sg)), sgst: money(dec(r.sgst).times(sg)), cess: money(dec(r.cess).times(sg)) };
    });
    const matched = new Set(rows.map((r) => r.billId).filter((x): x is string => !!x));
    const books = await tx.execute<H4 & { id: string }>(sql`
      select id, igst, cgst, (sgst + utgst) as sgst, cess from purchase_bills where company_id = ${company.id} and status = 'posted' and not reverse_charge and date between ${from}::date and ${to}::date`);
    const missing = [...books].filter((b) => !matched.has(b.id));
    const zero4: H4 = { igst: "0.00", cgst: "0.00", sgst: "0.00", cess: "0.00" };
    comparison = {
      imported: true, importedAt: imp.importedAt, rows: rows.length,
      itcPer2b: signed.reduce(add, zero4), itcPerBooks: heads(itcPerBooks),
      inBooksNotIn2b: { count: missing.length, tax: missing.map((b) => h4(b)).reduce(add, zero4) },
      // Asset invoices are matched to the statement by GSTIN and invoice number (services/assets.ts). The credit on the
      // period's asset invoices the statement does not show is listed on its own, so the books figure above is
      // accounted for; one the statement shows is compared like a bill.
      assetItcNotIn2b: periodAssets.filter((a) => !matchedAssetIds.has(a.id)).map((a) => a.heads).reduce(add, zero4),
      assetsIn2b: matchedAssetIds.size,
      in2bNotInBooks: rows.filter((r) => !r.billId && !assetMatches.has(r.id)).length,
      queried: rows.filter((r) => r.decision === "queried").length, accepted: rows.filter((r) => r.decision === "accepted").length,
      notAvailableIn2b: rows.filter((r) => !r.itcAvailable).length,
    };
  }

  // Tax to pay: outward tax + tax under reverse charge. Credit: net ITC after reversals.
  const liability = add(add(heads(taxableOut), heads(zeroRated)), heads(rcmInward));
  // Reverse-charge tax must be paid in cash, so only the forward-charge liability is set off against credit.
  const setOff = gstSetOff(add(heads(taxableOut), heads(zeroRated)), credit);
  const interestCalculation=computeInterest(controls?.interestPeriods??[],controls?.portalInterestMinimum??{},manual.interest??{});
  const interest = interestCalculation.payable, lateFee = h4(manual.lateFee);
  const ecoOperator=controls?.ecoOperator??{taxable:"0.00",...h4()},ecoSupplierTaxable=money(controls?.ecoSupplierTaxable??0);
  const totalLiability=add(liability,h4(ecoOperator));
  const payment=paymentDetail(totalLiability,setOff.paidByCredit,setOff.cashPayable,heads(rcmInward),h4(ecoOperator),shortfall,interest,lateFee,controls?.cashLedgerBalance??{});
  const inward = {
    exemptInter: money(manual.exemptInwardInter || "0"), exemptIntra: money(manual.exemptInwardIntra || "0"),
    nonGstInter: money(manual.nonGstInwardInter || "0"), nonGstIntra: money(manual.nonGstInwardIntra || "0"),
  };

  // The portal's GSTR-3B JSON (tables 3.1, 3.2, 4, 5 and 5.1). Lines the books cannot know come from the manual entries.
  const [branch] = await tx.select().from(tables.branches).where(and(eq(tables.branches.companyId, company.id), eq(tables.branches.isHeadOffice, true)));
  const amt = (x: { igst: string; cgst: string; sgst: string; cess: string }) => ({ iamt: n(x.igst), camt: n(x.cgst), samt: n(x.sgst), csamt: n(x.cess) });
  const zero = { iamt: 0, camt: 0, samt: 0, csamt: 0 };
  const json = {
    gstin: branch?.gstin ?? null, ret_period: fp,
    eco_dtls:{eco_sup:{txval:n(ecoOperator.taxable),...amt(ecoOperator)},eco_reg_sup:{txval:n(ecoSupplierTaxable)}},
    sup_details: {
      osup_det: { txval: n(taxableOut.taxable), ...amt(taxableOut) },
      osup_zero: { txval: n(zeroRated.taxable), iamt: n(zeroRated.igst), csamt: n(zeroRated.cess) },
      osup_nil_exmp: { txval: n(nilRated.taxable) },
      isup_rev: { txval: n(rcmInward.taxable), ...amt(rcmInward) },
      osup_nongst: { txval: n(money(dec(nonGstBooks).plus(manual.nonGstOutward || "0"))) },
    },
    // Not yet checked against the current portal schema: 3.2, 5 and 5.1 keys follow the published GSTR-3B JSON names.
    inter_sup: { unreg_details: unregistered.map((u) => ({ pos: u.pos, txval: n(u.taxable), iamt: n(u.igst) })), comp_details:composition.map(u=>({pos:u.pos,txval:n(u.taxable),iamt:n(u.igst)})),uin_details:uin.map(u=>({pos:u.pos,txval:n(u.taxable),iamt:n(u.igst)})) },
    itc_elg: {
      itc_avl: [
        { ty: "IMPG", ...amt(importGoods) }, { ty: "IMPS", ...amt(importServices) }, { ty: "ISRC", ...amt(rcmInward) }, { ty: "ISD", ...amt(isdItc) }, { ty: "OTH", ...amt(add(itcAll, reclaimed)) },
      ],
      itc_rev: [{ ty: "RUL", ...amt(reversalRules) }, { ty: "OTH", ...amt(reversedOthers) }],
      itc_net: amt(netItc),
      itc_inelg: [{ ty: "RUL", ...amt(ineligible.rules) }, { ty: "OTH", ...amt(ineligible.others) }],
    },
    inward_sup: {
      isup_details: [
        { ty: "GST", inter: n(inward.exemptInter), intra: n(inward.exemptIntra) },
        { ty: "NONGST", inter: n(inward.nonGstInter), intra: n(inward.nonGstIntra) },
      ],
    },
    intr_ltfee: { intr_details: amt(interest), ltfee_details: { camt: n(lateFee.cgst), samt: n(lateFee.sgst) } },
  };
  return {
    period: { fp, from, to },
    json,
    "3.1": { a_taxable: taxableOut, b_zeroRated: zeroRated, c_nilExempt: nilRated, d_inwardReverseCharge: rcmInward, e_nonGst: money(dec(nonGstBooks).plus(manual.nonGstOutward || "0")) },
    "3.1.1": { operator:ecoOperator,supplier:{taxable:ecoSupplierTaxable},source:"workpaper",reference:controls?.evidenceReference??"" },
    "3.2": { unregistered,composition,uin },
    "6.1":payment,
    "4": {
      a1_importGoods: importGoods, a2_importServices: importServices, a3_reverseCharge: heads(rcmInward), a4_isd: isdItc,
      a5_allOther: heads(itcAll), a5_reclaimed: reclaimed,
      itcBasis: useStatement ? "2b" : "books", itcBasisNote: itcBasis === "2b" && !fromStatement ? "no_2b_import" : null,
      fromStatement: fromStatement ? { claim: fromStatement.claim, heldBack: fromStatement.heldBack, counts: fromStatement.counts } : null,
      available: itcAvailable, b1_reversedRules: reversalRules, b2_reversedOthers: reversedOthers, reversed: itcReversed,
      d_ineligible: ineligible, netItc, shortfall,
    },
    "5": inward,
    "5.1": { interest, lateFee,calculation:interestCalculation },
    comparison,
    liability:totalLiability,
    setOff: { ...setOff, reverseChargeCash: heads(rcmInward) },
  };
}

// ---- receivables and payables -------------------------------------------------------------------

/**
 * Outstanding by party with ageing. Payments and credit notes settle the oldest bills first (FIFO),
 * which is how most small businesses (and Tally's "on account") work without bill-by-bill matching.
 */
export async function outstanding(tx: Tx, companyId: string | undefined, kind: "receivable" | "payable", asOf: string, partyId?: string) {
  const company = await resolveCompany(tx, companyId);
  const groupKey = kind === "receivable" ? "sundry_debtors" : "sundry_creditors";
  const sign = kind === "receivable" ? 1 : -1; // receivables are debit balances, payables credit
  const parties = await tx.execute<{ id: string; name: string; opening: string; phone: string | null }>(sql`
    select a.id, a.name, a.opening_balance as opening, a.phone from accounts a
    join account_groups g on g.id = a.group_id
    left join account_groups p on p.id = g.parent_id
    where a.company_id = ${company.id} and (g.key = ${groupKey} or p.key = ${groupKey})${partyId ? sql` and a.id = ${partyId}` : sql``}`);
  if (!parties.length) return { asOf, kind, rows: [], total: money(0) };
  const ids = sql.join([...parties].map((p) => sql`${p.id}::uuid`), sql`, `);
  const entries = await tx.execute<{ account_id: string; date: string; amount: string; number: string; due_on: string | null; voucher_id: string }>(sql`
    select e.account_id, e.date, (e.debit - e.credit) as amount, v.number, v.id as voucher_id,
           coalesce(si.due_on, pb.due_on) as due_on
    from gl_entries e
    join vouchers v on v.id = e.voucher_id and v.status = 'posted'
    left join sales_invoices si on si.voucher_id = v.id
    left join purchase_bills pb on pb.voucher_id = v.id
    where e.account_id in (${ids}) and not e.is_reversal and e.date <= ${asOf}::date
    order by e.date, e.id`);
  // Receipts and payments that name the bills they pay (bill-wise), by the voucher that made them.
  const allocRows = await tx.select({ voucherId: tables.billAllocations.voucherId, billVoucherId: tables.billAllocations.billVoucherId, amount: tables.billAllocations.amount })
    .from(tables.billAllocations).where(eq(tables.billAllocations.companyId, company.id));
  const allocs = new Map<string, { billVoucherId: string; amount: string }[]>();
  for (const a of allocRows) {
    const list = allocs.get(a.voucherId);
    if (list) list.push(a);
    else allocs.set(a.voucherId, [a]);
  }
  const byParty = new Map<string, typeof entries[number][]>();
  for (const e of entries) {
    const list = byParty.get(e.account_id);
    if (list) list.push(e);
    else byParty.set(e.account_id, [e]);
  }
  const day = (iso: string) => Date.parse(`${iso}T00:00:00Z`) / 86_400_000;
  const rows = [];
  for (const p of parties) {
    // Open items: bills (in the party's normal direction) queue up; settlements eat the oldest first.
    const open: { number: string; date: string; dueOn: string; amount: Dec; voucherId: string | null }[] = [];
    let unapplied = dec(0);
    const push = (number: string, date: string, dueOn: string, amt: Dec, voucherId: string | null = null) => {
      if (amt.gt(0)) {
        if (unapplied.gt(0)) {
          const used = unapplied.lt(amt) ? unapplied : amt;
          unapplied = unapplied.minus(used);
          amt = amt.minus(used);
        }
        if (amt.gt(0)) open.push({ number, date, dueOn, amount: amt, voucherId });
      } else {
        let credit = amt.neg();
        // Bill-wise first: the bills this voucher names take their share, the rest settles oldest first.
        for (const a of (voucherId ? allocs.get(voucherId) : undefined) ?? []) {
          const bill = open.find((o) => o.voucherId === a.billVoucherId);
          if (!bill) continue;
          const used = [dec(a.amount), bill.amount, credit].reduce((m, x) => (x.lt(m) ? x : m));
          bill.amount = bill.amount.minus(used);
          credit = credit.minus(used);
          if (bill.amount.isZero()) open.splice(open.indexOf(bill), 1);
        }
        while (credit.gt(0) && open.length) {
          const first = open[0]!;
          const used = first.amount.lt(credit) ? first.amount : credit;
          first.amount = first.amount.minus(used);
          credit = credit.minus(used);
          if (first.amount.isZero()) open.shift();
        }
        unapplied = unapplied.plus(credit);
      }
    };
    push("Opening", company.booksBeginOn, company.booksBeginOn, dec(p.opening).times(sign));
    for (const e of byParty.get(p.id) ?? []) push(e.number, String(e.date), String(e.due_on ?? e.date), dec(e.amount).times(sign), e.voucher_id);
    const balance = open.reduce((s, o) => s.plus(o.amount), dec(0)).minus(unapplied);
    if (balance.isZero()) continue;
    const buckets = { notDue: dec(0), d0_30: dec(0), d31_60: dec(0), d61_90: dec(0), d91_180: dec(0), d180plus: dec(0) };
    for (const o of open) {
      const overdue = day(asOf) - day(o.dueOn);
      const b = overdue <= 0 ? "notDue" : overdue <= 30 ? "d0_30" : overdue <= 60 ? "d31_60" : overdue <= 90 ? "d61_90" : overdue <= 180 ? "d91_180" : "d180plus";
      buckets[b] = buckets[b].plus(o.amount);
    }
    rows.push({
      partyId: p.id, name: p.name, phone: p.phone, balance: money(balance), advance: money(unapplied),
      buckets: Object.fromEntries(Object.entries(buckets).map(([k, v]) => [k, money(v)])),
      openItems: open.map((o) => ({ voucherId: o.voucherId, number: o.number, date: o.date, dueOn: o.dueOn, amount: money(o.amount), daysOverdue: Math.max(0, day(asOf) - day(o.dueOn)) })),
    });
  }
  rows.sort((a, b) => Number(b.balance) - Number(a.balance));
  return { asOf, kind, rows, total: money(rows.reduce((s, r) => s.plus(r.balance), dec(0))) };
}

/**
 * Interest on overdue receivables: each open bill past its due date earns simple interest at the
 * customer's rate (or the rate asked for) for the days it is late. A statement to send or to bill from.
 */
export async function overdueInterest(tx: Tx, companyId: string | undefined, asOf: string, defaultRate?: string) {
  const company = await resolveCompany(tx, companyId);
  const rec = await outstanding(tx, company.id, "receivable", asOf);
  const rates = await tx.execute<{ id: string; rate: string | null }>(sql`select id, interest_rate as rate from accounts where company_id = ${company.id} and interest_rate is not null`);
  const rateOf = new Map([...rates].map((r) => [r.id, r.rate]));
  const rows = [];
  for (const r of rec.rows) {
    const rate = rateOf.get(r.partyId) ?? defaultRate;
    if (!rate || !dec(rate).gt(0)) continue;
    const bills = r.openItems.filter((o) => o.daysOverdue > 0).map((o) => ({
      ...o, interest: money(dec(o.amount).times(rate).div(100).times(o.daysOverdue).div(365)),
    }));
    if (!bills.length) continue;
    rows.push({ partyId: r.partyId, name: r.name, phone: r.phone, rate: dec(rate).toFixed(2), overdue: money(bills.reduce((s, b) => s.plus(b.amount), dec(0))), interest: money(bills.reduce((s, b) => s.plus(b.interest), dec(0))), bills });
  }
  rows.sort((a, b) => Number(b.interest) - Number(a.interest));
  return { asOf, rows, total: money(rows.reduce((s, r) => s.plus(r.interest), dec(0))) };
}

// ---- Rule 42 / 43 common-credit reversal working (CA review Q26) --------------------------------------------
// The exempt turnover E (nil-rated + exempt + non-GST outward supplies) and the total turnover F (taxable +
// zero-rated + E) for the period are read from the same outward-nature source the returns use, so they tie to
// GSTR-3B 3.1. The ITC components (T, T1, T2, T3, T4) are the business's classification of its own credit for the
// period; the computation is the statutory formula (@varchasv/domain rule42/rule43). The reversal is posted
// separately through the ITC-reversal voucher path.

async function periodTurnover(tx: Tx, companyId: string, fp: string) {
  const { from, to } = taxPeriod(fp);
  const rows = await outwardNature(tx, companyId, from, to);
  const sumNat = (natures: SupplyNature[]) => rows.filter((r) => natures.includes(r.nature)).reduce((t, r) => t.plus(r.taxable), dec(0));
  const exempt = sumNat(["nil_rated", "exempt", "non_gst"]);
  const total = sumNat(["taxable", "zero_rated", "nil_rated", "exempt", "non_gst"]);
  return { exempt, total };
}

/** The period before an MMYYYY period. */
const previousPeriod = (fp: string) => { const m = Number(fp.slice(0, 2)), y = Number(fp.slice(2)); return m === 1 ? `12${y - 1}` : `${String(m - 1).padStart(2, "0")}${y}`; };

/**
 * E and F for the E/F ratio. Proviso to Rule 42(1)(d) and Rule 43(1)(g) of the CGST Rules: when there is no turnover in the period, E/F is
 * taken from the last earlier tax period that had turnover. Before this fix a period with no sales gave a ratio of zero, so a month with only
 * purchases reversed nothing even when the business makes exempt supplies. Looks back up to 24 periods; `ratioPeriod` says which was used.
 */
async function ratioTurnover(tx: Tx, companyId: string, fp: string) {
  let period = fp;
  for (let i = 0; i <= 24; i++) {
    const t = await periodTurnover(tx, companyId, period);
    if (t.total.gt(0)) return { ...t, ratioPeriod: period };
    period = previousPeriod(period);
  }
  return { exempt: dec(0), total: dec(0), ratioPeriod: null };
}

export async function rule42Working(tx: Tx, fp: string, splits: { totalItc: string; nonBusinessExclusive: string; exemptExclusive: string; blocked: string; taxableExclusive: string; nonBusinessUse?: boolean | undefined }) {
  const company = await resolveCompany(tx);
  const { exempt, total, ratioPeriod } = await ratioTurnover(tx, company.id, fp);
  const result = rule42({ ...splits, exemptTurnover: exempt.toFixed(2), totalTurnover: total.toFixed(2) });
  return { period: fp, ratioPeriod, exemptTurnover: money(exempt), totalTurnover: money(total), ...result };
}

export async function rule43Working(tx: Tx, fp: string, input: { commonCapitalItc: string }) {
  const company = await resolveCompany(tx);
  const { exempt, total, ratioPeriod } = await ratioTurnover(tx, company.id, fp);
  return { period: fp, ratioPeriod, exemptTurnover: money(exempt), totalTurnover: money(total), ...rule43({ commonCapitalItc: input.commonCapitalItc, exemptTurnover: exempt.toFixed(2), totalTurnover: total.toFixed(2) }) };
}
