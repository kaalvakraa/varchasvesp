import { dec, money } from "./money.js";
import { refKey } from "./recon.js";

/**
 * A supplier's statement set against our ledger. The reconciliation workbench pairs the records; this file reads the statement a supplier sends
 * (a header row, debit and credit columns, a running balance), sorts what is left over into the three kinds of difference a buyer works through,
 * and drafts the entry each one calls for. Drafts are only suggestions: nothing here posts anything.
 *
 * Amounts follow the workbench: positive adds to what we owe the supplier. On the supplier's own statement a debit is a bill they raised (we owe
 * more) and a credit is a payment or credit note they gave us (we owe less), so amount = debit - credit.
 */

export interface SupplierStatementRow { rowNo: number; date: string; ref: string; amount: string; description: string }
export interface StatementParse {
  rows: SupplierStatementRow[];
  /** From the balance column when there is one: the balance before the first row and after the last. */
  opening: string | null;
  closing: string | null;
  errors: { rowNo: number; code: "bad_date" | "bad_amount" | "no_amount" | "both_sides" }[];
  warnings: { rowNo: number; code: "balance_chain_break" | "skipped_total" }[];
  /** True when a header row was found; false means the plain "date, reference, amount, description" layout was read. */
  hadHeader: boolean;
}

const HEADERS = {
  date: ["date", "txn date", "doc date", "document date", "invoice date", "bill date", "posting date", "voucher date", "transaction date"],
  ref: ["ref", "reference", "ref no", "reference no", "document no", "document number", "doc no", "doc number", "invoice no", "invoice number", "bill no", "bill number", "voucher no", "voucher number", "number", "inv no"],
  debit: ["debit", "dr", "debit amount", "invoice amount", "bill amount", "billed", "charges"],
  credit: ["credit", "cr", "credit amount", "payment", "payments", "paid", "receipts", "received"],
  amount: ["amount", "net amount", "value"],
  balance: ["balance", "running balance", "closing balance", "bal", "outstanding"],
  description: ["description", "narration", "particulars", "remarks", "details", "type", "transaction details"],
} as const;
type Column = keyof typeof HEADERS;

const norm = (s: string) => s.trim().toLowerCase().replace(/[._]/g, " ").replace(/\s+/g, " ");

/** Splits delimited text (quoted fields, doubled quotes, CRLF). A tab anywhere in the first lines means tab separated, otherwise commas. `keepBlank` keeps empty lines so row numbers match the file. */
export function splitStatement(text: string, keepBlank = false): string[][] {
  const src = text.replace(/^﻿/, "");
  const delim = /\t/.test(src.split(/\r?\n/).slice(0, 5).join("\n")) ? "\t" : ",";
  const rows: string[][] = [];
  let row: string[] = [], field = "", quoted = false;
  for (let i = 0; i < src.length; i++) {
    const ch = src[i]!;
    if (quoted) {
      if (ch === '"' && src[i + 1] === '"') { field += '"'; i++; } else if (ch === '"') quoted = false; else field += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === delim) { row.push(field); field = ""; }
    else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && src[i + 1] === "\n") i++;
      row.push(field); field = "";
      if (keepBlank || row.some((c) => c.trim())) rows.push(row);
      row = [];
    } else field += ch;
  }
  row.push(field);
  if (row.some((c) => c.trim())) rows.push(row);
  return rows;
}

const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
const pad = (n: number) => String(n).padStart(2, "0");
const validDay = (y: number, m: number, d: number) => m >= 1 && m <= 12 && d >= 1 && d <= new Date(Date.UTC(y, m, 0)).getUTCDate();

/** Reads 2026-11-05, 05/11/2026, 5-11-26, 05.11.2026 and 05-Nov-2026 (day first, as statements in India are). Null when it is not a real date. */
export function parseStatementDate(raw: string): string | null {
  const s = raw.trim();
  let m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(s);
  if (m) return validDay(+m[1]!, +m[2]!, +m[3]!) ? `${m[1]}-${pad(+m[2]!)}-${pad(+m[3]!)}` : null;
  m = /^(\d{1,2})[/.-](\d{1,2})[/.-](\d{2}|\d{4})$/.exec(s);
  if (m) {
    const y = m[3]!.length === 2 ? 2000 + +m[3]! : +m[3]!;
    return validDay(y, +m[2]!, +m[1]!) ? `${y}-${pad(+m[2]!)}-${pad(+m[1]!)}` : null;
  }
  m = /^(\d{1,2})[ /-]([A-Za-z]{3})[A-Za-z]*[ /,-]+(\d{2}|\d{4})$/.exec(s);
  if (m) {
    const mi = MONTHS.indexOf(m[2]!.toLowerCase()) + 1;
    const y = m[3]!.length === 2 ? 2000 + +m[3]! : +m[3]!;
    return mi && validDay(y, mi, +m[1]!) ? `${y}-${pad(mi)}-${pad(+m[1]!)}` : null;
  }
  return null;
}

/**
 * An amount as written on a statement: commas and rupee signs dropped, (1,200.00) or -1200 negative, a trailing Dr positive and Cr negative
 * (the supplier's view). Returns null when it is not a number; an empty cell is also null, so callers tell the two apart themselves.
 */
export function parseStatementAmount(raw: string): string | null {
  let s = raw.trim().replace(/[₹,\s]/g, "").replace(/^rs\.?/i, "");
  if (!s) return null;
  let sign = 1;
  const suffix = /(dr|cr)\.?$/i.exec(s);
  if (suffix) { sign = suffix[1]!.toLowerCase() === "cr" ? -1 : 1; s = s.slice(0, -suffix[0].length); }
  if (/^\(.*\)$/.test(s)) { sign *= -1; s = s.slice(1, -1); }
  if (s.startsWith("-")) { sign *= -1; s = s.slice(1); }
  if (!/^\d+(\.\d+)?$/.test(s)) return null;
  return money(dec(s).times(sign));
}

const TOTAL_ROW = /^(total|totals|grand total|closing balance|balance c\/?f|balance carried forward)\b/i;
const OPENING_ROW = /^(opening balance|balance b\/?f|balance brought forward|opening bal)\b/i;

/**
 * Reads a pasted or uploaded supplier statement. A header row (any of the usual names) maps the columns; without one the plain layout
 * "date, reference, amount, description" is read, which is what the workbench has always accepted. `perspective: "ours"` is for a statement
 * written from our side (debit = payments we made), which flips every sign.
 */
export function parseSupplierStatement(text: string, opts: { perspective?: "supplier" | "ours" } = {}): StatementParse {
  const flip = opts.perspective === "ours" ? -1 : 1;
  const out: StatementParse = { rows: [], opening: null, closing: null, errors: [], warnings: [], hadHeader: false };
  const table = splitStatement(text);
  if (!table.length) return out;

  // Find the header: the first row where at least two cells are known column names, one of them a date.
  const idx: Partial<Record<Column, number>> = {};
  let first = 0;
  for (let r = 0; r < Math.min(table.length, 8); r++) {
    const found: Partial<Record<Column, number>> = {};
    table[r]!.forEach((cell, c) => {
      const n = norm(cell);
      for (const col of Object.keys(HEADERS) as Column[]) if (found[col] === undefined && (HEADERS[col] as readonly string[]).includes(n)) found[col] = c;
    });
    if (found.date !== undefined && Object.keys(found).length >= 2) { Object.assign(idx, found); first = r + 1; out.hadHeader = true; break; }
  }
  if (!out.hadHeader) Object.assign(idx, { date: 0, ref: 1, amount: 2, description: 3 } satisfies Partial<Record<Column, number>>);

  let prevBalance: string | null = null;
  for (let r = first; r < table.length; r++) {
    const cells = table[r]!;
    const rowNo = r + 1;
    const get = (c: Column) => (idx[c] === undefined ? "" : (cells[idx[c]!] ?? "").trim());
    const ref = get("ref"), description = get("description");
    const lead = (ref || description || get("date")).trim();
    const balRaw = get("balance");
    const balance = balRaw ? parseStatementAmount(balRaw) : null;
    if (OPENING_ROW.test(lead) || OPENING_ROW.test(description)) {
      if (balance !== null) { out.opening = money(dec(balance).times(flip)); prevBalance = balance; }
      else { const a = parseStatementAmount(get("amount") || get("debit") || get("credit")); if (a !== null) { out.opening = money(dec(a).times(flip)); prevBalance = a; } }
      continue;
    }
    if (TOTAL_ROW.test(lead) || TOTAL_ROW.test(description)) {
      if (balance !== null) out.closing = money(dec(balance).times(flip));
      out.warnings.push({ rowNo, code: "skipped_total" });
      continue;
    }
    const dateRaw = get("date");
    if (!dateRaw && !get("amount") && !get("debit") && !get("credit")) continue;
    const date = parseStatementDate(dateRaw);
    if (!date) { out.errors.push({ rowNo, code: "bad_date" }); continue; }
    let amount: string | null;
    if (idx.debit !== undefined || idx.credit !== undefined) {
      if (!get("debit") && !get("credit")) { out.errors.push({ rowNo, code: "no_amount" }); continue; }
      const d = get("debit") ? parseStatementAmount(get("debit")) : "0.00";
      const c = get("credit") ? parseStatementAmount(get("credit")) : "0.00";
      if (d === null || c === null) { out.errors.push({ rowNo, code: "bad_amount" }); continue; }
      if (dec(d).gt(0) && dec(c).gt(0)) { out.errors.push({ rowNo, code: "both_sides" }); continue; }
      amount = money(dec(d).minus(c));
    } else {
      const raw = get("amount");
      if (!raw) { out.errors.push({ rowNo, code: "no_amount" }); continue; }
      amount = parseStatementAmount(raw);
      if (amount === null) { out.errors.push({ rowNo, code: "bad_amount" }); continue; }
    }
    if (balance !== null) {
      // Each balance should be the one before plus this row; a break usually means a missing or changed line.
      if (prevBalance !== null && !dec(prevBalance).plus(amount).minus(balance).abs().lte("0.01")) out.warnings.push({ rowNo, code: "balance_chain_break" });
      if (prevBalance === null && out.opening === null) out.opening = money(dec(balance).minus(amount).times(flip));
      prevBalance = balance;
      out.closing = money(dec(balance).times(flip));
    }
    out.rows.push({ rowNo, date, ref: ref.slice(0, 60), amount: money(dec(amount).times(flip)), description: description.slice(0, 160) });
  }
  return out;
}

// ---- What is left over -------------------------------------------------------------------------------------------------

export interface DiffItem { id: string; side: "ours" | "theirs"; ref: string; date: string; amount: string; description?: string | null | undefined }
export interface AmountDifference { oursId: string; theirsId: string; ref: string; oursAmount: string; theirsAmount: string; difference: string }
export interface Differences {
  /** On their statement, not in our books. */
  missingInOurBooks: DiffItem[];
  /** In our books, not on their statement. */
  missingInTheirStatement: DiffItem[];
  /** The same document on both sides, for different amounts. */
  amountDifferences: AmountDifference[];
}

/**
 * Sorts the unmatched records of a run. A reference present on both sides with different amounts is an amount difference (one line, not two
 * unrelated exceptions); whatever is left on their side is missing from our books, and on our side missing from their statement.
 */
export function classifyDifferences(unmatched: readonly DiffItem[]): Differences {
  const theirs = unmatched.filter((i) => i.side === "theirs");
  const ours = unmatched.filter((i) => i.side === "ours");
  const usedOurs = new Set<string>();
  const usedTheirs = new Set<string>();
  const amountDifferences: AmountDifference[] = [];
  for (const t of theirs) {
    const key = refKey(t.ref);
    if (!key) continue;
    const o = ours.find((x) => !usedOurs.has(x.id) && refKey(x.ref) === key);
    if (!o) continue;
    usedOurs.add(o.id); usedTheirs.add(t.id);
    amountDifferences.push({ oursId: o.id, theirsId: t.id, ref: t.ref || o.ref, oursAmount: money(o.amount), theirsAmount: money(t.amount), difference: money(dec(o.amount).minus(t.amount)) });
  }
  return {
    missingInOurBooks: theirs.filter((t) => !usedTheirs.has(t.id)),
    missingInTheirStatement: ours.filter((o) => !usedOurs.has(o.id)),
    amountDifferences,
  };
}

// ---- Drafts ------------------------------------------------------------------------------------------------------------

export const PROPOSAL_KINDS = ["enter_bill", "enter_payment", "enter_credit_note", "ask_supplier_bill", "ask_supplier_payment", "fix_amount"] as const;
export type ProposalKind = (typeof PROPOSAL_KINDS)[number];
export interface Proposal { itemId: string; kind: ProposalKind; voucherType: "purchase" | "payment" | "purchase_return" | null; date: string; amount: string; reference: string; narration: string }

const PAYMENT_WORDS = /\b(pay(ment)?|neft|rtgs|imps|upi|cheque|chq|receipt|received|remit|utr|adv(ance)?)\b/i;

/**
 * The entry each difference calls for. A bill on their statement we never booked is a purchase to enter; a credit on their statement is a
 * payment to record when its words say so, otherwise a credit note. What we booked that they do not show is a question for them, not an entry.
 * An amount difference names which side is higher; which one is right is for the person to decide, so the draft is an instruction to check.
 * `dates` gives the date an amount difference carries (the date of their record), since the difference itself has none.
 */
export function proposeCorrections(d: Differences, supplierName: string, dateOf: (itemId: string) => string = () => ""): Proposal[] {
  const out: Proposal[] = [];
  for (const t of d.missingInOurBooks) {
    const amt = dec(t.amount);
    const ref = t.ref || "(no number)";
    if (amt.gt(0)) out.push({ itemId: t.id, kind: "enter_bill", voucherType: "purchase", date: t.date, amount: money(amt), reference: t.ref, narration: `Enter purchase bill ${ref} from ${supplierName} dated ${t.date} for ${money(amt)}; it is on their statement and not in our books.` });
    else if (PAYMENT_WORDS.test(`${t.description ?? ""} ${t.ref}`)) out.push({ itemId: t.id, kind: "enter_payment", voucherType: "payment", date: t.date, amount: money(amt.abs()), reference: t.ref, narration: `Record payment ${ref} to ${supplierName} dated ${t.date} for ${money(amt.abs())}; their statement shows it received and our books do not.` });
    else out.push({ itemId: t.id, kind: "enter_credit_note", voucherType: "purchase_return", date: t.date, amount: money(amt.abs()), reference: t.ref, narration: `Enter credit note ${ref} from ${supplierName} dated ${t.date} for ${money(amt.abs())}; their statement shows it and our books do not.` });
  }
  for (const o of d.missingInTheirStatement) {
    const amt = dec(o.amount);
    const ref = o.ref || "(no number)";
    if (amt.gt(0)) out.push({ itemId: o.id, kind: "ask_supplier_bill", voucherType: null, date: o.date, amount: money(amt), reference: o.ref, narration: `Ask ${supplierName} to confirm they have our booking ${ref} of ${o.date} for ${money(amt)}; it is not on their statement.` });
    else out.push({ itemId: o.id, kind: "ask_supplier_payment", voucherType: null, date: o.date, amount: money(amt.abs()), reference: o.ref, narration: `Send ${supplierName} proof of ${ref} of ${o.date} for ${money(amt.abs())}; it is not on their statement.` });
  }
  for (const a of d.amountDifferences) {
    const diff = dec(a.difference);
    out.push({
      itemId: a.theirsId, kind: "fix_amount", voucherType: null, date: dateOf(a.theirsId), amount: money(diff.abs()), reference: a.ref,
      narration: `${a.ref}: our books say ${a.oursAmount}, ${supplierName} says ${a.theirsAmount} (we are ${diff.gt(0) ? "higher" : "lower"} by ${money(diff.abs())}). Check the document and correct whichever side is wrong.`,
    });
  }
  return out;
}

/** Whole days since a date, never negative. */
export const openDays = (date: string, today: string) => Math.max(0, Math.round((Date.parse(`${today}T00:00:00Z`) - Date.parse(`${date}T00:00:00Z`)) / 86_400_000));
