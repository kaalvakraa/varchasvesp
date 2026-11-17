import { describe, expect, it } from "vitest";
import { accrualPostings, firstOfNextMonth, monthEnd, plannedPostings, postingLegs, prepaidPostings, splitEvenly, sumPostings } from "../src/accruals.js";

describe("accruals and prepayments", () => {
  it("finds month ends and the first of the next month, including February and the year end", () => {
    expect(monthEnd("2026-02-10")).toBe("2026-02-28");
    expect(monthEnd("2028-02-10")).toBe("2028-02-29");
    expect(monthEnd("2026-12-31")).toBe("2026-12-31");
    expect(firstOfNextMonth("2026-12-31")).toBe("2027-01-01");
    expect(firstOfNextMonth("2026-10-31")).toBe("2026-11-01");
  });

  it("splits to the paisa with the leftover paise on the first parts, and always adds up exactly", () => {
    expect(splitEvenly("100", 3)).toEqual(["33.34", "33.33", "33.33"]);
    expect(splitEvenly("0.05", 3)).toEqual(["0.02", "0.02", "0.01"]);
    for (const [total, n] of [["12345.67", 7], ["1", 12], ["99999.99", 11]] as const) expect(sumPostings(splitEvenly(total, n).map((amount) => ({ amount }))).toFixed(2)).toBe(Number(total).toFixed(2));
    expect(() => splitEvenly("10", 0)).toThrow();
  });

  it("accrues on the date and reverses on the first of the next month", () => {
    expect(accrualPostings({ total: "5000", accrualDate: "2026-10-31", reverses: true })).toEqual([
      { seq: 1, role: "accrue", postOn: "2026-10-31", amount: "5000.00" }, { seq: 2, role: "reverse", postOn: "2026-11-01", amount: "5000.00" },
    ]);
    expect(accrualPostings({ total: "5000", accrualDate: "2026-10-31", reverses: false })).toHaveLength(1);
  });

  it("spreads a prepayment over month ends from the start month", () => {
    const p = prepaidPostings({ total: "12000", startDate: "2026-11-15", months: 12 });
    expect(p).toHaveLength(12);
    expect(p[0]).toEqual({ seq: 1, role: "amortise", postOn: "2026-11-30", amount: "1000.00" });
    expect(p[3]!.postOn).toBe("2027-02-28");
    expect(p[11]!.postOn).toBe("2027-10-31");
    expect(sumPostings(p).toFixed(2)).toBe("12000.00");
    expect(plannedPostings("prepaid", { total: "100", startDate: "2026-01-01", months: 3, reverses: true }).map((x) => x.amount)).toEqual(["33.34", "33.33", "33.33"]);
  });

  it("puts the expense on the debit side except when reversing", () => {
    expect(postingLegs("accrue", "exp", "liab", "10.00")).toEqual([{ accountId: "exp", debit: "10.00" }, { accountId: "liab", credit: "10.00" }]);
    expect(postingLegs("amortise", "exp", "prepaid", "10.00")[1]).toEqual({ accountId: "prepaid", credit: "10.00" });
    expect(postingLegs("reverse", "exp", "liab", "10.00")).toEqual([{ accountId: "liab", debit: "10.00" }, { accountId: "exp", credit: "10.00" }]);
  });
});
