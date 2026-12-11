import { describe, expect, it } from "vitest";
import {
  ACT_2025_SECTIONS, LUXURY_GOODS, luxuryTcsBase, sectionOn, statuteSection, tcsOn, tcsSection, tcsSectionEffective, tdsDeductionDate, tdsOn, tdsSection,
} from "../src/tds.js";
import { computeInterest, computeItcInterest, GST_INTEREST_RATES, GST_LATE_FEE_RULES, gstLateFee } from "../src/gstr3b-details.js";

// Owner and CA decisions of 8 December 2026 (pending the CA's sign-off): CA-007, CA-006, the Income-tax Act 2025 mapping, CA-003 and CA-013.
const sec = (code: string) => tdsSection(code)!;
const h = (igst = "0", cgst = "0", sgst = "0", cess = "0") => ({ igst, cgst, sgst, cess });

describe("CA-007: thresholds are effective-dated, chosen by the date tax is deducted", () => {
  it("194H: Rs 15,000 a year before 1 April 2025, Rs 20,000 from it", () => {
    expect(sectionOn(sec("194H"), "2025-03-31").annualLimit).toBe("15000");
    expect(sectionOn(sec("194H"), "2025-04-01").annualLimit).toBe("20000");
    expect(tdsOn(sec("194H"), { base: "17000", individual: false, hasPan: true, date: "2025-03-31" })).toMatchObject({ taxableBase: "17000.00", tds: "340.00" });
    expect(tdsOn(sec("194H"), { base: "17000", individual: false, hasPan: true, date: "2025-04-01" }).tds).toBe("0.00");
  });
  it("194J: Rs 30,000 a year before 1 April 2025, Rs 50,000 from it, for both technical and professional fees", () => {
    for (const code of ["194J(a)", "194J(b)"]) {
      expect(sectionOn(sec(code), "2025-03-31").annualLimit, code).toBe("30000");
      expect(sectionOn(sec(code), "2025-04-01").annualLimit, code).toBe("50000");
    }
    expect(tdsOn(sec("194J(b)"), { base: "40000", individual: true, hasPan: true, date: "2024-10-10" })).toMatchObject({ taxableBase: "40000.00", tds: "4000.00" });
    expect(tdsOn(sec("194J(b)"), { base: "40000", individual: true, hasPan: true, date: "2025-10-10" }).tds).toBe("0.00");
    // A director's fee keeps its nil threshold throughout.
    expect(sectionOn(sec("194J(dir)"), "2024-10-10").annualLimit).toBe("0");
  });
  it("194-I: Rs 2,40,000 a year before 1 April 2025, Rs 50,000 a month (or part of a month) from it", () => {
    expect(sectionOn(sec("194I(b)"), "2025-03-31").annualLimit).toBe("240000");
    expect(sectionOn(sec("194I(b)"), "2025-03-31").monthlyLimit).toBeUndefined();
    expect(sectionOn(sec("194I(b)"), "2025-04-01")).toMatchObject({ monthlyLimit: "50000" });
  });
  it("the date of deduction is the earlier of the credit date and the payment date", () => {
    expect(tdsDeductionDate({ creditDate: "2025-03-20", paymentDate: "2025-04-05" })).toBe("2025-03-20");
    expect(tdsDeductionDate({ creditDate: "2025-04-05", paymentDate: "2025-03-20" })).toBe("2025-03-20");
    expect(tdsDeductionDate({ paymentDate: "2025-04-05" })).toBe("2025-04-05");
    expect(tdsDeductionDate({})).toBeUndefined();
  });
  it("tdsOn picks the rule in force on the earlier of credit and payment", () => {
    // Commission of 17,000 credited on 20 March 2025 and paid on 5 April 2025: the 15,000 limit applies, so tax is due.
    const paid = { base: "17000", individual: false, hasPan: true, date: "2025-04-05" };
    expect(tdsOn(sec("194H"), paid).tds).toBe("0.00");
    expect(tdsOn(sec("194H"), { ...paid, creditDate: "2025-03-20" }).tds).toBe("340.00");
    expect(tdsOn(sec("194H"), { ...paid, creditDate: "2025-04-10" }).tds).toBe("0.00");
  });
});

describe("CA-006: 194-I(b) rent over Rs 50,000 for a month or part of a month", () => {
  const rent = (code: string, base: string, rentalMonths = 1) => tdsOn(sec(code), { base, rentalMonths, individual: false, hasPan: true, date: "2025-06-10" });
  it("land, building and furniture at 10%; plant and machinery at 2%", () => {
    expect(rent("194I(b)", "50000").tds).toBe("0.00");
    expect(rent("194I(b)", "50001")).toMatchObject({ rate: "10.00", tds: "5000.00" });
    expect(rent("194I(a)", "50001")).toMatchObject({ rate: "2.00", tds: "1000.00" });
  });
  it("a part of a month counts as a whole month: the limit is not prorated", () => {
    expect(rent("194I(b)", "40000", 1).tds).toBe("0.00");
    expect(rent("194I(b)", "100001", 2).tds).toBe("10000.00");
  });
});

describe("Income-tax Act, 2025: the section in force on the transaction date", () => {
  it("maps only the sections the decision sheet names", () => {
    expect(ACT_2025_SECTIONS).toEqual({ "194I(a)": "393(1)", "194I(b)": "393(1)", "206C(1F) luxury": "394(1) Sl. No. 6" });
  });
  it("shows the 1961 section up to 31 March 2026 and the 2025 Act's from 1 April 2026", () => {
    expect(statuteSection("194I(b)", "2026-03-31")).toEqual({ code: "194I(b)", label: "194I(b)", act: "1961", mappingPending: false });
    expect(statuteSection("194I(b)", "2026-04-01")).toEqual({ code: "194I(b)", label: "393(1)", act: "2025", mappingPending: false });
    expect(statuteSection("194I(a)", "2026-04-01").label).toBe("393(1)");
    expect(statuteSection("206C(1F) luxury", "2026-03-31").label).toBe("206C(1F) luxury");
    expect(statuteSection("206C(1F) luxury", "2026-04-01")).toMatchObject({ label: "394(1) Sl. No. 6", act: "2025" });
  });
  it("keeps the internal code and flags the mapping as pending for every other section", () => {
    expect(statuteSection("194C", "2026-06-01")).toEqual({ code: "194C", label: "194C", act: "1961", mappingPending: true });
    expect(statuteSection("206C(1) scrap", "2026-06-01")).toMatchObject({ label: "206C(1) scrap", mappingPending: true });
    expect(statuteSection("194C", "2026-03-31").mappingPending).toBe(false);
  });
});

describe("CA-003: TCS on notified luxury goods under 206C(1F)", () => {
  const lux = tcsSection("206C(1F) luxury")!;
  const watch = (value: string, qty = "1") => ({ luxuryGoods: "wristwatch", qty, value });
  it("lists the ten goods of Notification 36/2025", () => {
    expect(LUXURY_GOODS).toHaveLength(10);
  });
  it("is in force from 22 April 2025", () => {
    expect(tcsSectionEffective(lux, "2025-04-21")).toBe(false);
    expect(tcsSectionEffective(lux, "2025-04-22")).toBe(true);
  });
  it("collects nothing at or below Rs 10 lakh, and 1% of the whole value above it", () => {
    expect(luxuryTcsBase([watch("1000000")], "per_item").base).toBe("0.00");
    const over = luxuryTcsBase([watch("1000001")], "per_item");
    expect(over).toEqual({ base: "1000001.00", lines: [0] });
    expect(tcsOn(lux, { base: over.base, hasPan: true, date: "2025-06-01" })).toMatchObject({ rate: "1.00", tcs: "10000.00" });
  });
  it("per item tests each piece; per invoice tests the luxury goods on the bill together", () => {
    const bill = [watch("1200000", "2"), { luxuryGoods: "handbag", qty: "1", value: "500000" }, { luxuryGoods: null, qty: "1", value: "900000" }];
    expect(luxuryTcsBase(bill, "per_item").base, "two watches at 6 lakh each, a 5 lakh bag").toBe("0.00");
    expect(luxuryTcsBase(bill, "per_invoice"), "17 lakh of luxury goods on the bill; the ordinary line is left out").toEqual({ base: "1700000.00", lines: [0, 1] });
    expect(luxuryTcsBase([watch("2400000", "2"), { luxuryGoods: "shoes", qty: "1", value: "50000" }], "per_item")).toEqual({ base: "2400000.00", lines: [0] });
  });
});

describe("CA-013: GST interest and late fees", () => {
  const period = { period: "062026", dueOn: "2026-07-20", offsetOn: "2026-07-30", netCashLiability: h("36500"), minimumCashBalance: h() };
  it("s.50(1): 18% a year, only on the tax paid in cash", () => {
    expect(GST_INTEREST_RATES).toEqual({ "50(1)": "18", "50(3)": "18" });
    const r = computeInterest([{ ...period, annualRate: "18" }]);
    expect(r.computed.igst).toBe("180.00");
    expect(r.rows[0]).toMatchObject({ annualRate: "18", typedRateIgnored: false });
  });
  it("s.50(1): a typed rate other than 18% is set aside, not used", () => {
    const r = computeInterest([{ ...period, annualRate: "24" }]);
    expect(r.computed.igst).toBe("180.00");
    expect(r.rows[0]).toMatchObject({ annualRate: "18", typedRateIgnored: true });
    expect(computeInterest([{ ...period }]).computed.igst, "no rate typed").toBe("180.00");
  });
  it("s.50(3): 18% only on credit wrongly taken AND used, from use to reversal", () => {
    const row = { utilisedOn: "2026-05-01", reversedOn: "2026-05-11" };
    expect(computeItcInterest([{ ...row, wronglyAvailed: h("73000"), utilised: h() }]).computed.igst, "taken but not used").toBe("0.00");
    expect(computeItcInterest([{ ...row, wronglyAvailed: h("73000"), utilised: h("36500") }]).computed.igst, "used in part").toBe("180.00");
    expect(computeItcInterest([{ ...row, wronglyAvailed: h("36500"), utilised: h("73000") }]).computed.igst, "use beyond the wrong credit is not counted").toBe("180.00");
    expect(() => computeItcInterest([{ ...row, reversedOn: "2026-02-30", wronglyAvailed: h("1"), utilised: h("1") }])).toThrow("invalid_interest_date");
  });
  it("s.47: a daily fee up to a cap by turnover, split between CGST and SGST", () => {
    const due = { period: "062026", dueOn: "2026-07-20" };
    expect(gstLateFee({ ...due, filedOn: "2026-07-20", nil: false, aato: "10000000" })).toMatchObject({ days: 0, total: "0.00" });
    expect(gstLateFee({ ...due, filedOn: "2026-07-30", nil: false, aato: "10000000" })).toEqual({ days: 10, perDay: "50", cap: "2000", total: "500.00", cgst: "250.00", sgst: "250.00" });
    expect(gstLateFee({ ...due, filedOn: "2026-12-31", nil: false, aato: "10000000" }).total, "capped at 2,000 up to 1.5 crore").toBe("2000.00");
    expect(gstLateFee({ ...due, filedOn: "2026-12-31", nil: false, aato: "40000000" }).total, "5,000 up to 5 crore").toBe("5000.00");
    expect(gstLateFee({ ...due, filedOn: "2027-03-31", nil: false, aato: "60000000" }).total, "10,000 above 5 crore (254 days x 50 = 12,700)").toBe("10000.00");
    expect(gstLateFee({ ...due, filedOn: "2026-07-30", nil: true, aato: "60000000" })).toMatchObject({ perDay: "20", total: "200.00" });
    expect(gstLateFee({ ...due, filedOn: "2026-12-31", nil: true, aato: "60000000" }).total, "nil return capped at 500").toBe("500.00");
  });
  it("the daily rate and caps are data: a different table changes the fee", () => {
    const rules = [{ ...GST_LATE_FEE_RULES[0]!, perDay: "100" }];
    expect(gstLateFee({ period: "062026", dueOn: "2026-07-20", filedOn: "2026-07-25", nil: false, aato: "1" }, rules).total).toBe("500.00");
    expect(() => gstLateFee({ period: "052021", dueOn: "2021-06-20", filedOn: "2021-06-25", nil: false, aato: "1" })).toThrow("late_fee_rule_not_found");
  });
});
