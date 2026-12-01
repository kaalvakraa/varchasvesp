import { describe, expect, it } from "vitest";
import { itBlockDepreciation } from "../src/index.js";

// C05: an addition put to use after the year end is not yet eligible for block depreciation. Zero or negative use days must not fall into the half-rate band.
const block = (over: Partial<Parameters<typeof itBlockDepreciation>[0]>) =>
  itBlockDepreciation({ rate: "40", openingWdv: "0", additions: [], sales: [], blockCeases: false, ...over }, "2027-03-31");

describe("income-tax block depreciation and first use (C05)", () => {
  it("does not depreciate an addition put to use after the year end", () => {
    const r = block({ additions: [{ cost: "100000", putToUseOn: "2027-04-01" }] });
    expect(r.depreciation).toBe("0.00");
    expect(r.additionsHalfRate).toBe("0.00");
    expect(r.additionsFullRate).toBe("0.00");
    expect(r.closingWdv).toBe("0.00");
  });

  it("gives the half rate to an addition put to use late in the same year (under 180 days)", () => {
    const r = block({ additions: [{ cost: "100000", putToUseOn: "2027-01-01" }] });
    expect(r.additionsHalfRate).toBe("100000.00");
    expect(r.depreciation).toBe("20000.00"); // 40% / 2
  });

  it("gives the full rate to an addition put to use early (180+ days)", () => {
    const r = block({ additions: [{ cost: "100000", putToUseOn: "2026-04-01" }] });
    expect(r.additionsFullRate).toBe("100000.00");
    expect(r.depreciation).toBe("40000.00");
  });

  it("an addition put to use on the last day of the year is in the half band, not excluded", () => {
    const r = block({ additions: [{ cost: "100000", putToUseOn: "2027-03-31" }] });
    expect(r.additionsHalfRate).toBe("100000.00");
    expect(r.depreciation).toBe("20000.00");
  });

  // Q39 (s.50): a short-term capital gain arises when the year's sale proceeds exceed the block's written-down
  // value (opening WDV + additions) even though the block still holds assets. No depreciation is then charged.
  it("raises a short-term capital gain when proceeds exceed the block's WDV (s.50)", () => {
    const r = block({ openingWdv: "100000", sales: ["150000"] });
    expect(r.shortTermGain).toBe("50000.00");
    expect(r.shortTermLoss).toBe("0.00");
    expect(r.depreciation).toBe("0.00");
    expect(r.closingWdv).toBe("0.00");
  });

  // Q39 (s.50): when the block ceases to exist (no asset left at year end), the remaining WDV is a short-term
  // capital loss, not depreciation.
  it("treats the remaining WDV as a short-term capital loss when the block ceases", () => {
    const r = block({ openingWdv: "100000", sales: ["30000"], blockCeases: true });
    expect(r.shortTermLoss).toBe("70000.00");
    expect(r.shortTermGain).toBe("0.00");
    expect(r.depreciation).toBe("0.00");
  });
});
