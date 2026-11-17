import { describe, expect, it } from "vitest";
import { cardFreight, freightGst, suggestFreight, type RateCard } from "../src/freightrates.js";

const card = (over: Partial<RateCard>): RateCard => ({
  id: "c", transporter: "Fast Lines", zone: null, basis: "kg", minQty: "0", maxQty: null, rate: "10", minCharge: "0", gstRate: "5", validFrom: null, validTo: null, archived: false, ...over,
});
const q = { transporter: "fast lines", destination: "Mumbai", weightKg: "20", packages: 4, date: "2026-11-16" };

describe("what a rate card charges", () => {
  it("prices per kg, per carton and flat, with a minimum charge", () => {
    expect(cardFreight(card({}), q)).toBe("200.00");
    expect(cardFreight(card({ basis: "carton", rate: "40" }), q)).toBe("160.00");
    expect(cardFreight(card({ basis: "flat", rate: "350" }), q)).toBe("350.00");
    expect(cardFreight(card({ rate: "1", minCharge: "75" }), q)).toBe("75.00");
  });
  it("cannot price by kg without a weight, or by carton without cartons", () => {
    expect(cardFreight(card({}), { weightKg: null, packages: 3 })).toBeNull();
    expect(cardFreight(card({ basis: "carton" }), { weightKg: "5", packages: 0 })).toBeNull();
    expect(cardFreight(card({ basis: "flat", rate: "99" }), { weightKg: null, packages: 0 })).toBe("99.00");
  });
});

describe("which card fits", () => {
  it("matches the transporter without regard to case, and prefers the destination's card to a general one", () => {
    const general = card({ id: "general", rate: "20" });
    const mumbai = card({ id: "mumbai", zone: "Mumbai", rate: "12" });
    expect(suggestFreight([general, mumbai], q)).toMatchObject({ card: { id: "mumbai" }, freight: "240.00", zoneMatched: true });
    expect(suggestFreight([general, mumbai], { ...q, destination: "Pune" })).toMatchObject({ card: { id: "general" }, freight: "400.00", zoneMatched: false });
    expect(suggestFreight([general], { ...q, transporter: "Someone Else" })).toBeNull();
  });
  it("respects the band, the dates and archiving, and takes the narrower band", () => {
    const small = card({ id: "small", maxQty: "50", rate: "10" });
    const big = card({ id: "big", minQty: "50", rate: "8" });
    expect(suggestFreight([small, big], { ...q, weightKg: "30" })!.card.id).toBe("small");
    expect(suggestFreight([small, big], { ...q, weightKg: "80" })!.card.id).toBe("big");
    expect(suggestFreight([card({ validTo: "2026-10-31" })], q)).toBeNull();
    expect(suggestFreight([card({ validFrom: "2026-12-01" })], q)).toBeNull();
    expect(suggestFreight([card({ archived: true })], q)).toBeNull();
    const overlap = [card({ id: "old", validFrom: "2026-01-01", minQty: "10", rate: "9" }), card({ id: "new", validFrom: "2026-06-01", minQty: "10", rate: "11" })];
    expect(suggestFreight(overlap, q)!.card.id).toBe("new");
  });
});

describe("GST on freight", () => {
  it("splits into CGST and SGST inside the state, and IGST outside it, always adding up to the tax", () => {
    expect(freightGst("240", "5", "27", "27")).toEqual({ cgst: "6.00", sgst: "6.00", igst: "0.00", total: "12.00", intra: true });
    expect(freightGst("1000", "18", "24", "27")).toEqual({ cgst: "0.00", sgst: "0.00", igst: "180.00", total: "180.00", intra: false });
    // An odd paisa goes to the second half, so the halves still add up.
    const odd = freightGst("10.10", "5", "27", "27");
    expect(odd.total).toBe("0.51");
    expect((Number(odd.cgst) + Number(odd.sgst)).toFixed(2)).toBe("0.51");
  });
  it("takes a transporter with no state as inside the state, and no rate as no tax", () => {
    expect(freightGst("100", "12", null, "27")).toMatchObject({ intra: true, total: "12.00" });
    expect(freightGst("100", "0", "24", "27")).toMatchObject({ total: "0.00", igst: "0.00" });
  });
});
