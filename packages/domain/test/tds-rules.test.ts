import { describe, expect, it } from "vitest";
import { sectionOn, tcsOn, tcsRateOn, tcsSection, tdsOn, tdsSection, type RateException } from "../src/tds.js";

const sec = (c: string) => tdsSection(c)!;
const today = "2026-06-10";
const rent = (over: Partial<Parameters<typeof tdsOn>[1]> = {}) => tdsOn(sec("194I(b)"), { base: "100000", individual: false, hasPan: true, date: today, ...over });

describe("rent: from 1 April 2026 the test is each month's rent, not the year's total", () => {
  it("taxes one month's rent of 100000 at 10%", () => {
    expect(rent()).toMatchObject({ rate: "10.00", taxableBase: "100000.00", tds: "10000.00" });
  });
  it("takes nothing at exactly 50000 a month and tax on the whole rent just above it", () => {
    expect(rent({ base: "50000" }).tds).toBe("0.00");
    expect(rent({ base: "50001" })).toMatchObject({ taxableBase: "50001.00", tds: "5000.00" });
  });
  it("adds instalments paid for the same month, and does not tax the same rent twice", () => {
    expect(rent({ base: "30000" }).tds).toBe("0.00");
    expect(rent({ base: "30000", periodBase: "30000" })).toMatchObject({ taxableBase: "60000.00", tds: "6000.00" });
    expect(rent({ base: "10000", periodBase: "60000", periodTaxedBase: "60000" })).toMatchObject({ taxableBase: "10000.00", tds: "1000.00" });
  });
  it("tests a payment that covers several months against that many months, and counts a part of a month as a month", () => {
    expect(rent({ base: "150000", rentalMonths: 3 }).tds).toBe("0.00");
    expect(rent({ base: "160000", rentalMonths: 3 }).tds).toBe("16000.00");
    expect(rent({ base: "30000", rentalMonths: 1 }).tds).toBe("0.00");      // ten days of a month is still a month: the limit is not prorated
  });
  it("keeps the earlier rules for earlier dates: Rs 6 lakh a year in 2025-26 and Rs 2.4 lakh a year before", () => {
    expect(rent({ date: "2026-03-31", base: "100000" }).tds).toBe("0.00");
    expect(rent({ date: "2026-03-31", base: "100000", priorBase: "550000" }).tds).toBe("65000.00");
    expect(rent({ date: "2025-03-31", base: "100000", priorBase: "150000" }).tds).toBe("25000.00");
    expect(sectionOn(sec("194I(b)"), "2026-03-31").monthlyLimit).toBeUndefined();
    expect(sectionOn(sec("194I(b)"), "2026-04-01").monthlyLimit).toBe("50000");
  });
  it("leaves plant and machinery rent on the yearly limit and its own 2% rate", () => {
    expect(tdsOn(sec("194I(a)"), { base: "100000", individual: false, hasPan: true, date: today }).tds).toBe("0.00");
    expect(tdsOn(sec("194I(a)"), { base: "100000", priorBase: "550000", individual: false, hasPan: true, date: today }).tds).toBe("13000.00");
  });
});

describe("a director's fees are separate from professional fees", () => {
  it("taxes a director's fee of 40000 from the first rupee, and an ordinary professional fee of 40000 not at all", () => {
    expect(tdsOn(sec("194J(dir)"), { base: "40000", individual: true, hasPan: true, date: today })).toMatchObject({ rate: "10.00", tds: "4000.00" });
    expect(tdsOn(sec("194J(b)"), { base: "40000", individual: true, hasPan: true, date: today }).tds).toBe("0.00");
    expect(tdsOn(sec("194J(b)"), { base: "60000", individual: true, hasPan: true, date: today }).tds).toBe("6000.00");
  });
});

describe("no PAN, typed rates and exceptions", () => {
  const contractor = (over: Partial<Parameters<typeof tdsOn>[1]> = {}) => tdsOn(sec("194C"), { base: "100000", individual: false, hasPan: false, date: today, ...over });
  const exception = (over: Partial<RateException> = {}): RateException => ({ authority: "Assessing Officer", reference: "LDC/2026/0042", validFrom: "2026-04-01", validTo: "2027-03-31", rate: "0.5", ...over });

  it("applies the higher rate to a payee with no PAN even when a low rate was typed in", () => {
    expect(contractor()).toMatchObject({ rate: "20.00", tds: "20000.00", noPan: true });
    expect(contractor({ rateOverride: "1" })).toMatchObject({ rate: "20.00", tds: "20000.00", overrideIgnored: "no_pan" });
  });
  it("keeps the section's own no-PAN rate where it has one", () => {
    expect(tdsOn(sec("194Q"), { base: "6000000", individual: false, hasPan: false, date: today })).toMatchObject({ rate: "5.00", tds: "50000.00" });
  });
  it("with a PAN, honours a typed rate that is at least the prescribed one and sets aside one that is lower", () => {
    expect(contractor({ hasPan: true, rateOverride: "3" })).toMatchObject({ rate: "3.00", tds: "3000.00", overrideIgnored: null });
    expect(contractor({ hasPan: true, rateOverride: "0.5" })).toMatchObject({ rate: "2.00", tds: "2000.00", overrideIgnored: "below_statutory" });
  });
  it("takes a lower rate only from an exception with its authority, reference and validity, and only with a PAN unless the exception allows none", () => {
    expect(contractor({ hasPan: true, exception: exception() })).toMatchObject({ rate: "0.50", tds: "500.00", exceptionApplied: true });
    expect(contractor({ hasPan: true, exception: exception({ validTo: "2026-05-31" }) })).toMatchObject({ rate: "2.00", exceptionApplied: false });       // expired
    expect(contractor({ hasPan: true, exception: exception({ validFrom: "2026-07-01" }) })).toMatchObject({ rate: "2.00", exceptionApplied: false });     // not yet valid
    expect(contractor({ hasPan: true, exception: exception({ reference: " " }) })).toMatchObject({ exceptionApplied: false });                            // no evidence
    expect(contractor({ exception: exception() })).toMatchObject({ rate: "20.00", exceptionApplied: false });                                             // no PAN, exception needs one
    expect(contractor({ exception: exception({ allowsNoPan: true, rate: "20" }) })).toMatchObject({ rate: "20.00", exceptionApplied: true });
  });
});

describe("tax collected at source, by the rule in force on the date", () => {
  const scrap = tcsSection("206C(1) scrap")!;
  const timber = tcsSection("206C(1) timber")!;
  const tendu = tcsSection("206C(1) tendu")!;
  it("collects scrap at 1% before 1 April 2026 and 2% from it: 100000 is 1000, then 2000", () => {
    expect(tcsOn(scrap, { base: "100000", hasPan: true, date: "2026-03-31" })).toMatchObject({ rate: "1.00", tcs: "1000.00", noPan: false });
    expect(tcsOn(scrap, { base: "100000", hasPan: true, date: "2026-04-01" })).toMatchObject({ rate: "2.00", tcs: "2000.00" });
  });
  it("moves timber from 2.5% and tendu leaves from 5% to 2% on the same date", () => {
    expect([tcsOn(timber, { base: "100000", hasPan: true, date: "2026-03-31" }).tcs, tcsOn(timber, { base: "100000", hasPan: true, date: "2026-04-01" }).tcs]).toEqual(["2500.00", "2000.00"]);
    expect([tcsOn(tendu, { base: "100000", hasPan: true, date: "2026-03-31" }).tcs, tcsOn(tendu, { base: "100000", hasPan: true, date: "2026-04-01" }).tcs]).toEqual(["5000.00", "2000.00"]);
    expect(tcsRateOn(scrap, "2026-04-01")).toEqual({ rate: "2", noPanRate: "5" });
    expect(tcsRateOn(scrap)).toEqual({ rate: "2", noPanRate: "5" });          // no date: the current rule
  });
  it("collects at the higher of twice the rate and the section's no-PAN rate, and does not let a typed rate go below the prescribed one", () => {
    expect(tcsOn(scrap, { base: "100000", hasPan: false, date: "2026-06-01" })).toMatchObject({ rate: "5.00", tcs: "5000.00", noPan: true });
    expect(tcsOn(scrap, { base: "100000", hasPan: false, date: "2026-06-01", rateOverride: "1" })).toMatchObject({ rate: "5.00", overrideIgnored: "no_pan" });
    expect(tcsOn(scrap, { base: "100000", hasPan: true, date: "2026-06-01", rateOverride: "1" })).toMatchObject({ rate: "2.00", overrideIgnored: "below_statutory" });
    expect(tcsOn(scrap, { base: "12345", hasPan: true, date: "2025-06-01", rateOverride: "2" }).tcs).toBe("247.00");
  });
  it("accepts a valid exception for a lower collection", () => {
    const e: RateException = { authority: "Assessing Officer", reference: "S206C(9)/77", validFrom: "2026-04-01", validTo: "2027-03-31", rate: "0.5" };
    expect(tcsOn(scrap, { base: "100000", hasPan: true, date: "2026-06-01", exception: e })).toMatchObject({ rate: "0.50", tcs: "500.00", exceptionApplied: true });
  });
});
