import { describe, expect, it } from "vitest";
import { LUXURY_GOODS, LUXURY_TCS_THRESHOLD, luxuryTcsBase, sectionOn, tcsOn, tcsSection, tcsSectionEffective, tdsSection } from "../src/tds.js";
import { ESI, esiCovered, pfWageCeilingOn, professionalTax } from "../src/payroll.js";

// TESTER-008: statute-sourced fixtures. Each expected value below comes from the source named in the comment above it, as recorded on the owner/CA
// decision sheet of 8 December 2026 ("Sources checked"), not from the code's own tables. A change to the code that drifts from the source fails here.
// The figures are pending the CA's sign-off, as the sheet says.

describe("CBDT Notification No. 36/2025, S.O. 1825(E), 22 April 2025 (s.206C(1F), luxury goods)", () => {
  // Source: the notification lists ten goods: wrist watch; art piece (antiques, painting, sculpture); collectibles (coins, stamps); yacht, rowing boat,
  // canoe, helicopter; sunglasses; bag (handbag, purse); shoes; sportswear and equipment (golf kit, ski-wear); home theatre system; horse for racing or polo.
  it("notifies exactly ten goods", () => {
    expect([...LUXURY_GOODS].sort()).toEqual(["art_antique", "collectible", "handbag", "home_theatre", "racing_polo_horse", "shoes", "sportswear_equipment", "sunglasses", "wristwatch", "yacht_helicopter"]);
  });
  // Source: in force from the date of the notification, 22 April 2025.
  it("applies from 22 April 2025", () => {
    const s = tcsSection("206C(1F) luxury")!;
    expect(tcsSectionEffective(s, "2025-04-21")).toBe(false);
    expect(tcsSectionEffective(s, "2025-04-22")).toBe(true);
  });
  // Source: s.206C(1F) "of the value exceeding ten lakh rupees", 1% of the sale consideration (the whole value, not the excess).
  it("collects 1% of the whole value once it exceeds Rs 10 lakh, and nothing at Rs 10 lakh", () => {
    expect(LUXURY_TCS_THRESHOLD).toBe("1000000");
    const at = (value: string) => luxuryTcsBase([{ luxuryGoods: "wristwatch", qty: "1", value }], "per_item").base;
    expect(at("1000000")).toBe("0.00");
    expect(tcsOn(tcsSection("206C(1F) luxury")!, { base: at("1500000"), hasPan: true, date: "2025-05-01" }).tcs).toBe("15000.00");
  });
});

describe("Finance Act, 2025, ss.63-65: TDS thresholds from 1 April 2025", () => {
  // Source: s.194H threshold Rs 15,000 a year, raised to Rs 20,000 from 1 April 2025.
  it("194H: Rs 15,000, then Rs 20,000", () => {
    expect(sectionOn(tdsSection("194H")!, "2025-03-31").annualLimit).toBe("15000");
    expect(sectionOn(tdsSection("194H")!, "2025-04-01").annualLimit).toBe("20000");
  });
  // Source: s.194J threshold Rs 30,000 a year, raised to Rs 50,000 from 1 April 2025.
  it("194J: Rs 30,000, then Rs 50,000", () => {
    expect(sectionOn(tdsSection("194J(b)")!, "2025-03-31").annualLimit).toBe("30000");
    expect(sectionOn(tdsSection("194J(b)")!, "2025-04-01").annualLimit).toBe("50000");
  });
  // Source: s.194-I threshold Rs 2,40,000 a year, replaced by Rs 50,000 for a month or part of a month from 1 April 2025; rates 2% (plant and
  // machinery) and 10% (land, building, furniture).
  it("194-I: Rs 2,40,000 a year, then Rs 50,000 a month; 2% and 10%", () => {
    expect(sectionOn(tdsSection("194I(b)")!, "2025-03-31").annualLimit).toBe("240000");
    expect(sectionOn(tdsSection("194I(b)")!, "2025-04-01").monthlyLimit).toBe("50000");
    expect(sectionOn(tdsSection("194I(a)")!, "2025-04-01").monthlyLimit).toBe("50000");
    expect(tdsSection("194I(a)")!.rateOther).toBe("2");
    expect(tdsSection("194I(b)")!.rateOther).toBe("10");
  });
});

describe("MoLE S.O. 5109(E), 17 September 2026: EPF wage ceiling", () => {
  // Source: the wage ceiling is raised from Rs 15,000 to Rs 25,000 a month with effect from 17 September 2026.
  it("is Rs 15,000 on 16 September 2026 and Rs 25,000 from 17 September 2026", () => {
    expect(Number(pfWageCeilingOn("2026-09-16"))).toBe(15000);
    expect(Number(pfWageCeilingOn("2026-09-17"))).toBe(25000);
  });
});

describe("S.O. 6339(E): ESI wage ceiling", () => {
  // Source: coverage up to Rs 21,000 a month (Rs 25,000 for a person with a disability).
  it("covers wages up to Rs 21,000, and Rs 25,000 for a person with a disability", () => {
    expect(ESI.wageCeiling).toBe("21000");
    expect(esiCovered("21000")).toBe(true);
    expect(esiCovered("21000.01")).toBe(false);
    expect(esiCovered("25000", true)).toBe(true);
    expect(esiCovered("25000.01", true)).toBe(false);
  });
});

describe("Gujarat Finance Department notification GHN-35-PFT-2022, 8 April 2022 (effective 1 April 2022): professional tax", () => {
  // Source: salary up to Rs 12,000 a month pays nil; above Rs 12,000 pays Rs 200 a month.
  it("is nil up to Rs 12,000 a month and Rs 200 above it", () => {
    expect(professionalTax("24", "male", "12000", 6, "2026-06")).toBe("0.00");
    expect(professionalTax("24", "male", "12001", 6, "2026-06")).toBe("200.00");
  });
});
