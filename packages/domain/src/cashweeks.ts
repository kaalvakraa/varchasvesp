import { dec, money, type Dec } from "./money.js";
import { addMonthsIso, emiSchedule } from "./loans.js";
import { payrollOutflows, type PayrollBase } from "./cashcosts.js";

/**
 * A thirteen week cash view. It starts from the cash and bank balance, adds what the books say is still to come in (open customer bills by due date) and
 * go out (open supplier bills by due date, the GST due on the next 20th, loan instalments and planned capital spending), and carries the business's
 * recent weekly pace forward for sales, purchases and running costs. A what-if changes the assumptions (customers paying later, suppliers paid later,
 * sales growth, GST paid later, a new loan, a new purchase of equipment) and the weeks are worked out again, so two views can be set side by side.
 * Everything is exact decimal arithmetic on dates and amounts; nothing here guesses beyond the stated assumptions, and it is a plan, not a forecast.
 */
export const WEEKS = 13;
export interface DatedAmount { date: string; amount: string }

export interface CashBase {
  /** The first day of week 1 (today). */
  start: string;
  openingCash: string;
  /** Open customer items and open supplier items with their due dates (positive amounts); a date before `start` means overdue. */
  receivables: DatedAmount[];
  payables: DatedAmount[];
  /** The last thirteen weeks' pace: credit sales billed to customers (net of credit notes, with GST), sales paid over the counter, purchases billed (net of returns). */
  weeklyCreditSales: string;
  weeklyCashSales: string;
  weeklyPurchases: string;
  /** Running costs paid in cash each week, without depreciation, interest the loan plans carry, or payroll when payroll is dated below. */
  weeklyCosts: string;
  /** Payroll runs, so salaries and the statutory dues fall on their own dates instead of being spread over the weeks. */
  payroll?: PayrollBase | undefined;
  receivableDays: number;
  payableDays: number;
  /** GST payments known from the books, by date. */
  gstDue: DatedAmount[];
  /** Instalments of active loans and planned capital spending not paid for by a loan, by date. */
  loanInstalments: DatedAmount[];
  plannedCapex: DatedAmount[];
}

export interface CashAssumptions {
  /** Days customers pay later (positive) or earlier (negative) than the bill is due. */
  collectionDelayDays: number;
  /** Days suppliers are paid later (positive) or earlier than the bill is due. */
  paymentDelayDays: number;
  /** Growth in the weekly pace of sales and purchases, in percent. */
  salesGrowthPct: number;
  /** Days the GST payments move. */
  gstShiftDays: number;
  /** Whether loan instalments and planned capital spending from the loan and capex plans are included. */
  includeCommitments: boolean;
  /** The week (1 to 13) in which bills already overdue at the start are expected to be paid, by customers and by us. */
  overdueReceiptWeek: number;
  overduePaymentWeek: number;
  /** The day of the month salaries are paid (1 to 28), when it should differ from the day the last paid run used. */
  salaryPayDay?: number | undefined;
  newLoan?: { amount: string; annualRatePercent: string; months: number; startDate: string } | undefined;
  newCapex?: { amount: string; date: string } | undefined;
}

export const DEFAULT_ASSUMPTIONS: CashAssumptions = {
  collectionDelayDays: 0, paymentDelayDays: 0, salesGrowthPct: 0, gstShiftDays: 0, includeCommitments: true, overdueReceiptWeek: 3, overduePaymentWeek: 2,
};

export interface CashWeek {
  n: number; from: string; to: string;
  receiptsExisting: string; receiptsNew: string; paymentsExisting: string; paymentsNew: string; costs: string; payroll: string; gst: string; loans: string; capex: string; loanProceeds: string;
  moneyIn: string; moneyOut: string; net: string; closing: string;
}

const DAY = 86_400_000;
const dayNo = (iso: string) => Math.round(Date.parse(`${iso}T00:00:00Z`) / DAY);
const addDays = (iso: string, n: number) => new Date((dayNo(iso) + n) * DAY).toISOString().slice(0, 10);

export function runCashWeeks(base: CashBase, input: Partial<CashAssumptions> = {}) {
  const a: CashAssumptions = { ...DEFAULT_ASSUMPTIONS, ...input };
  const week = (date: string) => Math.floor((dayNo(date) - dayNo(base.start)) / 7) + 1; // 1-based; zero or less is before the start
  const clampWeek = (w: number) => Math.min(WEEKS + 1, Math.max(1, Math.round(w)));
  const z = () => Array.from({ length: WEEKS }, () => dec(0));
  const recvOld = z(), recvNew = z(), payOld = z(), payNew = z(), costs = z(), payroll = z(), gst = z(), loans = z(), capex = z(), proceeds = z();
  const put = (arr: Dec[], w: number, amount: string | Dec) => { if (w >= 1 && w <= WEEKS) arr[w - 1] = arr[w - 1]!.plus(amount); };
  // Money that is still owed or still to come cannot vanish because an assumption moves its date before the forecast starts (paying seven days early a bill due
  // tomorrow): it is placed in week 1, and the amount placed that way is reported.
  const early = { receipts: dec(0), payments: dec(0), gst: dec(0) };
  const putOpen = (arr: Dec[], w: number, amount: string | Dec, kind: keyof typeof early) => {
    if (w < 1) { early[kind] = early[kind].plus(amount); put(arr, 1, amount); } else put(arr, w, amount);
  };

  // What is already owed, by when it is due. Overdue items fall in the week the assumption names; the delay then moves everything by whole days.
  for (const r of base.receivables) {
    const due = week(r.date) < 1 ? addDays(base.start, (clampWeek(a.overdueReceiptWeek) - 1) * 7) : r.date;
    putOpen(recvOld, week(addDays(due, a.collectionDelayDays)), r.amount, "receipts");
  }
  for (const p of base.payables) {
    const due = week(p.date) < 1 ? addDays(base.start, (clampWeek(a.overduePaymentWeek) - 1) * 7) : p.date;
    putOpen(payOld, week(addDays(due, a.paymentDelayDays)), p.amount, "payments");
  }

  // The pace carried forward. Credit sales are collected after the days customers take, counter sales at once; purchases are paid after the days suppliers allow.
  const growth = dec(1).plus(dec(a.salesGrowthPct).div(100));
  const credit = dec(base.weeklyCreditSales).times(growth), cash = dec(base.weeklyCashSales).times(growth), buy = dec(base.weeklyPurchases).times(growth);
  const recvLag = Math.max(0, Math.ceil((base.receivableDays + a.collectionDelayDays) / 7));
  const payLag = Math.max(0, Math.ceil((base.payableDays + a.paymentDelayDays) / 7));
  for (let w = 1; w <= WEEKS; w++) {
    put(recvNew, w, cash);
    put(recvNew, w + recvLag, credit);
    put(payNew, w + payLag, buy);
    put(costs, w, base.weeklyCosts);
  }
  if (base.payroll) {
    const out = payrollOutflows(base.start, addDays(base.start, WEEKS * 7 - 1), base.payroll, a.salaryPayDay ?? base.payroll.payDay);
    for (const s of [...out.salary, ...out.dues]) put(payroll, week(s.date), s.amount);
  }
  for (const g of base.gstDue) putOpen(gst, week(addDays(g.date, a.gstShiftDays)), g.amount, "gst");
  if (a.includeCommitments) {
    for (const l of base.loanInstalments) put(loans, week(l.date), l.amount);
    for (const c of base.plannedCapex) put(capex, week(c.date), c.amount);
  }
  if (a.newLoan && dec(a.newLoan.amount).gt(0)) {
    put(proceeds, week(a.newLoan.startDate), a.newLoan.amount);
    for (const row of emiSchedule({ principal: a.newLoan.amount, annualRatePercent: a.newLoan.annualRatePercent, months: a.newLoan.months, firstEmiOn: addMonthsIso(a.newLoan.startDate, 1) })) put(loans, week(row.date), row.emi);
  }
  if (a.newCapex && dec(a.newCapex.amount).gt(0)) put(capex, week(a.newCapex.date), a.newCapex.amount);

  let closing = dec(base.openingCash);
  const weeks: CashWeek[] = [];
  for (let i = 0; i < WEEKS; i++) {
    const inflow = recvOld[i]!.plus(recvNew[i]!).plus(proceeds[i]!);
    const outflow = payOld[i]!.plus(payNew[i]!).plus(costs[i]!).plus(payroll[i]!).plus(gst[i]!).plus(loans[i]!).plus(capex[i]!);
    closing = closing.plus(inflow).minus(outflow);
    weeks.push({
      n: i + 1, from: addDays(base.start, i * 7), to: addDays(base.start, i * 7 + 6),
      receiptsExisting: money(recvOld[i]!), receiptsNew: money(recvNew[i]!), paymentsExisting: money(payOld[i]!), paymentsNew: money(payNew[i]!), costs: money(costs[i]!), payroll: money(payroll[i]!), gst: money(gst[i]!),
      loans: money(loans[i]!), capex: money(capex[i]!), loanProceeds: money(proceeds[i]!), moneyIn: money(inflow), moneyOut: money(outflow), net: money(inflow.minus(outflow)), closing: money(closing),
    });
  }
  const lowest = weeks.reduce((m, w) => (dec(w.closing).lt(m.closing) ? w : m), weeks[0]!);
  const sum = (k: "moneyIn" | "moneyOut") => money(weeks.reduce((s, w) => s.plus(w[k]), dec(0)));
  return {
    weeks,
    /** Amounts an assumption moved to before the start, placed in week 1 instead of being dropped. */
    movedToWeekOne: { receipts: money(early.receipts), payments: money(early.payments), gst: money(early.gst) },
    summary: { opening: money(base.openingCash), closing: weeks[WEEKS - 1]!.closing, lowestClosing: lowest.closing, lowestWeek: lowest.n, weeksBelowZero: weeks.filter((w) => dec(w.closing).isNegative()).map((w) => w.n), totalIn: sum("moneyIn"), totalOut: sum("moneyOut") },
  };
}

export type CashResult = ReturnType<typeof runCashWeeks>;

/** The base case and each named what-if side by side, with what each does to the lowest cash and to cash at the end of the thirteen weeks. */
export function compareCash(base: CashBase, scenarios: readonly { name: string; assumptions: Partial<CashAssumptions> }[]) {
  const baseline = runCashWeeks(base, {});
  return {
    baseline,
    scenarios: scenarios.map((s) => {
      const r = runCashWeeks(base, s.assumptions);
      return { name: s.name, ...r, versusBase: { lowestClosing: money(dec(r.summary.lowestClosing).minus(baseline.summary.lowestClosing)), closing: money(dec(r.summary.closing).minus(baseline.summary.closing)) } };
    }),
  };
}

/** The dates of the next `count` GST payments, on the 20th of each month, counting from the first 20th on or after `today`. */
export function nextGstDates(today: string, count: number): string[] {
  const y = Number(today.slice(0, 4)), m = Number(today.slice(5, 7)) - 1, d = Number(today.slice(8, 10));
  const first = d <= 20 ? `${y}-${String(m + 1).padStart(2, "0")}-20` : addMonthsIso(`${y}-${String(m + 1).padStart(2, "0")}-20`, 1);
  return Array.from({ length: count }, (_, i) => addMonthsIso(first, i));
}
