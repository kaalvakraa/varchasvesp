import { describe, expect, it } from "vitest";
import { addMonthsIso, balanceAfter, commitments, emi, emiSchedule, totalInterest } from "../src/loans.js";

describe("loans", () => {
  it("works out the standard instalment", () => {
    expect(emi("1000000", "12", 12)).toBe("88848.79");
    expect(emi("120000", "0", 12)).toBe("10000.00");
    expect(() => emi("1000", "10", 0)).toThrow();
  });

  it("moves dates by months, clamping to the end of a short month", () => {
    expect(addMonthsIso("2026-01-31", 1)).toBe("2026-02-28");
    expect(addMonthsIso("2028-01-31", 1)).toBe("2028-02-29");
    expect(addMonthsIso("2026-11-15", 2)).toBe("2027-01-15");
    expect(addMonthsIso("2026-12-31", 12)).toBe("2027-12-31");
  });

  it("builds a schedule whose principal parts add up to the loan and whose balance ends at exactly zero", () => {
    const s = emiSchedule({ principal: "1000000", annualRatePercent: "12", months: 12, firstEmiOn: "2026-12-05" });
    expect(s).toHaveLength(12);
    expect(s[0]).toMatchObject({ n: 1, date: "2026-12-05", emi: "88848.79", interest: "10000.00", principal: "78848.79", closing: "921151.21" });
    expect(s[11]!.closing).toBe("0.00");
    expect(s.reduce((t, r) => t + Number(r.principal), 0).toFixed(2)).toBe("1000000.00");
    expect(Number(totalInterest(s))).toBeCloseTo(66185.48, 0);
    // The last instalment absorbs the rounding, and is within a rupee of the others.
    expect(Math.abs(Number(s[11]!.emi) - 88848.79)).toBeLessThan(1);
  });

  it("splits a zero-rate loan evenly and clears it", () => {
    const s = emiSchedule({ principal: "100", annualRatePercent: "0", months: 3, firstEmiOn: "2026-01-31" });
    expect(s.map((r) => r.principal)).toEqual(["33.33", "33.33", "33.34"]);
    expect(s.map((r) => r.date)).toEqual(["2026-01-31", "2026-02-28", "2026-03-31"]);
    expect(s[2]!.closing).toBe("0.00");
  });

  it("reports what is owed after some instalments", () => {
    const s = emiSchedule({ principal: "1000000", annualRatePercent: "12", months: 12, firstEmiOn: "2026-12-05" });
    expect(balanceAfter(s, 0)).toBe("1000000.00");
    expect(balanceAfter(s, 1)).toBe("921151.21");
    expect(balanceAfter(s, 99)).toBe("0.00");
  });

  it("adds instalments and unfunded capital spending month by month", () => {
    const loans = [{ id: "l1", name: "Term loan", principal: "120000", annualRatePercent: "0", months: 12, firstEmiOn: "2026-12-10" }];
    const capex = [
      { id: "c1", name: "Machine", plannedOn: "2027-01-20", amount: "50000", fundedByLoanId: null },
      { id: "c2", name: "Van", plannedOn: "2027-01-25", amount: "900000", fundedByLoanId: "l1" },
      { id: "c3", name: "Far away", plannedOn: "2030-01-01", amount: "1", fundedByLoanId: null },
    ];
    const m = commitments(loans, capex, "2026-12", 3);
    expect(m.map((x) => x.month)).toEqual(["2026-12", "2027-01", "2027-02"]);
    expect(m[0]).toEqual({ month: "2026-12", principal: "10000.00", interest: "0.00", capex: "0.00", total: "10000.00" });
    expect(m[1]).toMatchObject({ capex: "50000.00", total: "60000.00" });
    expect(m[2]!.total).toBe("10000.00");
  });
});
