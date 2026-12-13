import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  arrearsFor, codeWages, computePayslip, esiContribution, esiCovered, esiPeriodStart, gratuity, gratuityWagesOf, incomeTax, leaveEncashment, monthlyTds, monthsLeftInFy, pfContribution, pfWageCeiling, pfWages, wageClauseOf,
  professionalTax, professionalTaxStatus, salaryTax, type PayslipInput, type PfSetup, type SalaryTaxInput, type TaxRegime,
} from "../src/index.js";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const f: any = JSON.parse(readFileSync(fileURLToPath(new URL("../../../spec/fixtures/payroll.json", import.meta.url)), "utf8"));
const named = <T extends { name?: string }>(cases: T[]) => cases.map((c, i) => [c.name ?? String(i), c] as const);

describe("payroll fixtures", () => {
  it.each(named(f.pfWages))("PF wages: %s", (_n, c: { wageComponents: string; gross: string; labourCode: boolean; expect: string }) => {
    expect(pfWages(c.wageComponents, c.gross, c.labourCode)).toBe(c.expect);
  });
  it.each(named(f.pf))("PF: %s", (_n, c: { wages: string; period: string; setup: PfSetup; expect: object }) => {
    expect(pfContribution(c.wages, c.setup, pfWageCeiling(c.period))).toEqual(c.expect);
  });
  it.each(named(f.esi))("ESI: %s", (_n, c: { wages: string; paidDays: number; covered: boolean; expect: object }) => {
    expect(esiContribution(c.wages, c.paidDays, c.covered)).toEqual(c.expect);
  });
  it("ESI contribution periods and coverage", () => {
    for (const c of f.esiPeriods) expect(esiPeriodStart(c.date)).toBe(c.expect);
    for (const c of f.esiCoverage) expect(esiCovered(c.gross, c.disabled)).toBe(c.expect);
  });
  it.each(f.pt.map((c: { state: string; gender: string; gross: string; month: number }) => [`${c.state} ${c.gender} ${c.gross} m${c.month}`, c]))(
    "PT: %s", (_n, c: { state: string; gender: "male" | "female"; gross: string; month: number; expect: string }) => {
      expect(professionalTax(c.state, c.gender, c.gross, c.month, c.period)).toBe(c.expect);
    });
  it.each(named(f.incomeTax))("income tax: %s", (_n, c: { fy: string; regime: TaxRegime; income: string; age: number; expect: object }) => {
    expect(incomeTax(c.fy, c.regime, c.income, c.age)).toEqual(c.expect);
  });
  it.each(named(f.salaryTax))("salary tax: %s", (_n, c: { input: SalaryTaxInput; expect: object }) => {
    expect(salaryTax(c.input)).toMatchObject(c.expect);
  });
  it("monthly TDS spreads the balance over the months left", () => {
    for (const c of f.monthlyTds) expect(monthlyTds(c.annualTax, c.deductedSoFar, monthsLeftInFy(c.month))).toBe(c.expect);
    expect([4, 9, 12, 1, 3].map(monthsLeftInFy)).toEqual([12, 7, 4, 3, 1]);
  });
  it.each(named(f.payslips))("payslip: %s", (_n, c: { input: PayslipInput; expect: Record<string, unknown> }) => {
    const p = computePayslip(c.input);
    expect({
      paidDays: p.paidDays, earned: p.earnings.map((e) => e.earned), gross: p.gross, pfWages: p.pfWages, pfEmployee: p.pf.employee, eps: p.pf.eps, employerEpf: p.pf.employerEpf,
      esiEmployee: p.esi.employee, pt: p.pt, lwfEmployee: p.lwf.employee, totalDeductions: p.totalDeductions, netPay: p.netPay,
      employerContributions: p.employerContributions, costToCompany: p.costToCompany,
    }).toEqual(c.expect);
  });
  it.each(named(f.gratuity))("gratuity: %s", (_n, c: { wages: string; joined: string; left: string; fixedTerm: boolean; expect: object }) => {
    expect(gratuity(c.wages, c.joined, c.left, c.fixedTerm)).toEqual(c.expect);
  });
  it("gratuity is payable on death or disablement without five years (s.4(1) proviso)", () => {
    // 3 years' service: normally ineligible (< 5 years), but payable on death/disablement.
    expect(gratuity("26000", "2023-06-01", "2026-06-01", false, "normal").eligible).toBe(false);
    const death = gratuity("26000", "2023-06-01", "2026-06-01", false, "death");
    expect(death.eligible).toBe(true);
    expect(death.years).toBe(3);
    expect(death.amount).toBe("45000.00"); // 15/26 x 26000 x 3 = 45,000
    expect(gratuity("26000", "2023-06-01", "2026-06-01", false, "disablement").eligible).toBe(true);
  });
  it.each(named(f.arrears))("arrears: %s", (_n, c: { paid: []; revised: []; paidDays: string; daysInMonth: number; expect: object }) => {
    expect(arrearsFor(c.paid, c.revised, c.paidDays, c.daysInMonth)).toEqual(c.expect);
  });
  it("leave encashment", () => {
    for (const c of f.leaveEncashment) expect(leaveEncashment(c.days, c.wages, c.divisor)).toBe(c.expect);
  });
});

describe("Assam professional tax, by the rule in force in the salary month", () => {
  const pt = (gross: number, period: string) => professionalTax("18", "male", gross, Number(period.slice(5, 7)), period);
  it("follows the published schedule before April 2025: nil to 10000, 150, 180, then 208 from 25000", () => {
    expect([10000, 10001, 14999, 15000, 24999, 25000, 30000].map((g) => pt(g, "2025-03"))).toEqual(["0.00", "150.00", "150.00", "180.00", "180.00", "208.00", "208.00"]);
  });
  it("follows the April 2025 notification after it: nil to 15000, 180 below 25000, 208 from 25000", () => {
    expect([10001, 14999, 15000, 15001, 24999, 25000, 30000].map((g) => pt(g, "2025-04"))).toEqual(["0.00", "0.00", "0.00", "180.00", "180.00", "208.00", "208.00"]);
    expect(pt(30000, "2026-11")).toBe("208.00");            // the case from the review: monthly gross 30000 is 208, not nothing
  });
  it("keeps a gross with paise just under a boundary in the lower band", () => {
    expect(["24999.50", "24999.99", "25000.00", "15000.50"].map((g) => professionalTax("18", "male", g, 11, "2026-11"))).toEqual(["180.00", "180.00", "208.00", "180.00"]);
    expect(professionalTax("18", "male", "14999.50", 3, "2025-03")).toBe("150.00");
    expect(professionalTax("29", "male", "24999.50", 6, "2026-06")).toBe("0.00");
  });
  it("uses the newest rule when no month is given, and has no rule for a month before the first version", () => {
    expect(professionalTax("18", "male", 30000, 6)).toBe("208.00");
    expect(professionalTax("18", "male", 30000, 6, "2014-09")).toBe("0.00");
  });
  it("says whether a state is implemented, so an unimplemented state is not mistaken for no tax", () => {
    expect(professionalTaxStatus("18")).toBe("levied");
    expect(professionalTaxStatus("27")).toBe("levied");
    expect(professionalTaxStatus("07")).toBe("unsupported");
    expect(professionalTax("07", "male", 50000, 6, "2026-11")).toBe("0.00");
  });
});

describe("Code on Wages s.2(y) clause tags and the 50% test (QA-D-017)", () => {
  const pf = { setup: { member: true, epsEligible: true, onActualWages: false }, ceiling: "25000" };
  const parts = (special: "wages" | null) => [
    { amount: "20000", clause: "wages" as const }, { amount: "5000", clause: special }, { amount: "15000", clause: "f" as const }, { amount: "10000", clause: "d" as const },
  ];
  it("reads an untagged allowance as an exclusion under the basic/DA test, without the employer's PF", () => {
    // Wages 20,000; exclusions 30,000; total 50,000; half 25,000; add-back 5,000.
    expect(codeWages(parts(null), "basic_da", pf)).toBe("25000.00");
  });
  it("reads it as wages under the s.2(y) test and counts the employer's PF in total remuneration", () => {
    // Wages 25,000; exclusions 25,000 + employer PF 3,000 (12% of the 25,000 ceiling) = 28,000; total 53,000; add-back 1,500.
    expect(codeWages(parts(null), "s2y", pf)).toBe("26500.00");
    expect(codeWages(parts("wages"), "basic_da", pf), "a component tagged wages is wages under either test").toBe("25000.00");
  });
  it("leaves 'outside' items, such as a performance incentive, out of total remuneration", () => {
    expect(codeWages([{ amount: "20000", clause: "wages" }, { amount: "30000", clause: "outside" }], "s2y")).toBe("20000.00");
    expect(codeWages([{ amount: "20000", clause: "wages" }, { amount: "30000", clause: "h" }], "s2y")).toBe("25000.00");
  });
  it("keeps Basic/DA as wages whatever the tag, and defaults the HRA flag to clause (f)", () => {
    expect(wageClauseOf({ pfWage: true, wageClause: "a" })).toBe("wages");
    expect(wageClauseOf({ hra: true })).toBe("f");
    expect(wageClauseOf({})).toBeNull();
  });
  it("uses the s.2(y) wages for gratuity once the Labour Codes apply, basic + DA before them", () => {
    const cs = [{ code: "BASIC", name: "Basic", monthly: "20000", pfWage: true }, { code: "SPL", name: "Special", monthly: "5000" }, { code: "HRA", name: "HRA", monthly: "15000", hra: true }, { code: "CONV", name: "Conveyance", monthly: "10000", wageClause: "d" as const }];
    expect(gratuityWagesOf(cs, true, "2026-04-30", "s2y", pf)).toBe("26500.00");
    expect(gratuityWagesOf(cs, true, "2026-04-30", "basic_da", pf)).toBe("25000.00");
    expect(gratuityWagesOf(cs, true, "2025-10-31", "s2y", pf)).toBe("20000.00");
  });
});
