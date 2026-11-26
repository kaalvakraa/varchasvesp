import { describe, expect, it } from "vitest";
import { TDS_SECTIONS, tcsSection, tcsSectionEffective, tdsSection, sectionOn } from "../src/tds.js";
import { pfWageCeiling, professionalTax, professionalTaxStatus } from "../src/payroll.js";

// Deltas from the CA review (CA Harshit Lalwani, 25 Nov 2026). Some confirm the code is already correct (206C(1H)
// sunset, 194-I monthly test date, no-PAN 5% for 194Q); others lock genuine additions (194T/194R, WB PT, the
// effective-dated EPF ceiling helper).

describe("CA review Q4/Q29/Q30/Q32 — already correct in code (verification)", () => {
  it("206C(1H) TCS on goods is not effective on or after 1 Apr 2025", () => {
    const s = tcsSection("206C(1H)")!;
    expect(s, "206C(1H) exists for historical documents").toBeTruthy();
    expect(tcsSectionEffective(s, "2025-03-31"), "collectible in FY 2024-25").toBe(true);
    expect(tcsSectionEffective(s, "2025-04-01"), "omitted from 1 Apr 2025").toBe(false);
  });

  it("194-I rent uses the monthly Rs 50,000 test from 1 Apr 2025, not the old annual limit", () => {
    const s = tdsSection("194I(b)")!;
    expect(sectionOn(s, "2025-03-31").annualLimit, "annual Rs 2,40,000 before").toBe("240000");
    const now = sectionOn(s, "2025-04-01");
    expect(now.monthlyLimit, "monthly Rs 50,000 from 1 Apr 2025").toBe("50000");
    expect(now.annualLimit).toBe("0");
  });

  it("194Q no-PAN rate is 5% (not the 20% general floor)", () => {
    expect(tdsSection("194Q")!.noPanRate).toBe("5");
  });
});

describe("CA review Q27 — missing TDS sections added", () => {
  it("194T (firm to partner) and 194R (business perquisites) exist at 10% over Rs 20,000", () => {
    for (const code of ["194T", "194R"]) {
      const s = tdsSection(code);
      expect(s, `${code} is present`).toBeTruthy();
      expect(s!.rateOther, `${code} rate 10%`).toBe("10");
      expect(s!.annualLimit, `${code} threshold Rs 20,000`).toBe("20000");
    }
    // 195 (non-resident) is intentionally NOT a flat-rate row (rate is per Act/DTAA with Form 15CA/CB).
    expect(TDS_SECTIONS.find((s) => s.code === "195"), "195 is not a flat-rate section").toBeUndefined();
  });
});

describe("CA review Q33 — EPF ceiling is effective-dated (recorded; engine cutover pending EPFO confirmation)", () => {
  it("resolves Rs 15,000 up to Aug 2026 and Rs 25,000 from Sep 2026", () => {
    expect(pfWageCeiling("2026-08")).toBe("15000");
    expect(pfWageCeiling("2026-09")).toBe("25000");
    expect(pfWageCeiling("2027-04")).toBe("25000");
  });
});

describe("CA review Q34 — West Bengal PT revised from 1 Oct 2026", () => {
  const wb = (gross: number, period: string) => professionalTax("19", "male", gross, 6, period);
  it("uses the old schedule up to Sep 2026 and the new schedule from Oct 2026", () => {
    expect(professionalTaxStatus("19", "2026-10"), "WB is a levied state").toBe("levied");
    // Rs 25,000 salary: old schedule Rs 130, new schedule Rs 100 (20,001-30,000 band).
    expect(wb(25000, "2026-09"), "old WB slab").toBe("130.00");
    expect(wb(25000, "2026-10"), "new WB slab (1 Oct 2026)").toBe("100.00");
    // Top band Rs 208 above Rs 1,00,000 under the new schedule.
    expect(wb(150000, "2026-10")).toBe("208.00");
  });
});
