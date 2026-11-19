import { dec, money } from "./money.js";
import { daysBetween } from "./depreciation.js";

/**
 * The bank exception queue: statement lines the books do not explain yet. Pure helpers for ageing a line,
 * suggesting where it should be posted from how similar lines were posted before, and laying out the
 * reconciliation statement and the queue for a spreadsheet.
 */
export const BANK_REASON_CODES = ["timing", "missing_document", "unknown_party", "bank_charge", "duplicate", "disputed", "wrong_amount", "other"] as const;
export type BankReasonCode = (typeof BANK_REASON_CODES)[number];

export const AGE_BUCKETS = ["0-7", "8-30", "31-90", "90+"] as const;
export type AgeBucket = (typeof AGE_BUCKETS)[number];

export const lineAgeDays = (lineDate: string, today: string) => Math.max(0, daysBetween(lineDate, today));

/** How long a line has been open, as a band. A line dated in the future counts as new. */
export function ageBucket(days: number): AgeBucket {
  if (days <= 7) return "0-7";
  if (days <= 30) return "8-30";
  if (days <= 90) return "31-90";
  return "90+";
}

/** The words of a bank narration that say what it is: lower case, without numbers, references and one-letter noise. */
export function narrationTokens(description: string): string[] {
  const words = description.toLowerCase().replace(/[^a-z\s]/g, " ").split(/\s+/).filter((w) => w.length > 1);
  return [...new Set(words)];
}

const jaccard = (a: string[], b: string[]) => {
  if (!a.length || !b.length) return 0;
  const set = new Set(a);
  const shared = b.filter((w) => set.has(w)).length;
  return shared / (a.length + b.length - shared);
};

export interface PostedLine { description: string; direction: "in" | "out"; accountId: string }
export interface HistoryProposal { accountId: string; similar: number; score: number }

/**
 * Where similar lines went before. A line is "similar" when it moves money the same way and shares most of its
 * words (0.6 or more by overlap). A suggestion is made only when at least two earlier lines agree and no
 * similar line went anywhere else, so a guess is never made from one example or from mixed history.
 */
export function proposeFromHistory(line: { description: string; direction: "in" | "out" }, history: readonly PostedLine[], threshold = 0.6): HistoryProposal | null {
  const tokens = narrationTokens(line.description);
  if (tokens.length < 2) return null;
  const similar = history
    .filter((h) => h.direction === line.direction)
    .map((h) => ({ accountId: h.accountId, score: jaccard(tokens, narrationTokens(h.description)) }))
    .filter((h) => h.score >= threshold);
  if (similar.length < 2) return null;
  const accounts = new Set(similar.map((s) => s.accountId));
  if (accounts.size !== 1) return null;
  const best = Math.max(...similar.map((s) => s.score));
  return { accountId: similar[0]!.accountId, similar: similar.length, score: Math.round(best * 100) / 100 };
}

export interface BrsForCsv {
  asOf: string; account: string; balancePerBooks: string; balancePerBank: string;
  notPresented: { total: string; rows: { date: string; number: string; party: string | null; amount: string }[] };
  notCredited: { total: string; rows: { date: string; number: string; party: string | null; amount: string }[] };
  bankDebits: { total: string; rows: { date: string; description: string; amount: string }[] };
  bankCredits: { total: string; rows: { date: string; description: string; amount: string }[] };
  statement: { date: string; balance: string | null; difference: string } | null;
  /** Lines set aside as ignored, with the reason and who did it. */
  excluded?: { date: string; description: string; amount: string; side: "debit" | "credit"; reason: string | null; by: string | null }[];
}

type Cell = string | number | null;

/** The bank reconciliation statement as rows for a spreadsheet, section by section, ending with the difference. */
export function brsCsvRows(r: BrsForCsv): Cell[][] {
  const rows: Cell[][] = [
    ["Bank reconciliation statement", r.account], ["As on", r.asOf], [],
    ["Section", "Date", "Reference", "Particulars", "Amount"],
    ["Balance as per books", "", "", "", money(r.balancePerBooks)],
  ];
  const section = (title: string, total: string, lines: Cell[][]) => {
    for (const l of lines) rows.push([title, ...l]);
    rows.push([`${title}: total`, "", "", "", money(total)]);
  };
  section("Add: cheques issued, not yet presented", r.notPresented.total, r.notPresented.rows.map((x) => [x.date, x.number, x.party ?? "", money(x.amount)]));
  section("Less: deposits not yet credited", r.notCredited.total, r.notCredited.rows.map((x) => [x.date, x.number, x.party ?? "", money(x.amount)]));
  section("Less: bank debits not in the books", r.bankDebits.total, r.bankDebits.rows.map((x) => [x.date, "", x.description, money(x.amount)]));
  section("Add: bank credits not in the books", r.bankCredits.total, r.bankCredits.rows.map((x) => [x.date, "", x.description, money(x.amount)]));
  rows.push(["Balance as per bank (worked out)", "", "", "", money(r.balancePerBank)]);
  // Lines set aside as ignored are already inside the bank debits and credits above (setting a line aside does not put it in the books); they are listed
  // again here with the reason and who did it, so a reader can see what was excluded from the work and why.
  for (const x of r.excluded ?? []) rows.push(["Excluded by reviewer (still a difference)", x.date, x.reason ?? "", `${x.description} (${x.side}, by ${x.by ?? "unknown"})`, money(x.amount)]);
  if (r.statement) {
    rows.push(["Closing balance on the statement", r.statement.date, "", "", r.statement.balance === null ? "" : money(r.statement.balance)]);
    rows.push(["Difference", "", "", "", money(r.statement.difference)]);
  }
  return rows;
}

export interface QueueLineForCsv {
  account: string; date: string; description: string; reference: string | null; debit: string; credit: string; ageDays: number;
  reasonCode: string | null; owner: string | null; dueOn: string | null; note: string | null; proposal: string | null;
}

export function exceptionCsvRows(lines: readonly QueueLineForCsv[]): Cell[][] {
  return [
    ["Bank account", "Date", "Narration", "Reference", "Paid out", "Paid in", "Days open", "Band", "Reason", "Owner", "Due", "Note", "Proposed ledger"],
    ...lines.map((l) => [l.account, l.date, l.description, l.reference ?? "", money(l.debit), money(l.credit), l.ageDays, ageBucket(l.ageDays), l.reasonCode ?? "", l.owner ?? "", l.dueOn ?? "", l.note ?? "", l.proposal ?? ""]),
  ];
}

/** Totals of the queue by age band: how many lines and how much money (in and out added without sign). */
export function queueTotals(lines: readonly { ageDays: number; debit: string; credit: string; ownerId: string | null }[]) {
  const bands = AGE_BUCKETS.map((b) => ({ bucket: b, count: 0, amount: dec(0) }));
  for (const l of lines) {
    const band = bands.find((b) => b.bucket === ageBucket(l.ageDays))!;
    band.count++;
    band.amount = band.amount.plus(dec(l.debit)).plus(dec(l.credit));
  }
  return {
    count: lines.length, unassigned: lines.filter((l) => !l.ownerId).length,
    bands: bands.map((b) => ({ bucket: b.bucket, count: b.count, amount: money(b.amount) })),
  };
}
