import { describe, expect, it } from "vitest";
import { emi } from "../src/loans.js";
import { WEEKS, compareCash, nextGstDates, runCashWeeks, type CashBase } from "../src/cashweeks.js";

// Week 1 runs Mon 2026-11-02 to Sun 2026-11-08, week 2 to the 15th, and so on.
const base: CashBase = {
  start: "2026-11-02", openingCash: "100000.00",
  receivables: [{ date: "2026-10-20", amount: "10000.00" }, { date: "2026-11-10", amount: "50000.00" }, { date: "2027-01-28", amount: "7000.00" }],
  payables: [{ date: "2026-11-03", amount: "30000.00" }, { date: "2026-10-25", amount: "4000.00" }],
  weeklyCreditSales: "0.00", weeklyCashSales: "0.00", weeklyPurchases: "0.00", weeklyCosts: "0.00",
  receivableDays: 30, payableDays: 30,
  gstDue: [], loanInstalments: [], plannedCapex: [],
};
const w = (r: ReturnType<typeof runCashWeeks>, n: number) => r.weeks[n - 1]!;

describe("existing bills by due date", () => {
  it("puts open items in the week they fall due and overdue ones in the week the assumption names", () => {
    const r = runCashWeeks(base);
    expect(w(r, 2).receiptsExisting).toBe("50000.00");          // due 10 November
    expect(w(r, 3).receiptsExisting).toBe("10000.00");          // overdue: collected in week 3 by default
    expect(w(r, 1).paymentsExisting).toBe("30000.00");          // due 3 November
    expect(w(r, 2).paymentsExisting).toBe("4000.00");           // overdue: paid in week 2 by default
    expect(r.summary.opening).toBe("100000.00");
    expect(w(r, 13).closing).toBe("133000.00");                 // 100000 - 30000 - 4000 + 50000 + 10000 + 7000 (due 28 January, week 13)
    const moved = runCashWeeks(base, { overdueReceiptWeek: 5, overduePaymentWeek: 1 });
    expect(w(moved, 5).receiptsExisting).toBe("10000.00");
    expect(w(moved, 1).paymentsExisting).toBe("34000.00");
  });

  it("moves receipts and payments by the delay, and drops what then falls beyond thirteen weeks", () => {
    const slow = runCashWeeks(base, { collectionDelayDays: 7 });
    expect(w(slow, 2).receiptsExisting).toBe("0.00");
    expect(w(slow, 3).receiptsExisting).toBe("50000.00");       // due 10 November, a week later
    expect(w(slow, 4).receiptsExisting).toBe("10000.00");       // the overdue one, expected in week 3, a week later
    expect(w(slow, 13).receiptsExisting).toBe("0.00");          // 28 January plus a week is week 14, beyond the view
    expect(runCashWeeks(base, { collectionDelayDays: 7 }).summary.closing).toBe("126000.00");
  });
});

describe("pace carried forward", () => {
  const pace: CashBase = { ...base, receivables: [], payables: [], weeklyCreditSales: "1000.00", weeklyCashSales: "200.00", weeklyPurchases: "600.00", weeklyCosts: "100.00", receivableDays: 14, payableDays: 7 };

  it("collects credit sales after the days customers take, counter sales at once, and pays purchases after the days suppliers allow", () => {
    const r = runCashWeeks(pace);
    expect(w(r, 1)).toMatchObject({ receiptsNew: "200.00", paymentsNew: "0.00", costs: "100.00" });
    expect(w(r, 3).receiptsNew).toBe("1200.00");                // credit sales of week 1 arrive two weeks later
    expect(w(r, 2).paymentsNew).toBe("600.00");                 // purchases of week 1 are paid a week later
    expect(r.summary.totalIn).toBe(money(200 * 13 + 1000 * 11));
  });

  it("scales sales and purchases by growth and stretches the lags with the delays", () => {
    const grown = runCashWeeks(pace, { salesGrowthPct: 10 });
    expect(w(grown, 1).receiptsNew).toBe("220.00");
    expect(w(grown, 3).receiptsNew).toBe("1320.00");
    expect(w(grown, 2).paymentsNew).toBe("660.00");
    const later = runCashWeeks(pace, { collectionDelayDays: 14, paymentDelayDays: 7 });
    expect(w(later, 3).receiptsNew).toBe("200.00");             // credit now arrives four weeks later
    expect(w(later, 5).receiptsNew).toBe("1200.00");
    expect(w(later, 2).paymentsNew).toBe("0.00");
    expect(w(later, 3).paymentsNew).toBe("600.00");
  });
});

describe("GST, loans and capital spending", () => {
  const fixed: CashBase = { ...base, receivables: [], payables: [], gstDue: [{ date: "2026-11-20", amount: "8000.00" }, { date: "2026-12-20", amount: "8000.00" }], loanInstalments: [{ date: "2026-11-05", amount: "2500.00" }, { date: "2026-12-05", amount: "2500.00" }], plannedCapex: [{ date: "2026-11-25", amount: "40000.00" }] };

  it("puts GST on its dates, shifts it, and includes commitments only when asked", () => {
    const r = runCashWeeks(fixed);
    expect(w(r, 3).gst).toBe("8000.00");                        // 20 November is in week 3
    expect(w(r, 7).gst).toBe("8000.00");                        // 20 December
    expect(w(r, 1).loans).toBe("2500.00");
    expect(w(r, 5).loans).toBe("2500.00");                      // 5 December
    expect(w(r, 4).capex).toBe("40000.00");
    expect(w(runCashWeeks(fixed, { gstShiftDays: 7 }), 4).gst).toBe("8000.00");
    const without = runCashWeeks(fixed, { includeCommitments: false });
    expect(without.weeks.every((x) => x.loans === "0.00" && x.capex === "0.00")).toBe(true);
    expect(w(without, 3).gst).toBe("8000.00");
  });

  it("brings a new loan in on its start date and repays it monthly from the month after", () => {
    const r = runCashWeeks({ ...fixed, loanInstalments: [], plannedCapex: [], gstDue: [] }, { newLoan: { amount: "120000.00", annualRatePercent: "12", months: 12, startDate: "2026-11-09" }, newCapex: { amount: "100000.00", date: "2026-11-10" } });
    expect(w(r, 2).loanProceeds).toBe("120000.00");
    expect(w(r, 2).capex).toBe("100000.00");
    const instalment = emi("120000.00", "12", 12);
    expect(w(r, 6).loans).toBe(instalment);                     // 9 December falls in week 6
    expect(r.weeks.filter((x) => x.loans !== "0.00").map((x) => x.n)).toEqual([6, 10, 14].filter((n) => n <= WEEKS)); // 9 Dec, 9 Jan
    expect(r.summary.closing).toBe(money(100000 + 120000 - 100000 - Number(instalment) * 2));
  });
});

describe("summary and comparison", () => {
  it("finds the lowest cash and the weeks below zero, and closing cash is the opening plus every week", () => {
    const tight: CashBase = { ...base, openingCash: "1000.00", receivables: [{ date: "2026-12-01", amount: "5000.00" }], payables: [{ date: "2026-11-10", amount: "3000.00" }] };
    const r = runCashWeeks(tight);
    expect(r.summary.lowestClosing).toBe("-2000.00");
    expect(r.summary.lowestWeek).toBe(2);
    expect(r.summary.weeksBelowZero).toEqual([2, 3, 4]);
    expect(r.summary.closing).toBe("3000.00");
    const total = r.weeks.reduce((s, x) => s + Number(x.net), 0);
    expect(Number(r.summary.opening) + total).toBe(Number(r.summary.closing));
  });

  it("sets scenarios against the base case with what each changes", () => {
    const tight: CashBase = { ...base, openingCash: "1000.00", receivables: [{ date: "2026-11-30", amount: "5000.00" }], payables: [{ date: "2026-11-10", amount: "3000.00" }] };
    const cmp = compareCash(tight, [{ name: "Customers pay a month late", assumptions: { collectionDelayDays: 28 } }, { name: "Pay suppliers a month later", assumptions: { paymentDelayDays: 28 } }]);
    expect(cmp.baseline.summary.lowestClosing).toBe("-2000.00");
    expect(cmp.scenarios[0]!.versusBase.lowestClosing).toBe("0.00");   // the receipt moves out but the low point is still week 2
    expect(Number(cmp.scenarios[1]!.summary.lowestClosing)).toBeGreaterThan(Number(cmp.baseline.summary.lowestClosing));
    expect(cmp.scenarios[1]!.versusBase.closing).toBe("0.00");         // the same bill is still paid inside the thirteen weeks
  });
});

describe("GST dates", () => {
  it("counts from the first 20th on or after today", () => {
    expect(nextGstDates("2026-11-18", 3)).toEqual(["2026-11-20", "2026-12-20", "2027-01-20"]);
    expect(nextGstDates("2026-11-20", 1)).toEqual(["2026-11-20"]);
    expect(nextGstDates("2026-11-21", 2)).toEqual(["2026-12-20", "2027-01-20"]);
    expect(nextGstDates("2026-12-31", 1)).toEqual(["2027-01-20"]);
  });
});

function money(n: number) { return n.toFixed(2); }

describe("assumptions that move a date before the start", () => {
  const start = "2026-11-19";
  const b: CashBase = { ...base, start, openingCash: "100000.00", receivables: [], payables: [{ date: "2026-11-20", amount: "30000.00" }], gstDue: [] };

  it("keeps a bill that is still owed when paying earlier moves its date before the start", () => {
    const normal = runCashWeeks(b);
    expect(normal.summary.closing).toBe("70000.00");
    const early = runCashWeeks(b, { paymentDelayDays: -7 });
    expect(early.summary.closing).toBe("70000.00");                       // cash is conserved: the 30000 is still paid
    expect(early.weeks[0]!.paymentsExisting).toBe("30000.00");
    expect(early.movedToWeekOne.payments).toBe("30000.00");
  });
  it("does the same for money still to be collected and for GST", () => {
    const r = runCashWeeks({ ...b, payables: [], receivables: [{ date: "2026-11-22", amount: "8000.00" }], gstDue: [{ date: "2026-11-20", amount: "5000.00" }] }, { collectionDelayDays: -10, gstShiftDays: -10 });
    expect(r.summary.closing).toBe("103000.00");
    expect(r.movedToWeekOne).toEqual({ receipts: "8000.00", payments: "0.00", gst: "5000.00" });
  });
  it("still drops what moves beyond the thirteen weeks, and moves nothing when no date is early", () => {
    const late = runCashWeeks(b, { paymentDelayDays: 120 });
    expect(late.summary.closing).toBe("100000.00");
    expect(runCashWeeks(b, { paymentDelayDays: 3 }).movedToWeekOne).toEqual({ receipts: "0.00", payments: "0.00", gst: "0.00" });
  });
  it("places an overdue item in the week the assumption names even when a negative delay would push it earlier", () => {
    const r = runCashWeeks({ ...b, payables: [{ date: "2026-11-01", amount: "4000.00" }] }, { overduePaymentWeek: 1, paymentDelayDays: -30 });
    expect(r.summary.closing).toBe("96000.00");
  });
});
