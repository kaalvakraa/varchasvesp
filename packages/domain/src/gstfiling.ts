import { dec, money, type Dec } from "./money.js";
import { taxPeriod } from "./gstr.js";

/**
 * Filing dates and the rules that follow from them. Sources and the points still to be confirmed with an accountant are
 * in docs/gst-practice-garment-distributor.md (sections 3 and 5).
 */

export type ReturnKind = "GSTR1" | "GSTR3B" | "GSTR9" | "GSTR9C";

const iso = (y: number, m: number, d: number) => `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;

/**
 * States and union territories whose quarterly (QRMP) GSTR-3B is due on the 22nd of the month after the quarter, by GSTIN state code.
 * Source: the proviso to Rule 61(5) as inserted by Notification 76/2020-Central Tax (15 Oct 2020), group I: Chhattisgarh (22), Madhya Pradesh (23),
 * Gujarat (24), Daman and Diu (25), Dadra and Nagar Haveli (26), Maharashtra (27), Andhra Pradesh (28 before the 2014 division, 37 after),
 * Karnataka (29), Goa (30), Lakshadweep (31), Kerala (32), Tamil Nadu (33), Puducherry (34), Andaman and Nicobar Islands (35) and Telangana (36).
 * Every other state and territory (group II, Assam (18) among them) files on the 24th.
 */
const QRMP_3B_ON_22ND = new Set(["22", "23", "24", "25", "26", "27", "28", "29", "30", "31", "32", "33", "34", "35", "36", "37"]);

/** How the business files: monthly, or quarterly under the QRMP scheme from a given state (the GSTIN's first two digits). */
export interface Filer { qrmp: boolean; stateCode: string }

/** The day of the month after the quarter on which a QRMP filer's GSTR-3B falls due: the 22nd or the 24th, by state. */
export function qrmpThreeBDay(stateCode: string): 22 | 24 {
  return QRMP_3B_ON_22ND.has(stateCode) ? 22 : 24;
}

/**
 * The standard due date of a return. Monthly: GSTR-1 on the 11th (s.37(1) read with Rule 59(1), Notification 83/2020-CT) and GSTR-3B on the
 * 20th of the next month (Rule 61(5)). Under the quarterly scheme (QRMP, Rule 61A), both are filed once for the quarter that holds the month:
 * GSTR-1 on the 13th of the month after the quarter (Notification 83/2020-CT) and GSTR-3B on the 22nd or the 24th by state (see above).
 * The annual return and its reconciliation statement are due on 31 December after the financial year (period given as "FY2025-26").
 * A notified extension is not known here.
 */
export function returnDueDate(kind: ReturnKind, period: string, filer?: Filer): string {
  if (kind === "GSTR9" || kind === "GSTR9C") {
    const m = /^FY(\d{4})-(\d{2})$/.exec(period);
    if (!m) throw new Error("annual period must look like FY2025-26");
    return iso(Number(m[1]) + 1, 12, 31);
  }
  const { from } = taxPeriod(period);
  const y = Number(from.slice(0, 4));
  let mo = Number(from.slice(5, 7));
  if (filer?.qrmp) mo = Math.ceil(mo / 3) * 3; // the quarter's last month: Jun, Sep, Dec or Mar
  const ny = mo === 12 ? y + 1 : y, nm = mo === 12 ? 1 : mo + 1;
  if (filer?.qrmp) return iso(ny, nm, kind === "GSTR1" ? 13 : qrmpThreeBDay(filer.stateCode));
  return iso(ny, nm, kind === "GSTR1" ? 11 : 20);
}

/** The last day a return can still be filed: three years after its due date (in force from July 2025, first periods barred from 1 August 2025). */
export function returnTimeBarDate(kind: ReturnKind, period: string, filer?: Filer): string {
  const due = returnDueDate(kind, period, filer);
  return iso(Number(due.slice(0, 4)) + 3, Number(due.slice(5, 7)), Number(due.slice(8, 10)));
}

/** True when the period can no longer be filed on `today`. */
export function isReturnTimeBarred(kind: ReturnKind, period: string, today: string, filer?: Filer): boolean {
  return today > returnTimeBarDate(kind, period, filer);
}

// ---- input credit from the GSTR-2B statement ---------------------------------------------------

export interface ItcHeads { igst: string; cgst: string; sgst: string; cess: string }
const ZERO: ItcHeads = { igst: "0.00", cgst: "0.00", sgst: "0.00", cess: "0.00" };
const KEYS = ["igst", "cgst", "sgst", "cess"] as const;
const plus = (a: ItcHeads, b: ItcHeads, sign: 1 | -1 = 1): ItcHeads => Object.fromEntries(KEYS.map((k) => [k, money(dec(a[k]).plus(dec(b[k]).times(sign)))])) as unknown as ItcHeads;
const lower = (a: ItcHeads, b: ItcHeads): ItcHeads => Object.fromEntries(KEYS.map((k) => [k, money(lowerOf(dec(a[k]), dec(b[k])))])) as unknown as ItcHeads;
function lowerOf(a: Dec, b: Dec): Dec { return a.lte(b) ? a : b; }

export interface StatementRow extends ItcHeads { kind: "invoice" | "note"; itcAvailable: boolean; decision: string | null; billId: string | null; section?: string | undefined; imsAction?: string | undefined; noteType?: string | undefined; amendmentDelta?: ItcHeads | undefined; reviewRequired?: boolean | undefined }

export interface ItcFrom2b {
  /** What may be taken in GSTR-3B Table 4(A)(5) on the strength of the statement. */
  claim: ItcHeads;
  /** Credit that exists in the books or on the statement but is not claimed this month, and why. */
  heldBack: { queried: ItcHeads; notAvailable: ItcHeads; inStatementNotInBooks: ItcHeads; inBooksNotInStatement: ItcHeads };
  counts: { claimed: number; queried: number; notAvailable: number; inStatementNotInBooks: number; inBooksNotInStatement: number };
}

/**
 * Credit driven by the statement. Rule 36(4): credit is taken only as far as GSTR-2B shows it. A matched invoice earns the
 * lower of the books and the statement, head by head. Rows the buyer queried, rows the statement marks as not available and
 * statement rows with no bill in the books are held back. Books bills missing from the statement wait for the supplier.
 * Credit notes reduce the claim. Debit notes are positive invoice rows.
 */
export function itcFrom2b(rows: StatementRow[], books: Map<string, ItcHeads>): ItcFrom2b {
  let claim = ZERO, queried = ZERO, notAvailable = ZERO, notInBooks = ZERO, notInStatement = ZERO;
  const counts = { claimed: 0, queried: 0, notAvailable: 0, inStatementNotInBooks: 0, inBooksNotInStatement: 0 };
  const seen = new Set<string>();
  const consumed = new Map<string, ItcHeads>();
  for (const r of rows) {
    const sign = r.kind === "invoice" ? 1 : -1;
    const stmt: ItcHeads = { igst: r.igst, cgst: r.cgst, sgst: r.sgst, cess: r.cess };
    if (r.billId) seen.add(r.billId);
    if (!r.itcAvailable) { notAvailable = plus(notAvailable, stmt, sign); counts.notAvailable++; continue; }
    const amendment = ["b2ba", "cdnra"].includes(r.section ?? "");
    if (r.decision === "queried" || r.imsAction === "pending" || r.imsAction === "rejected" || (r.reviewRequired && r.decision !== "accepted") || ["isd", "isda"].includes(r.section ?? "") || (amendment && (!r.amendmentDelta || r.decision !== "accepted"))) { queried = plus(queried, stmt, sign); counts.queried++; continue; }
    if (amendment && r.amendmentDelta) {
      const bill = r.billId ? books.get(r.billId) : undefined;
      const used = r.billId ? consumed.get(r.billId) ?? ZERO : ZERO;
      const allowed = Object.fromEntries(KEYS.map((k) => {
        const delta = dec(r.amendmentDelta![k]);
        return [k, money(delta.lt(0) ? delta : lowerOf(delta, dec(bill?.[k] ?? 0).minus(used[k]).clamp(0, Infinity)))];
      })) as unknown as ItcHeads;
      if (r.billId) consumed.set(r.billId, plus(used, Object.fromEntries(KEYS.map((k) => [k, money(dec(allowed[k]).clamp(0, Infinity))])) as unknown as ItcHeads));
      claim = plus(claim, allowed); counts.claimed++; continue;
    }
    if (r.kind === "note") { claim = plus(claim, stmt, -1); counts.claimed++; continue; }
    const bill = r.billId ? books.get(r.billId) : undefined;
    if (!bill) { notInBooks = plus(notInBooks, stmt); counts.inStatementNotInBooks++; continue; }
    const used = consumed.get(r.billId!) ?? ZERO;
    const remaining = Object.fromEntries(KEYS.map((k) => [k, money(dec(bill[k]).minus(used[k]).clamp(0, Infinity))])) as unknown as ItcHeads;
    const allowed = lower(stmt, remaining);
    consumed.set(r.billId!, plus(used, allowed));
    claim = plus(claim, allowed); counts.claimed++;
  }
  for (const [id, tax] of books) if (!seen.has(id)) { notInStatement = plus(notInStatement, tax); counts.inBooksNotInStatement++; }
  return { claim, heldBack: { queried, notAvailable, inStatementNotInBooks: notInBooks, inBooksNotInStatement: notInStatement }, counts };
}
