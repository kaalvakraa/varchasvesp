import { describe, expect, it } from "vitest";
import { itc16_4Deadline, rule42, rule42AnnualTrueUp, rule43 } from "../src/itcreversal.js";

describe("section 16(4) ITC claim deadline", () => {
  it("is 30 November following the end of the invoice's financial year", () => {
    expect(itc16_4Deadline("2025-06-15"), "FY 2025-26 -> 30 Nov 2026").toBe("2026-11-30");
    expect(itc16_4Deadline("2026-01-10"), "Jan 2026 is still FY 2025-26").toBe("2026-11-30");
    expect(itc16_4Deadline("2026-03-31"), "31 Mar 2026 is the last day of FY 2025-26").toBe("2026-11-30");
    expect(itc16_4Deadline("2026-04-01"), "1 Apr 2026 starts FY 2026-27").toBe("2027-11-30");
  });
});

// Rule 42/43 common-credit reversal (CA review Q26/Q20). Worked example computed independently of the code.
describe("Rule 42 — common ITC reversal on inputs and input services", () => {
  const base = { totalItc: "100000", nonBusinessExclusive: "5000", exemptExclusive: "10000", blocked: "5000", taxableExclusive: "30000", exemptTurnover: "200000", totalTurnover: "1000000" };

  it("computes C1, common credit C2, D1 (exempt share), D2 (non-business) and the reversal", () => {
    const r = rule42({ ...base, nonBusinessUse: true });
    expect(r.c1, "T - T1 - T2 - T3 = 1,00,000 - 20,000").toBe("80000.00");
    expect(r.commonCredit, "C1 - T4 = 80,000 - 30,000").toBe("50000.00");
    expect(r.d1Exempt, "E/F x C2 = 0.2 x 50,000").toBe("10000.00");
    expect(r.d2NonBusiness, "5% of C2").toBe("2500.00");
    expect(r.c3Eligible, "C2 - D1 - D2").toBe("37500.00");
    expect(r.reversal, "D1 + D2 reversed this period").toBe("12500.00");
  });

  it("omits D2 when there is no non-business use", () => {
    const r = rule42(base);
    expect(r.d2NonBusiness).toBe("0.00");
    expect(r.reversal, "only the exempt share D1").toBe("10000.00");
  });

  it("apportions nothing when there is no exempt turnover, and never divides by zero turnover", () => {
    expect(rule42({ ...base, exemptTurnover: "0", nonBusinessUse: false }).reversal).toBe("0.00");
    expect(rule42({ ...base, exemptTurnover: "0", totalTurnover: "0", nonBusinessUse: false }).reversal).toBe("0.00");
  });

  it("annual true-up pays the shortfall against the monthly reversals", () => {
    const t = rule42AnnualTrueUp({ ...base, nonBusinessUse: true, exemptTurnover: "260000" }, "12500");
    // Annual E/F = 0.26 -> D1 13,000 + D2 2,500 = 15,500; reversed 12,500 -> pay 3,000.
    expect(t.annualReversal).toBe("15500.00");
    expect(t.direction).toBe("pay");
    expect(t.difference).toBe("3000.00");
  });
});

describe("Rule 43 — common ITC reversal on capital goods (over 60 months)", () => {
  it("spreads the credit over 60 months and reverses the exempt share", () => {
    const r = rule43({ commonCapitalItc: "60000", exemptTurnover: "200000", totalTurnover: "1000000" });
    expect(r.monthlyCredit, "Tc / 60").toBe("1000.00");
    expect(r.reversal, "E/F x Tm = 0.2 x 1,000").toBe("200.00");
  });
});
