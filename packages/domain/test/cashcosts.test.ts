import { describe, expect, it } from "vitest";
import { costKind, observedPayDay, payrollOutflows, splitRunningCosts, type PayrollBase } from "../src/cashcosts.js";
import { runCashWeeks, type CashBase } from "../src/cashweeks.js";

describe("what kind of running cost an account is", () => {
  it("knows payroll and non-cash accounts by their key and interest by its name", () => {
    expect(costKind("salaries", "Salaries & Wages")).toBe("payroll");
    expect(costKind("employer_contributions", "Employer PF, ESI & LWF")).toBe("payroll");
    expect(costKind("depreciation", "Depreciation")).toBe("non_cash");
    expect(costKind("gratuity_leave", "Gratuity & Leave Encashment")).toBe("non_cash");
    expect(costKind(null, "Interest on Term Loan")).toBe("interest");
    expect(costKind(null, "Bank Interest Paid")).toBe("interest");
    expect(costKind("rent", "Rent")).toBe("other");
    expect(costKind(null, "Interestingly Named Stationery Co")).toBe("other"); // a word that only contains "interest" is not interest
  });
});

describe("splitting a year of running costs", () => {
  const rows = [
    { accountKey: "rent", name: "Rent", amount: "1000.00" },
    { accountKey: "salaries", name: "Salaries & Wages", amount: "2400.00" },
    { accountKey: "depreciation", name: "Depreciation", amount: "600.00" },
    { accountKey: null, name: "Interest on Term Loan", amount: "300.00" },
  ];
  it("takes out depreciation always, payroll when payroll is dated, interest when loan plans carry it", () => {
    const r = splitRunningCosts(rows, "100.00", { payrollModelled: true, loansPlanned: true });
    expect(r).toEqual({ booked: "4200.00", kept: "900.00", excluded: { payroll: "2400.00", nonCash: "600.00", interest: "300.00" } });
  });
  it("keeps payroll and interest as weekly costs when nothing else accounts for them", () => {
    const r = splitRunningCosts(rows, "100.00", { payrollModelled: false, loansPlanned: false });
    expect(r).toEqual({ booked: "4200.00", kept: "3600.00", excluded: { payroll: "0.00", nonCash: "600.00", interest: "0.00" } });
  });
  it("never goes below zero when other income is larger than the costs", () => {
    expect(splitRunningCosts(rows.slice(0, 1), "5000.00", { payrollModelled: true, loansPlanned: true }).kept).toBe("0.00");
  });
});

const months = (over: Partial<PayrollBase> = {}): PayrollBase => ({
  payDay: 7, observed: true, ...over,
  months: over.months ?? [
    { period: "2026-09", status: "paid", net: "100000.00", statutory: "20000.00", tds: "5000.00" },
    { period: "2026-10", status: "finalized", net: "110000.00", statutory: "22000.00", tds: "6000.00" },
  ],
});
const END = "2027-01-31"; // thirteen weeks from 2026-11-02

describe("when payroll is paid", () => {
  it("reads the pay day from the most recent date, held inside every month", () => {
    expect(observedPayDay(["2026-09-05", "2026-10-07"])).toBe(7);
    expect(observedPayDay(["2026-10-31"])).toBe(28);
    expect(observedPayDay([])).toBeNull();
  });

  it("pays a month's salary on pay day of the next month, with the statutory dues on the 15th and tax on the 7th", () => {
    const out = payrollOutflows("2026-11-02", END, months());
    expect(out.salary).toEqual([
      { date: "2026-11-07", amount: "110000.00" },   // October, from its run
      { date: "2026-12-07", amount: "110000.00" },   // November: no run yet, the latest run's figures
      { date: "2027-01-07", amount: "110000.00" },
    ]);
    expect(out.dues.filter((d) => d.date.endsWith("-15")).map((d) => d.date)).toEqual(["2026-11-15", "2026-12-15", "2027-01-15"]);
    expect(out.dues.filter((d) => d.date.endsWith("-07")).map((d) => d.amount)).toEqual(["6000.00", "6000.00", "6000.00"]);
  });

  it("does not pay a month twice: a paid run drops its salary but not its dues", () => {
    const paid = months({ months: [{ period: "2026-10", status: "paid", net: "110000.00", statutory: "22000.00", tds: "6000.00" }] });
    const out = payrollOutflows("2026-11-02", END, paid);
    expect(out.salary[0]).toEqual({ date: "2026-12-07", amount: "110000.00" });
    expect(out.dues).toContainEqual({ date: "2026-11-15", amount: "22000.00" });
  });

  it("expects a finalised but unpaid salary at once when its date has passed, and skips a month with no run whose date has passed", () => {
    const late = payrollOutflows("2026-11-10", END, months());
    expect(late.salary[0]).toEqual({ date: "2026-11-10", amount: "110000.00" });
    const none = payrollOutflows("2026-11-10", END, months({ months: [{ period: "2026-08", status: "paid", net: "90000.00", statutory: "0.00", tds: "0.00" }] }));
    expect(none.salary[0]).toEqual({ date: "2026-12-07", amount: "90000.00" });   // October has no run and its date has gone: not projected
  });

  it("moves with a different pay day and projects nothing without any run", () => {
    expect(payrollOutflows("2026-11-02", END, months(), 1).salary[0]).toEqual({ date: "2026-11-02", amount: "110000.00" }); // the 1st has gone, so an unpaid run is expected at once
    expect(payrollOutflows("2026-11-02", END, months({ months: [] }))).toEqual({ salary: [], dues: [] });
  });
});

describe("in the thirteen weeks", () => {
  const base: CashBase = {
    start: "2026-11-02", openingCash: "500000.00", receivables: [], payables: [], weeklyCreditSales: "0.00", weeklyCashSales: "0.00", weeklyPurchases: "0.00", weeklyCosts: "0.00",
    receivableDays: 0, payableDays: 0, gstDue: [], loanInstalments: [], plannedCapex: [], payroll: months(),
  };
  it("puts salary and dues in the weeks of their dates instead of spreading them", () => {
    const r = runCashWeeks(base);
    expect(r.weeks[0]!.payroll).toBe("116000.00");   // 7 November: salary 110000 and tax 6000
    expect(r.weeks[1]!.payroll).toBe("22000.00");    // 15 November: PF, ESI and the rest
    expect(r.weeks[2]!.payroll).toBe("0.00");
    expect(r.weeks[0]!.costs).toBe("0.00");
  });
  it("lets a what-if change the pay day", () => {
    const r = runCashWeeks(base, { salaryPayDay: 25 });
    expect(r.weeks[0]!.payroll).toBe("6000.00");     // only the tax is still on the 7th
    expect(r.weeks[3]!.payroll).toBe("110000.00");   // 25 November, week 4 (23 to 29)
  });
  it("is unchanged for a view with no payroll", () => {
    const { payroll: _p, ...plain } = base;
    expect(runCashWeeks(plain).weeks.every((w) => w.payroll === "0.00")).toBe(true);
  });
});
