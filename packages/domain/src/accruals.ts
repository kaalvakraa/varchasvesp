import { dec, money } from "./money.js";

/**
 * Accruals and prepayments. An accrual books an expense at a month end before the bill arrives and reverses it on the first of the
 * next month, so the real bill lands in its own month without double counting. A prepayment (insurance, rent, a licence) is paid up
 * front and spread equally over the months it covers. Both are worked out once, as dated postings, so what will be posted is visible
 * before anything is posted.
 */
export type AccrualKind = "accrual" | "prepaid";
export type PostingRole = "accrue" | "reverse" | "amortise";
export interface PlannedPosting { seq: number; role: PostingRole; postOn: string; amount: string }

const isoOf = (y: number, m: number, d: number) => new Date(Date.UTC(y, m, d)).toISOString().slice(0, 10);
const parts = (iso: string) => ({ y: Number(iso.slice(0, 4)), m: Number(iso.slice(5, 7)) - 1 });

/** The last day of the month a date falls in. */
export const monthEnd = (iso: string) => { const { y, m } = parts(iso); return isoOf(y, m + 1, 0); };
/** The first day of the month after the one a date falls in. */
export const firstOfNextMonth = (iso: string) => { const { y, m } = parts(iso); return isoOf(y, m + 1, 1); };

/** Splits an amount into equal parts to the paisa; the leftover paise go one each to the first parts, so the parts always add up exactly. */
export function splitEvenly(total: string, parts: number): string[] {
  if (!Number.isInteger(parts) || parts < 1) throw new Error("parts_invalid");
  const paise = dec(total).times(100).toDecimalPlaces(0).toNumber();
  const base = Math.floor(paise / parts);
  const extra = paise - base * parts;
  return Array.from({ length: parts }, (_, i) => money(dec(base + (i < extra ? 1 : 0)).div(100)));
}

/** An accrual: accrue on the date given (normally a month end), reverse on the first of the next month. */
export function accrualPostings(input: { total: string; accrualDate: string; reverses: boolean }): PlannedPosting[] {
  const out: PlannedPosting[] = [{ seq: 1, role: "accrue", postOn: input.accrualDate, amount: money(input.total) }];
  if (input.reverses) out.push({ seq: 2, role: "reverse", postOn: firstOfNextMonth(input.accrualDate), amount: money(input.total) });
  return out;
}

/** A prepayment: one equal charge at the end of each month, starting with the month of the start date. */
export function prepaidPostings(input: { total: string; startDate: string; months: number }): PlannedPosting[] {
  const shares = splitEvenly(input.total, input.months);
  const { y, m } = parts(input.startDate);
  return shares.map((amount, i) => ({ seq: i + 1, role: "amortise" as const, postOn: isoOf(y, m + i + 1, 0), amount }));
}

export function plannedPostings(kind: AccrualKind, input: { total: string; startDate: string; months: number; reverses: boolean }): PlannedPosting[] {
  return kind === "accrual" ? accrualPostings({ total: input.total, accrualDate: input.startDate, reverses: input.reverses }) : prepaidPostings(input);
}

/** The two legs of a posting. The balance ledger is the accrued liability for an accrual, or the prepaid asset for a prepayment. */
export function postingLegs(role: PostingRole, expenseAccountId: string, balanceAccountId: string, amount: string) {
  return role === "reverse"
    ? [{ accountId: balanceAccountId, debit: amount }, { accountId: expenseAccountId, credit: amount }]
    : [{ accountId: expenseAccountId, debit: amount }, { accountId: balanceAccountId, credit: amount }];
}

export const sumPostings = (ps: readonly { amount: string }[]) => ps.reduce((s, p) => s.plus(p.amount), dec(0));
