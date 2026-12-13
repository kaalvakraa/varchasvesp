import { describe, expect, it } from "vitest";
import { TDS_SECTIONS, tcsSection, tcsSectionEffective, tdsOn, tdsSection, tdsSectionEffective, sectionOn } from "../src/tds.js";
import { pfContribution, pfWageCeiling, professionalTax, professionalTaxStatus } from "../src/payroll.js";
import { ASSET_CLASS_PRESETS } from "../src/depreciation.js";
import { slabAmbiguous, slabRate, slabRateInclusive } from "../src/slab.js";
import { gstRatesInForce } from "../src/gst.js";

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

describe("CA review Q27 — missing TDS sections added, mapped to s.393, and date-gated", () => {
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

  it("every section maps to its Income-tax Act 2025 section-393 reference (for returns from 1 Apr 2026)", () => {
    for (const s of TDS_SECTIONS) expect(s.newRef, `${s.code} has a s.393 ref`).toMatch(/^393/);
    expect(tdsSection("194T")!.newRef, "CA answers of 9 Dec: 393(3) Sl. No. 7").toBe("393(3) Sl.7");
    expect(tdsSection("194Q")!.newRef).toBe("393(1) Sl.8(ii)");
  });

  it("194T is not in force before 1 Apr 2025 (date-gated)", () => {
    const s = tdsSection("194T")!;
    expect(tdsSectionEffective(s, "2025-03-31"), "not before its introduction").toBe(false);
    expect(tdsSectionEffective(s, "2025-04-01"), "in force from 1 Apr 2025").toBe(true);
    expect(tdsSectionEffective(tdsSection("194C")!, "2020-01-01"), "base sections always in force").toBe(true);
  });

  it("tdsOn deducts nothing for a section not yet introduced on the payment date", () => {
    const s = tdsSection("194T")!;
    expect(tdsOn(s, { base: "50000", individual: true, hasPan: true, date: "2025-03-31" }).tds, "194T before 1 Apr 2025").toBe("0.00");
    expect(Number(tdsOn(s, { base: "50000", individual: true, hasPan: true, date: "2025-06-01" }).tds), "194T after").toBeGreaterThan(0);
  });
});

describe("CA review Q28 — catch-up TDS once the annual limit is crossed (already in tdsOn)", () => {
  it("taxes the whole aggregate, including earlier untaxed payments, on the crossing payment", () => {
    const s = tdsSection("194C")!; // annual limit Rs 1,00,000, 2% for a company
    // CA example: 25,000 + 25,000 + 28,000 earlier (none over the Rs 30k single limit, none taxed), then 27,000 crosses Rs 1,00,000 (aggregate 1,05,000).
    const r = tdsOn(s, { base: "27000", priorBase: "78000", priorTaxedBase: "0", individual: false, hasPan: true, date: "2026-12-01" });
    expect(r.taxableBase, "whole Rs 1,05,000 taxed on crossing").toBe("105000.00");
    expect(r.tds, "2% of Rs 1,05,000").toBe("2100.00");
  });
});

describe("CA review Q31 — TCS on notified luxury goods over Rs 10 lakh (1%)", () => {
  it("exists at 1%, maps to s.394, and is not in force before 22 Apr 2025", () => {
    const s = tcsSection("206C(1F) luxury")!;
    expect(s, "luxury TCS row present").toBeTruthy();
    expect(s.rate).toBe("1");
    expect(s.newRef).toMatch(/^394/);
    expect(tcsSectionEffective(s, "2025-04-21"), "not before 22 Apr 2025").toBe(false);
    expect(tcsSectionEffective(s, "2025-04-22"), "in force from 22 Apr 2025").toBe(true);
  });
});

describe("CA review Q18 — apparel/footwear GST value-slab (already correct in slab.ts)", () => {
  const SEP = "2025-09-22";
  it("apparel: 5% up to Rs 2,500/piece, 18% above, from 22 Sep 2025 (12% before)", () => {
    expect(slabRate("apparel", "2025-09-21", "2000"), "old slab, <=1000? no -> 12%").toBe("12");
    expect(slabRate("apparel", SEP, "2500"), "at threshold -> 5%").toBe("5");
    expect(slabRate("apparel", SEP, "2501"), "above -> 18%").toBe("18");
    expect(slabRate("footwear", SEP, "3000"), "footwear above Rs 2,500 -> 18%").toBe("18");
  });
  it("inclusive MRP grey band (Rs 2,625-2,950) takes the conservative 18%", () => {
    // Rs 2,800 inclusive: worked back at 5% = 2,666.67 > 2,500 -> 18%.
    expect(slabRateInclusive("apparel", SEP, "2800")).toBe("18");
    expect(slabAmbiguous("apparel", SEP, "2800"), "flagged as a grey-band price").toBe(true);
    // Rs 2,500 inclusive is unambiguously 5%.
    expect(slabAmbiguous("apparel", SEP, "2500")).toBe(false);
  });
  it("the new-document rate pick-list drops 12%/28% from 22 Sep 2025 and adds 40%", () => {
    const now = gstRatesInForce("2025-09-22");
    expect(now).not.toContain("12");
    expect(now).not.toContain("28");
    expect(now).toContain("40");
    expect(now).toContain("18");
    const before = gstRatesInForce("2025-09-21");
    expect(before).toContain("12");
    expect(before).toContain("28");
    expect(before).not.toContain("40");
  });
});

describe("CA review Q38 — electrical installations are in the 10% furniture-and-fittings IT block", () => {
  it("electrical is 10%, not 15%", () => {
    const e = ASSET_CLASS_PRESETS.find((a) => a.key === "electrical")!;
    expect(e.itRate).toBe(10);
    expect(e.itBlock).toBe("furniture");
  });
});

describe("CA review Q33 — EPF ceiling effective-dated from 17 Sep 2026 (owner decision CA-008, 8 Dec 2026)", () => {
  it("resolves Rs 15,000 through Aug 2026, a day-weighted ceiling in Sep 2026 and Rs 25,000 from Oct 2026", () => {
    expect(pfWageCeiling("2026-08")).toBe("15000.00");
    expect(pfWageCeiling("2026-09"), "16 days at Rs 15,000 and 14 at Rs 25,000").toBe("19666.67");
    expect(pfWageCeiling("2026-10"), "first full wage month on the new ceiling").toBe("25000.00");
    expect(pfWageCeiling("2027-04")).toBe("25000.00");
  });

  it("a Rs 30,000 PF-wage caps at Rs 19,666.67 in Sep 2026 and Rs 25,000 from Oct 2026", () => {
    const setup = { member: true, epsEligible: true, onActualWages: false };
    const sep = pfContribution("30000", setup, pfWageCeiling("2026-09"));
    expect(sep.epfWages, "capped at the day-weighted ceiling").toBe("19666.67");
    expect(sep.employee, "12% of Rs 19,666.67").toBe("2360.00");
    const oct = pfContribution("30000", setup, pfWageCeiling("2026-10"));
    expect(oct.epfWages, "capped at the new ceiling").toBe("25000.00");
    expect(oct.employee, "12% of Rs 25,000").toBe("3000.00");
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
