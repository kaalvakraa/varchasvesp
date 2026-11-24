import { describe, expect, it } from "vitest";
import { tdsOn, tdsSection, tcsOn, tcsSection } from "../src/tds.js";

describe("statutory remediation R22 R24 R25", () => {
  it.each(["194I(a)", "194I(b)"])("applies the monthly rent threshold to %s from 1 April 2025", (code) => {
    const rule = tdsSection(code)!;
    const input = { base: "60000", hasPan: true, individual: false };
    expect(tdsOn(rule, { ...input, date: "2025-03-31" }).tds).toBe("0.00");
    expect(tdsOn(rule, { ...input, date: "2025-04-01" }).taxableBase).toBe("60000.00");
    expect(tdsOn(rule, { ...input, base: "50000", date: "2025-04-01" }).tds).toBe("0.00");
  });
  it("does not treat an unchecked no-PAN flag as statutory eligibility", () => {
    const exception = { authority: "User supplied", reference: "unchecked", validFrom: "2025-04-01", validTo: "2027-03-31", rate: "0", allowsNoPan: true };
    expect(tdsOn(tdsSection("194C")!, { base: "100000", hasPan: false, individual: false, date: "2026-06-01", exception })).toMatchObject({ rate: "20.00", exceptionApplied: false });
    expect(tcsOn(tcsSection("206C(1) scrap")!, { base: "100000", hasPan: false, date: "2026-06-01", exception })).toMatchObject({ rate: "5.00", exceptionApplied: false });
  });
  it("uses the prescribed TDS rate rather than twice it for the no-PAN comparison", () => {
    const rule = { ...tdsSection("194C")!, rateOther: "15" };
    expect(tdsOn(rule, { base: "100000", hasPan: false, individual: false }).rate).toBe("20.00");
    expect(tdsOn(rule, { base: "100000", hasPan: false, individual: false, ratesInForce: "25" }).rate).toBe("25.00");
  });
  it("caps no-PAN TCS at twenty percent from July 2023", () => {
    const rule = { ...tcsSection("206C(1) scrap")!, rate: "15", versions: [] };
    expect(tcsOn(rule, { base: "100000", hasPan: false, date: "2023-06-30" }).rate).toBe("30.00");
    expect(tcsOn(rule, { base: "100000", hasPan: false, date: "2023-07-01" }).rate).toBe("20.00");
  });
  it("rejects withdrawn 206C(1H) for current dates but retains historical calculation", () => {
    const rule = tcsSection("206C(1H)")!;
    expect(tcsOn(rule, { base: "100000", hasPan: true, date: "2025-03-31" }).tcs).toBe("100.00");
    expect(() => tcsOn(rule, { base: "100000", hasPan: true, date: "2025-04-01" })).toThrow("section_not_effective");
    expect(() => tcsOn(rule, { base: "100000", hasPan: true })).toThrow("section_not_effective");
  });
  it("applies the timber rate amendment from April 2025", () => {
    const rule = tcsSection("206C(1) timber")!;
    expect(tcsOn(rule, { base: "100000", hasPan: true, date: "2025-03-31" }).rate).toBe("2.50");
    expect(tcsOn(rule, { base: "100000", hasPan: true, date: "2025-04-01" }).rate).toBe("2.00");
  });
});
