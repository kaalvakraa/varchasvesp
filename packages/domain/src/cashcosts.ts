import { dec, money } from "./money.js";
import { addMonthsIso } from "./loans.js";
import type { DatedAmount } from "./cashweeks.js";

/**
 * What the thirteen week cash view takes as running costs, and when payroll is paid. The profit and loss is an accounting view: it carries
 * depreciation (no cash leaves), interest (already inside the loan instalments of the loan plans) and salaries (paid on pay day, with the
 * statutory dues a fortnight later). Spread evenly over the weeks those would all be wrong, so they are taken out of the weekly running cost and
 * the money that really moves is dated instead. Nothing here guesses beyond the books: payroll uses the runs that exist.
 */
export type CostKind = "payroll" | "non_cash" | "interest" | "other";

const PAYROLL_KEYS = new Set(["salaries", "employer_contributions", "stipend"]);
// Gratuity and leave encashment are accrued in the books and paid out when someone leaves, so they are not a regular weekly outflow.
const NON_CASH_KEYS = new Set(["depreciation", "loss_on_sale_of_assets", "stock_writedown", "gratuity_leave", "gratuity_expense", "leave_encashment_expense"]);
const INTEREST_NAME = /\binterest\b|\bfinance (charge|cost)s?\b/i;

/** Which kind of running cost an expense account is, from its fixed key where the chart gives one and otherwise from its name. */
export function costKind(accountKey: string | null | undefined, name: string): CostKind {
  if (accountKey && PAYROLL_KEYS.has(accountKey)) return "payroll";
  if (accountKey && NON_CASH_KEYS.has(accountKey)) return "non_cash";
  if (INTEREST_NAME.test(name)) return "interest";
  return "other";
}

export interface CostRow { accountKey: string | null | undefined; name: string; /** Expense for the period, positive. */ amount: string }

export interface RunningCosts {
  /** What the profit and loss shows as running cost, net of other income. */
  booked: string;
  /** What is left as a weekly cash cost over the period. */
  kept: string;
  /** Taken out, by reason. A reason is zero when it was not applied. */
  excluded: { payroll: string; nonCash: string; interest: string };
}

/**
 * Splits a year's operating expenses into what stays a weekly cost and what is dated or left out. Payroll is only taken out when payroll runs are
 * modelled (otherwise salaries paid by plain vouchers would vanish); interest only when active loan plans carry the instalments.
 */
export function splitRunningCosts(rows: readonly CostRow[], otherIncome: string, opts: { payrollModelled: boolean; loansPlanned: boolean }): RunningCosts {
  let other = dec(0), payroll = dec(0), nonCash = dec(0), interest = dec(0);
  for (const r of rows) {
    const a = dec(r.amount);
    const kind = costKind(r.accountKey, r.name);
    if (kind === "payroll") payroll = payroll.plus(a);
    else if (kind === "non_cash") nonCash = nonCash.plus(a);
    else if (kind === "interest") interest = interest.plus(a);
    else other = other.plus(a);
  }
  const booked = other.plus(payroll).plus(nonCash).plus(interest).minus(otherIncome);
  const takeOutPayroll = opts.payrollModelled, takeOutInterest = opts.loansPlanned;
  let kept = other.plus(takeOutPayroll ? 0 : payroll).plus(takeOutInterest ? 0 : interest).minus(otherIncome);
  if (kept.isNegative()) kept = dec(0);
  return {
    booked: money(booked.isNegative() ? 0 : booked), kept: money(kept),
    excluded: { payroll: money(takeOutPayroll ? payroll : 0), nonCash: money(nonCash), interest: money(takeOutInterest ? interest : 0) },
  };
}

// ---- Payroll dates --------------------------------------------------------------------------------------------------------

export interface PayrollMonth {
  /** The month worked, YYYY-MM. */
  period: string;
  status: "draft" | "finalized" | "paid";
  /** Paid to employees. */
  net: string;
  /** Employee PF, ESI, professional tax and welfare fund held back plus the employer's share, remitted together. */
  statutory: string;
  /** Tax deducted from salaries, remitted on its own date. */
  tds: string;
}
export interface PayrollBase {
  /** The day of the month salaries are paid, for the month before. */
  payDay: number;
  /** Where the day came from: the last paid run's payment date, or the default when no run has been paid. */
  observed: boolean;
  months: PayrollMonth[];
}

export const DEFAULT_PAY_DAY = 7;
/** PF and ESI are due by the 15th of the next month, tax deducted at source by the 7th. */
export const STATUTORY_DAY = 15;
export const TDS_DAY = 7;

const pad = (n: number) => String(n).padStart(2, "0");
const nextMonth = (ym: string) => addMonthsIso(`${ym}-01`, 1).slice(0, 7);
const prevMonth = (ym: string) => addMonthsIso(`${ym}-01`, -1).slice(0, 7);

/** The day of the month of the most recent date, held between 1 and 28 so it exists in every month. Null with no dates. */
export function observedPayDay(dates: readonly string[]): number | null {
  const last = [...dates].filter(Boolean).sort().at(-1);
  if (!last) return null;
  return Math.min(28, Math.max(1, Number(last.slice(8, 10))));
}

/**
 * The payroll money going out between `start` and `end`. Salary for a month is paid on pay day of the month after; the statutory dues for that
 * month follow on the 15th and tax deducted on the 7th. A month with a run uses that run's figures, a later month the latest run's. A salary run that is
 * finalised but unpaid and already past its date is expected at once (on `start`); a month with no run whose date has gone is not projected, since it was
 * either paid some other way or has not been run yet.
 */
export function payrollOutflows(start: string, end: string, payroll: PayrollBase, payDay: number = payroll.payDay): { salary: DatedAmount[]; dues: DatedAmount[] } {
  const salary: DatedAmount[] = [];
  const dues: DatedAmount[] = [];
  const typical = [...payroll.months].sort((a, b) => a.period.localeCompare(b.period)).at(-1);
  if (!typical) return { salary, dues };
  const day = Math.min(28, Math.max(1, Math.round(payDay)));
  for (let m = start.slice(0, 7); `${m}-01` <= end; m = nextMonth(m)) {
    const run = payroll.months.find((x) => x.period === prevMonth(m));
    const figures = run ?? typical;
    const pay = `${m}-${pad(day)}`;
    if (run?.status !== "paid" && dec(figures.net).gt(0)) {
      if (pay >= start && pay <= end) salary.push({ date: pay, amount: money(figures.net) });
      else if (pay < start && run) salary.push({ date: start, amount: money(figures.net) });
    }
    const statutoryDate = `${m}-${pad(STATUTORY_DAY)}`, tdsDate = `${m}-${pad(TDS_DAY)}`;
    if (dec(figures.statutory).gt(0) && statutoryDate >= start && statutoryDate <= end) dues.push({ date: statutoryDate, amount: money(figures.statutory) });
    if (dec(figures.tds).gt(0) && tdsDate >= start && tdsDate <= end) dues.push({ date: tdsDate, amount: money(figures.tds) });
  }
  return { salary, dues };
}
