import { describe, expect, it } from "vitest";
import { GRATUITY_CAP, benefitProvision, gratuityWages, provisionTrueUp } from "../src/index.js";

// CA-005: gratuity and leave encashment are provided at every balance-sheet date, by formula unless an actuary's
// year-end figure is recorded.
describe("employee benefit provision formula (CA-005)", () => {
  const base = { monthlyWages: "26000", fixedTerm: false, encashableDays: "0" };

  it("gratuity is last drawn wages x 15/26 x completed years", () => {
    // 1 Apr 2016 to 31 Mar 2026 is ten years: 26,000 x 15/26 x 10 = 1,50,000.
    expect(benefitProvision({ ...base, joinedOn: "2016-04-01", asOf: "2026-03-31" })).toMatchObject({ serviceYears: 10, eligible: true, gratuity: "150000.00" });
  });

  it("a part year of more than six months counts as a full year; six months or less does not", () => {
    // 5 years, 6 months and 16 days -> 6 years.
    expect(benefitProvision({ ...base, joinedOn: "2020-09-15", asOf: "2026-03-31" }).serviceYears).toBe(6);
    // Exactly 5 years and 6 months -> 5 years.
    expect(benefitProvision({ ...base, joinedOn: "2020-09-30", asOf: "2026-03-30" }).serviceYears).toBe(5);
    // 5 years, 5 months and 30 days -> 5 years.
    const r = benefitProvision({ ...base, joinedOn: "2020-10-01", asOf: "2026-03-31" });
    expect(r).toMatchObject({ serviceYears: 5, gratuity: "75000.00" });
  });

  it("is capped at Rs 20 lakh by default, and the cap is a parameter", () => {
    expect(GRATUITY_CAP).toBe("2000000");
    const big = { ...base, monthlyWages: "300000", joinedOn: "1996-04-01", asOf: "2026-03-31" }; // 30 years -> 51,92,308 uncapped
    expect(benefitProvision(big).gratuity).toBe("2000000.00");
    expect(benefitProvision({ ...big, gratuityCap: "2500000" }).gratuity).toBe("2500000.00");
  });

  it("a permanent employee needs five years; a fixed-term employee one year", () => {
    // 4 years and exactly 6 months: 4 completed years, not eligible.
    expect(benefitProvision({ ...base, joinedOn: "2021-09-30", asOf: "2026-03-30" })).toMatchObject({ serviceYears: 4, eligible: false, gratuity: "0.00" });
    // 4 years, 6 months and a day: counts as 5, eligible.
    expect(benefitProvision({ ...base, joinedOn: "2021-09-29", asOf: "2026-03-30" })).toMatchObject({ serviceYears: 5, eligible: true, gratuity: "75000.00" });
    // Fixed term: 7 months counts as a year, eligible; the same service for a permanent employee is not.
    expect(benefitProvision({ ...base, fixedTerm: true, joinedOn: "2025-08-01", asOf: "2026-03-31" })).toMatchObject({ serviceYears: 1, eligible: true, gratuity: "15000.00" });
    expect(benefitProvision({ ...base, joinedOn: "2025-08-01", asOf: "2026-03-31" })).toMatchObject({ eligible: false, gratuity: "0.00" });
    // Fixed term with six months or less: not eligible.
    expect(benefitProvision({ ...base, fixedTerm: true, joinedOn: "2025-10-01", asOf: "2026-03-31" })).toMatchObject({ serviceYears: 0, eligible: false });
  });

  it("leave encashment is the encashable balance x last drawn wages / 26", () => {
    expect(benefitProvision({ ...base, joinedOn: "2025-04-01", asOf: "2026-03-31", encashableDays: "20" }).leaveEncashment).toBe("20000.00");
    expect(benefitProvision({ ...base, joinedOn: "2025-04-01", asOf: "2026-03-31", encashableDays: "-3" }).leaveEncashment).toBe("0.00");
  });

  it("wages follow the Labour Codes 50% rule from 21 Nov 2025", () => {
    // Basic 10,000 of gross 30,000: half of gross (15,000) counts as wages once the Codes are in force.
    expect(gratuityWages("10000", "30000", true, "2026-03-31")).toBe("15000.00");
    expect(gratuityWages("10000", "30000", true, "2025-11-20")).toBe("10000.00");
    expect(gratuityWages("10000", "30000", false, "2026-03-31")).toBe("10000.00");
    expect(gratuityWages("20000", "30000", true, "2026-03-31")).toBe("20000.00");
  });
});

describe("provision true-up (CA-005)", () => {
  it("posts the difference between the required and the held provision", () => {
    expect(provisionTrueUp("150000", "100000")).toEqual({ basis: "formula", required: "150000.00", held: "100000.00", change: "50000.00" });
    expect(provisionTrueUp("80000", "100000").change).toBe("-20000.00");
    expect(provisionTrueUp("100000", "100000").change).toBe("0.00");
  });

  it("an actuarial figure replaces the formula", () => {
    expect(provisionTrueUp("150000", "150000", "171000")).toEqual({ basis: "actuarial", required: "171000.00", held: "150000.00", change: "21000.00" });
    expect(provisionTrueUp("150000", "150000", null).basis).toBe("formula");
  });
});
