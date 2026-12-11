import { describe, expect, it } from "vitest";
import {
  PF_WAGE_CEILINGS, computePayslip, deductionCaps, esiContribution, pfContribution, pfWageCeiling, pfWageCeilingOn, pfWages, professionalTax, type PayslipInput,
} from "../src/index.js";

// Owner decisions of 8 Dec 2026 on payroll (pending the CA's sign-off).
const pf = { member: true, epsEligible: true, onActualWages: false };

describe("CA-008 / QA-D-015: the PF wage ceiling is effective-dated", () => {
  it("is Rs 15,000 up to 16 Sep 2026 and Rs 25,000 from 17 Sep 2026", () => {
    expect(pfWageCeilingOn("2014-09-01")).toBe("15000");
    expect(pfWageCeilingOn("2026-09-16")).toBe("15000");
    expect(pfWageCeilingOn("2026-09-17")).toBe("25000");
    expect(pfWageCeilingOn("2027-04-01")).toBe("25000");
    expect(PF_WAGE_CEILINGS.at(-1)).toEqual({ from: "2026-09-17", ceiling: "25000" });
  });

  it("applies the ceiling in force for a whole wage month, and the newest one when no month is given", () => {
    expect(pfWageCeiling("2026-08")).toBe("15000.00");
    expect(pfWageCeiling("2026-10")).toBe("25000.00");
    expect(pfWageCeiling()).toBe("25000.00");
  });

  it("weights September 2026 by days: Rs 15,000 for the 1st to the 16th, Rs 25,000 for the 17th to the 30th", () => {
    // (16 x 15,000 + 14 x 25,000) / 30 = 19,666.67
    expect(pfWageCeiling("2026-09")).toBe("19666.67");
  });

  it("caps EPS at 8.33% of the ceiling in force", () => {
    expect(pfContribution("40000", pf, pfWageCeiling("2026-08")).eps).toBe("1250.00"); // 8.33% of 15,000 = 1,249.50
    expect(pfContribution("40000", pf, pfWageCeiling("2026-10")).eps).toBe("2083.00"); // 8.33% of 25,000 = 2,082.50
    const sep = pfContribution("40000", pf, pfWageCeiling("2026-09"));
    expect(sep).toMatchObject({ epfWages: "19666.67", epsWages: "19666.67", employee: "2360.00", eps: "1638.00", employerEpf: "722.00" });
  });

  it("a September 2026 payslip uses the day-weighted ceiling", () => {
    const slip = computePayslip({
      month: 9, period: "2026-09", daysInMonth: 30, lopDays: "0", components: [{ code: "BASIC", name: "Basic", monthly: "40000", pfWage: true }],
      pf, esiCovered: false, labourCodeWages: true, pt: { stateCode: "27", gender: "male" }, lwf: null, tds: "0",
    });
    expect(slip.pf.epfWages).toBe("19666.67");
    expect(slip.pf.employee).toBe("2360.00");
  });
});

describe("DEV-028: statutory contributions are rounded one by one", () => {
  it("EPF rounds to the nearest rupee, 50 paise and above going up", () => {
    const c = pfContribution("12345", pf, "15000");
    expect(c.eps).toBe("1028.00"); // 1,028.3385
    expect(c.edli).toBe("62.00"); // 61.725
    expect(c.admin).toBe("62.00");
    expect(pfContribution("15000", pf, "15000").eps).toBe("1250.00"); // exactly 1,249.50
  });

  it("ESI rounds each share up to the next rupee", () => {
    expect(esiContribution("10001", 30, true)).toEqual({ wages: "10001.00", employee: "76.00", employer: "326.00" }); // 75.0075 and 325.0325
    expect(esiContribution("10000", 30, true)).toEqual({ wages: "10000.00", employee: "75.00", employer: "325.00" });
  });
});

describe("QA-D-020: components stay in paise; only net pay is rounded to the rupee", () => {
  const input: PayslipInput = {
    month: 9, period: "2026-09", daysInMonth: 30, lopDays: "0.5",
    components: [{ code: "BASIC", name: "Basic", monthly: "8000" }, { code: "HRA", name: "HRA", monthly: "3200", hra: true }, { code: "SPECIAL", name: "Special", monthly: "1800" }],
    pf: { member: false, epsEligible: false, onActualWages: false }, esiCovered: false, labourCodeWages: false,
    pt: { stateCode: "27", gender: "male" }, lwf: null, tds: "0",
    otherDeductions: [{ name: "Advance", amount: "100.25", kind: "advance" }],
  };

  it("keeps each prorated component and each deduction in paise, and rounds the net pay", () => {
    const p = computePayslip(input);
    expect(p.earnings.map((e) => e.earned)).toEqual(["7866.67", "3146.67", "1770.00"]);
    expect(p.gross).toBe("12783.34");
    expect(p.otherDeductions[0]!.amount).toBe("100.25");
    expect(p.totalDeductions).toBe("300.25"); // PT 200 + advance 100.25
    expect(p.netPay).toBe("12483.00"); // 12,483.09
    expect(p.roundOff).toBe("-0.09");
  });

  it("rounds 50 paise of net pay up", () => {
    const p = computePayslip({ ...input, lopDays: "0", otherDeductions: [{ name: "Advance", amount: "0.50" }] });
    expect(p.gross).toBe("13000.00");
    expect(p.netPay).toBe("12800.00"); // 12,799.50
    expect(p.roundOff).toBe("0.50");
  });
});

describe("QA-D-017: the s.2(y) half-of-pay test uses gross pay before any deduction", () => {
  it("compares the excluded allowances with gross, and no deduction enters it", () => {
    // Basic 10,000 of a 30,000 gross: the allowances (20,000) exceed half, so wages are lifted to 15,000.
    expect(pfWages("10000", "30000", true)).toBe("15000.00");
    const p = computePayslip({
      month: 10, period: "2026-10", daysInMonth: 31, lopDays: "0",
      components: [{ code: "BASIC", name: "Basic", monthly: "10000", pfWage: true }, { code: "HRA", name: "HRA", monthly: "20000", hra: true }],
      pf, esiCovered: false, labourCodeWages: true, pt: { stateCode: "27", gender: "male" }, lwf: null, tds: "5000",
    });
    expect(p.pfWages).toBe("15000.00"); // half of the 30,000 gross; employee PF, PT and TDS play no part
  });

  it("the deduction cap is checked against gross, on the deductions it is given", () => {
    expect(deductionCaps("30000", "0", "15000")).toMatchObject({ totalCap: "15000.00", totalOk: true });
    expect(deductionCaps("30000", "0", "15000.01")).toMatchObject({ totalOk: false });
  });
});

describe("CA-012: Gujarat professional tax", () => {
  const gj = (gross: string) => professionalTax("24", "male", gross, 6, "2026-06");
  it("is nil up to Rs 12,000 a month and Rs 200 above it", () => {
    expect(gj("6000")).toBe("0.00");
    expect(gj("11999.50")).toBe("0.00");
    expect(gj("12000")).toBe("0.00");
    expect(gj("12000.01")).toBe("200.00");
    expect(gj("50000")).toBe("200.00");
    expect(professionalTax("24", "female", "50000", 2, "2027-02"), "no February top-up in Gujarat").toBe("200.00");
  });
});
