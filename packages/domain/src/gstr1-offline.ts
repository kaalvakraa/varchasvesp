import { dec, money } from "./money.js";
import { validateGstin } from "./gstin.js";

interface XlsxColumn { label: string; type: "text" | "date" | "money" | "count"; width?: number }
type XlsxCell = string | number | null;
interface SheetSpec { title: string; note: string; columns: XlsxColumn[]; rows: XlsxCell[][] }

// GSTN Returns Offline Tool 3.2.4, Workbook Template V2.2. Use the XLSX
// dropdown labels and column order (the separate CSV templates differ).
const labels = (values: string[]) => new Map(values.map(v => [v.split("-")[0]!, v]));
const places = labels([
  "01-Jammu & Kashmir",
  "02-Himachal Pradesh",
  "03-Punjab",
  "04-Chandigarh",
  "05-Uttarakhand",
  "06-Haryana",
  "07-Delhi",
  "08-Rajasthan",
  "09-Uttar Pradesh",
  "10-Bihar",
  "11-Sikkim",
  "12-Arunachal Pradesh",
  "13-Nagaland",
  "14-Manipur",
  "15-Mizoram",
  "16-Tripura",
  "17-Meghalaya",
  "18-Assam",
  "19-West Bengal",
  "20-Jharkhand",
  "21-Odisha",
  "22-Chhattisgarh",
  "23-Madhya Pradesh",
  "24-Gujarat",
  "25-Daman & Diu",
  "26-Dadra & Nagar Haveli & Daman & Diu",
  "27-Maharashtra",
  "29-Karnataka",
  "30-Goa",
  "31-Lakshdweep",
  "32-Kerala",
  "33-Tamil Nadu",
  "34-Puducherry",
  "35-Andaman & Nicobar Islands",
  "36-Telangana",
  "37-Andhra Pradesh",
  "38-Ladakh",
  "96-Foreign Country",
  "97-Other Territory"
]);
const units = labels([
  "BAG-BAGS",
  "BAL-BALE",
  "BDL-BUNDLES",
  "BKL-BUCKLES",
  "BOU-BILLION OF UNITS",
  "BOX-BOX",
  "BTL-BOTTLES",
  "BUN-BUNCHES",
  "CAN-CANS",
  "CBM-CUBIC METERS",
  "CCM-CUBIC CENTIMETERS",
  "CMS-CENTIMETERS",
  "CTN-CARTONS",
  "DOZ-DOZENS",
  "DRM-DRUMS",
  "GGK-GREAT GROSS",
  "GMS-GRAMMES",
  "GRS-GROSS",
  "GYD-GROSS YARDS",
  "KGS-KILOGRAMS",
  "KLR-KILOLITRE",
  "KME-KILOMETRE",
  "LTR-LITRES",
  "MLT-MILILITRE",
  "MTR-METERS",
  "MTS-METRIC TON",
  "NOS-NUMBERS",
  "PAC-PACKS",
  "PCS-PIECES",
  "PRS-PAIRS",
  "QTL-QUINTAL",
  "ROL-ROLLS",
  "SET-SETS",
  "SQF-SQUARE FEET",
  "SQM-SQUARE METERS",
  "SQY-SQUARE YARDS",
  "TBS-TABLETS",
  "TGM-TEN GROSS",
  "THD-THOUSANDS",
  "TON-TONNES",
  "TUB-TUBES",
  "UGS-US GALLONS",
  "UNT-UNITS",
  "YDS-YARDS",
  "OTH-OTHERS"
]);
interface Detail { txval: number; rt: number; iamt?: number; camt?: number; samt?: number; csamt?: number }
interface Item extends Partial<Detail> { itm_det?: Detail }
interface Doc { sbpcode?: string; sbnum?: string; sbdt?: string; inum?: string | null; idt?: string; val: number; pos?: string; rchrg?: string; inv_typ?: string; itms: Item[]; nt_num?: string | null; nt_dt?: string; ntty?: string | null; typ?: string; exp_typ?: string; oinum?: string | null; oidt?: string; ont_num?: string | null; ont_dt?: string }
export interface Gstr1Json {
  b2b?: { ctin: string; inv: Doc[] }[]; b2cl?: { pos: string; inv: Doc[] }[];
  b2cs?: { sply_ty: string; pos: string; rt: number; txval: number; csamt: number }[];
  exp?: { exp_typ: string; inv: Doc[] }[]; cdnr?: { ctin: string; nt: Doc[] }[]; cdnur?: Doc[];
  b2ba?: { ctin: string; inv: Doc[] }[]; b2cla?: { pos: string; inv: Doc[] }[]; expa?: { exp_typ: string; inv: Doc[] }[];
  cdnra?: { ctin: string; nt: Doc[] }[]; cdnura?: Doc[];
  b2csa?: { omon?: string | null; sply_ty: string; pos: string; rt: number; txval: number; csamt: number }[];
  nil?: { inv: { sply_ty: "INTRB2B" | "INTRAB2B" | "INTRB2C" | "INTRAB2C"; nil_amt: number | string; expt_amt: number | string; ngsup_amt: number | string }[] };
  hsn?: { hsn_b2b?: HsnRow[]; hsn_b2c?: HsnRow[] };
  doc_issue?: { doc_det?: { doc_num: number; docs: { from: string; to: string; totnum: number; cancel: number; net_issue: number }[] }[] };
}
interface HsnRow { hsn_sc: string; uqc: string; qty: number; rt: number; txval: number; iamt: number; camt: number; samt: number; csamt: number }

const col = (label: string, type: XlsxColumn["type"] = "text", width?: number): XlsxColumn => (width ? { label, type, width } : { label, type });
const iso = (d: string | undefined): string => (d && /^\d{2}-\d{2}-\d{4}$/.test(d) ? `${d.slice(6)}-${d.slice(3, 5)}-${d.slice(0, 2)}` : d ?? "");
export const gstPlaceLabel = (pos: string | undefined) => places.get(pos ?? "") ?? pos ?? "";
const place = gstPlaceLabel;
const INV_TYPE: Record<string, string> = { R: "Regular B2B", SEWP: "SEZ supplies with payment", SEWOP: "SEZ supplies without payment", DE: "Deemed Exp", CBW: "Intra-State supplies attracting IGST" };
const none = "";
const detail = (it: Item): Detail => it.itm_det ?? { txval: it.txval ?? 0, rt: it.rt ?? 0, iamt: it.iamt ?? 0, camt: it.camt ?? 0, samt: it.samt ?? 0, csamt: it.csamt ?? 0 };

export function gstr1OfflineSheets(j: Gstr1Json, periodLabel: string): SheetSpec[] {
  const note = `${periodLabel}. Prepared from the books; check against the GST offline utility before upload.`;
  const sheets: SheetSpec[] = [];
  const sheet = (title: string, columns: XlsxColumn[], rows: XlsxCell[][]) => sheets.push({ title, note, columns, rows });

  const b2b: XlsxCell[][] = [];
  for (const s of j.b2b ?? []) for (const inv of s.inv) for (const it of inv.itms) {
    b2b.push([s.ctin, none, inv.inum ?? "", iso(inv.idt), inv.val, place(inv.pos), inv.rchrg ?? "N", none, INV_TYPE[inv.inv_typ ?? "R"] ?? "Regular B2B", none, detail(it).rt, detail(it).txval, detail(it).csamt ?? 0]);
  }
  sheet("b2b,sez,de", [col("GSTIN/UIN of Recipient", "text", 20), col("Receiver Name", "text", 24), col("Invoice Number"), col("Invoice date", "date"), col("Invoice Value", "money"), col("Place Of Supply", "text", 22), col("Reverse Charge"),
    col("Applicable % of Tax Rate"), col("Invoice Type", "text", 26), col("E-Commerce GSTIN"), col("Rate", "money"), col("Taxable Value", "money"), col("Cess Amount", "money")], b2b);

  const b2cl: XlsxCell[][] = [];
  for (const s of j.b2cl ?? []) for (const inv of s.inv) for (const it of inv.itms) b2cl.push([inv.inum ?? "", iso(inv.idt), inv.val, place(s.pos), none, detail(it).rt, detail(it).txval, detail(it).csamt ?? 0, none]);
  sheet("b2cl", [col("Invoice Number"), col("Invoice date", "date"), col("Invoice Value", "money"), col("Place Of Supply", "text", 22), col("Applicable % of Tax Rate"), col("Rate", "money"), col("Taxable Value", "money"), col("Cess Amount", "money"), col("E-Commerce GSTIN")], b2cl);

  sheet("b2cs", [col("Type"), col("Place Of Supply", "text", 22), col("Applicable % of Tax Rate"), col("Rate", "money"), col("Taxable Value", "money"), col("Cess Amount", "money"), col("E-Commerce GSTIN")],
    (j.b2cs ?? []).map((r) => ["OE", place(r.pos), none, r.rt, r.txval, r.csamt ?? 0, none]));

  const cdnr: XlsxCell[][] = [];
  for (const s of j.cdnr ?? []) for (const nt of s.nt) for (const it of nt.itms) {
    cdnr.push([s.ctin, none, nt.nt_num ?? "", iso(nt.nt_dt), nt.ntty ?? "C", place(nt.pos), nt.rchrg ?? "N", INV_TYPE[nt.inv_typ ?? "R"] ?? "Regular B2B", nt.val, none, detail(it).rt, detail(it).txval, detail(it).csamt ?? 0]);
  }
  sheet("cdnr", [col("GSTIN/UIN of Recipient", "text", 20), col("Receiver Name", "text", 24), col("Note Number"), col("Note Date", "date"), col("Note Type"), col("Place Of Supply", "text", 22), col("Reverse Charge"), col("Note Supply Type", "text", 26),
    col("Note Value", "money"), col("Applicable % of Tax Rate"), col("Rate", "money"), col("Taxable Value", "money"), col("Cess Amount", "money")], cdnr);

  const cdnur: XlsxCell[][] = [];
  for (const nt of j.cdnur ?? []) for (const it of nt.itms) cdnur.push([nt.typ ?? "B2CL", nt.nt_num ?? "", iso(nt.nt_dt), nt.ntty ?? "C", place(nt.pos), nt.val, none, detail(it).rt, detail(it).txval, detail(it).csamt ?? 0]);
  sheet("cdnur", [col("UR Type"), col("Note Number"), col("Note Date", "date"), col("Note Type"), col("Place Of Supply", "text", 22), col("Note Value", "money"), col("Applicable % of Tax Rate"), col("Rate", "money"), col("Taxable Value", "money"), col("Cess Amount", "money")], cdnur);

  const exp: XlsxCell[][] = [];
  for (const g of j.exp ?? []) for (const inv of g.inv) for (const it of inv.itms) exp.push([g.exp_typ === "WPAY" ? "WPAY" : "WOPAY", inv.inum ?? "", iso(inv.idt), inv.val, inv.sbpcode ?? none, inv.sbnum ?? none, iso(inv.sbdt), detail(it).rt, detail(it).txval, detail(it).csamt ?? 0]);
  sheet("exp", [col("Export Type"), col("Invoice Number"), col("Invoice date", "date"), col("Invoice Value", "money"), col("Port Code"), col("Shipping Bill Number"), col("Shipping Bill Date", "date"), col("Rate", "money"), col("Taxable Value", "money"), col("Cess Amount", "money")], exp);

  const supplyDescription = {
    INTRB2B: "Inter-State supplies to registered persons",
    INTRAB2B: "Intra-State supplies to registered persons",
    INTRB2C: "Inter-State supplies to unregistered persons",
    INTRAB2C: "Intra-State supplies to unregistered persons",
  };
  sheet("exemp", [col("Description", "text", 48), col("Nil Rated Supplies", "money"), col("Exempted(other than nil rated/non GST supply)", "money", 44), col("Non-GST Supplies", "money")],
    (j.nil?.inv ?? []).map((r) => [supplyDescription[r.sply_ty], Number(r.nil_amt), Number(r.expt_amt), Number(r.ngsup_amt)]));

  const cols = (base: string) => sheets.find(s => s.title === base)!.columns;
  const originalInvoice = [col("Original Invoice Number"), col("Original Invoice date", "date")];
  const revisedInvoice = [col("Revised Invoice Number"), col("Revised Invoice date", "date")];
  const noteRefs = [col("Original Note Number"), col("Original Note Date", "date"), col("Revised Note Number"), col("Revised Note Date", "date")];
  const reg = cols("b2b,sez,de");
  const amendedB2b: XlsxCell[][] = [];
  for (const s of j.b2ba ?? []) for (const inv of s.inv) for (const it of inv.itms) amendedB2b.push([
    s.ctin, none, inv.oinum ?? "", iso(inv.oidt), inv.inum ?? "", iso(inv.idt), inv.val, place(inv.pos), inv.rchrg ?? "N", none,
    INV_TYPE[inv.inv_typ ?? "R"] ?? "Regular B2B", none, detail(it).rt, detail(it).txval, detail(it).csamt ?? 0,
  ]);
  sheet("b2ba", [...reg.slice(0, 2), ...originalInvoice, ...revisedInvoice, ...reg.slice(4)], amendedB2b);
  const amendedLarge: XlsxCell[][] = [];
  for (const s of j.b2cla ?? []) for (const inv of s.inv) for (const it of inv.itms) amendedLarge.push([
    inv.oinum ?? "", iso(inv.oidt), place(s.pos), inv.inum ?? "", iso(inv.idt), inv.val, none, detail(it).rt, detail(it).txval, detail(it).csamt ?? 0, none,
  ]);
  sheet("b2cla", [...originalInvoice, col("Original Place Of Supply"), ...revisedInvoice, cols("b2cl")[2]!, ...cols("b2cl").slice(4)], amendedLarge);
  const amendedExports: XlsxCell[][] = [];
  for (const s of j.expa ?? []) for (const inv of s.inv) for (const it of inv.itms) amendedExports.push([
    s.exp_typ, inv.oinum ?? "", iso(inv.oidt), inv.inum ?? "", iso(inv.idt), inv.val, inv.sbpcode ?? none, inv.sbnum ?? none, iso(inv.sbdt), detail(it).rt, detail(it).txval, detail(it).csamt ?? 0,
  ]);
  sheet("expa", [cols("exp")[0]!, ...originalInvoice, ...revisedInvoice, ...cols("exp").slice(3)], amendedExports);
  const amendedRegisteredNotes: XlsxCell[][] = [];
  for (const s of j.cdnra ?? []) for (const nt of s.nt) for (const it of nt.itms) amendedRegisteredNotes.push([
    s.ctin, none, nt.ont_num ?? "", iso(nt.ont_dt), nt.nt_num ?? "", iso(nt.nt_dt), nt.ntty ?? "C", place(nt.pos), nt.rchrg ?? "N",
    INV_TYPE[nt.inv_typ ?? "R"] ?? "Regular B2B", nt.val, none, detail(it).rt, detail(it).txval, detail(it).csamt ?? 0,
  ]);
  sheet("cdnra", [...reg.slice(0, 2), ...noteRefs, ...cols("cdnr").slice(4)], amendedRegisteredNotes);
  const amendedUnregisteredNotes: XlsxCell[][] = [];
  for (const nt of j.cdnura ?? []) for (const it of nt.itms) amendedUnregisteredNotes.push([
    nt.typ ?? "B2CL", nt.ont_num ?? "", iso(nt.ont_dt), nt.nt_num ?? "", iso(nt.nt_dt), nt.ntty ?? "C", place(nt.pos), nt.val, none, detail(it).rt, detail(it).txval, detail(it).csamt ?? 0,
  ]);
  sheet("cdnura", [cols("cdnur")[0]!, ...noteRefs, ...cols("cdnur").slice(3)], amendedUnregisteredNotes);
  sheet("b2csa", [col("Financial Year"), col("Original Month"), cols("b2cs")[1]!, cols("b2cs")[0]!, ...cols("b2cs").slice(2)], (j.b2csa ?? []).map(r => {
    const m = Number(r.omon?.slice(0, 2));
    const year = Number(r.omon?.slice(2)) - (m < 4 ? 1 : 0);
    const month = "JANUARY FEBRUARY MARCH APRIL MAY JUNE JULY AUGUST SEPTEMBER OCTOBER NOVEMBER DECEMBER".split(" ")[m - 1];
    return [month ? year + "-" + String(year + 1).slice(-2) : "", month ?? "", place(r.pos), "OE", none, r.rt, r.txval, r.csamt ?? 0, none];
  }));

  const hsn = (rows: HsnRow[] | undefined) => (rows ?? []).map((h): XlsxCell[] => [h.hsn_sc, none, units.get(h.uqc) ?? h.uqc, h.qty, Number(money(dec(h.txval).plus(h.iamt).plus(h.camt).plus(h.samt).plus(h.csamt))), h.rt, h.txval, h.iamt, h.camt, h.samt, h.csamt]);
  const hsnCols = [col("HSN"), col("Description", "text", 24), col("UQC"), col("Total Quantity", "money"), col("Total Value", "money"), col("Rate", "money"), col("Taxable Value", "money"), col("Integrated Tax Amount", "money"), col("Central Tax Amount", "money"), col("State/UT Tax Amount", "money"), col("Cess Amount", "money")];
  sheet("hsn(b2b)", hsnCols, hsn(j.hsn?.hsn_b2b));
  sheet("hsn(b2c)", hsnCols, hsn(j.hsn?.hsn_b2c));

  const NATURE: Record<number, string> = { 1: "Invoices for outward supply", 5: "Credit Note" };
  const docs: XlsxCell[][] = [];
  for (const d of j.doc_issue?.doc_det ?? []) for (const r of d.docs) docs.push([NATURE[d.doc_num] ?? `Document type ${d.doc_num}`, r.from, r.to, r.totnum, r.cancel]);
  sheet("docs", [col("Nature of Document", "text", 28), col("Sr. No. From"), col("Sr. No. To"), col("Total Number", "count"), col("Cancelled", "count")], docs);
  return sheets;
}

/** Local checks cover the supported tables. GSTN verifies live registrations and HSN masters. */
export function gstExportIssues(doc: Gstr1Json & { gstin?: string | null; fp?: string; ret_period?: string }, period: string) {
  const issues = new Set<string>();
  if (!validateGstin(doc.gstin ?? "").valid) issues.add("Check the head office GSTIN and checksum.");
  if ((doc.fp ?? doc.ret_period) !== period) issues.add("Return period does not match the selection.");
  if (new TextEncoder().encode(JSON.stringify(doc)).length > 5_000_000) issues.add("Over 5 MB. Split the return in GSTN’s offline tool.");
  if (!doc.fp) return [...issues];
  const data = [...(doc.hsn?.hsn_b2b ?? []), ...(doc.hsn?.hsn_b2c ?? [])];
  if (data.some(h => !/^(?:\d{4}|\d{6}|\d{8})$/.test(h.hsn_sc))) issues.add("Check HSN/SAC codes in Table 12.");
  if (data.some(h => !units.has(h.uqc) && h.uqc !== "NA")) issues.add("Map item units to GSTN UQCs.");
  const groups = [...(doc.b2b ?? []), ...(doc.cdnr ?? []), ...(doc.b2ba ?? []), ...(doc.cdnra ?? [])];
  if (groups.some(g => !validateGstin(g.ctin).valid)) issues.add("Verify recipient GSTINs or UINs in the utility.");
  const supplies = !!(doc.b2b?.length || doc.b2cl?.length || doc.b2cs?.length || doc.exp?.length || doc.cdnr?.length || doc.cdnur?.length);
  if (supplies && !data.length) issues.add("HSN/SAC summary missing.");
  if (supplies && !doc.doc_issue?.doc_det?.length) issues.add("Document series missing in Table 13.");
  for (const g of doc.exp ?? []) for (const inv of g.inv) {
    if ((inv.sbnum || inv.sbdt || inv.sbpcode) && !(inv.sbnum && inv.sbdt && inv.sbpcode)) issues.add("Complete partial shipping bill details.");
  }
  return [...issues];
}
