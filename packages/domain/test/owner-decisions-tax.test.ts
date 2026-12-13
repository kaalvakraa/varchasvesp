import { describe, expect, it } from "vitest";
import {
  ACT_2025_SECTIONS, LUXURY_GOODS, luxuryTcsBase, sectionOn, statuteSection, tcsOn, tcsSection, tcsSectionEffective, tdsDeductionDate, tdsOn, tdsSection, TCS_SECTIONS, TDS_SECTIONS, quarterlyStatement,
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
  it("maps every section the CA answers of 9 Dec 2026 verified against the official s.393/s.394 text", () => {
    expect(ACT_2025_SECTIONS).toMatchObject({
      "194C": "393(1) Sl. No. 6(i)", "194H": "393(1) Sl. No. 1(ii)", "194I(a)": "393(1) Sl. No. 2(ii)", "194I(b)": "393(1) Sl. No. 2(ii)",
      "194J(a)": "393(1) Sl. No. 6(iii)", "194J(b)": "393(1) Sl. No. 6(iii)", "194J(dir)": "393(1) Sl. No. 6(iii)", "194A": "393(1) Sl. No. 5(iii)",
      "194Q": "393(1) Sl. No. 8(ii)", "194R": "393(1) Sl. No. 8(iv)", "194T": "393(3) Sl. No. 7",
      "206C(1) liquor": "394(1) Sl. No. 1", "206C(1) tendu": "394(1) Sl. No. 2", "206C(1) timber": "394(1) Sl. No. 3", "206C(1) scrap": "394(1) Sl. No. 4",
      "206C(1) minerals": "394(1) Sl. No. 5", "206C(1F) luxury": "394(1) Sl. No. 6", "206C(1C)": "394(1) Sl. No. 9",
    });
    expect(ACT_2025_SECTIONS["206C(1H)"]).toBeUndefined(); // omitted from 1 April 2025, no successor
  });
  it("every section in the TDS and TCS tables that can apply on or after 1 April 2026 has a 2025 mapping", () => {
    for (const s of TDS_SECTIONS) expect(statuteSection(s.code, "2026-06-01").mappingPending, s.code).toBe(false);
    for (const s of TCS_SECTIONS.filter((x) => !x.withdrawnFrom)) expect(statuteSection(s.code, "2026-06-01").mappingPending, s.code).toBe(false);
  });
  it("shows the 1961 section up to 31 March 2026 and the 2025 Act's from 1 April 2026", () => {
    expect(statuteSection("194I(b)", "2026-03-31")).toEqual({ code: "194I(b)", label: "194I(b)", act: "1961", mappingPending: false });
    expect(statuteSection("194I(b)", "2026-04-01")).toEqual({ code: "194I(b)", label: "393(1) Sl. No. 2(ii)", act: "2025", mappingPending: false });
    expect(statuteSection("194C", "2026-06-01")).toEqual({ code: "194C", label: "393(1) Sl. No. 6(i)", act: "2025", mappingPending: false });
    expect(statuteSection("206C(1F) luxury", "2026-03-31").label).toBe("206C(1F) luxury");
    expect(statuteSection("206C(1F) luxury", "2026-04-01")).toMatchObject({ label: "394(1) Sl. No. 6", act: "2025" });
  });
  it("flags an unmapped code as pending rather than guessing", () => {
    expect(statuteSection("195", "2026-06-01")).toEqual({ code: "195", label: "195", act: "1961", mappingPending: true });
    expect(statuteSection("194C", "2026-03-31").mappingPending).toBe(false);
  });
});

describe("TCS rates from 1 April 2026 (Finance Act 2026 s.85)", () => {
  // Worked example: a scrap sale of Rs 2,50,000 to a buyer with a PAN.
  const scrap = tcsSection("206C(1) scrap")!;
  it("scrap: 1% up to 31 March 2026, 2% from 1 April 2026", () => {
    expect(tcsOn(scrap, { base: "250000", hasPan: true, date: "2026-03-31" }).tcs).toBe("2500.00");
    expect(tcsOn(scrap, { base: "250000", hasPan: true, date: "2026-04-01" }).tcs).toBe("5000.00");
  });
  it("liquor, tendu and coal, lignite or iron ore move to 2%; 206C(1C) stays 2%", () => {
    expect(tcsOn(tcsSection("206C(1) liquor")!, { base: "100000", hasPan: true, date: "2026-04-01" }).rate).toBe("2.00");
    expect(tcsOn(tcsSection("206C(1) liquor")!, { base: "100000", hasPan: true, date: "2026-03-31" }).rate).toBe("1.00");
    expect(tcsOn(tcsSection("206C(1) tendu")!, { base: "100000", hasPan: true, date: "2026-03-31" }).rate).toBe("5.00");
    expect(tcsOn(tcsSection("206C(1) tendu")!, { base: "100000", hasPan: true, date: "2026-04-01" }).rate).toBe("2.00");
    expect(tcsOn(tcsSection("206C(1) minerals")!, { base: "100000", hasPan: true, date: "2026-04-01" }).rate).toBe("2.00");
    expect(tcsOn(tcsSection("206C(1C)")!, { base: "100000", hasPan: true, date: "2026-04-01" }).rate).toBe("2.00");
  });
  it("206C(1H) cannot be collected for a date from 1 April 2025", () => {
    const h = tcsSection("206C(1H)")!;
    expect(tcsSectionEffective(h, "2025-03-31")).toBe(true);
    expect(tcsSectionEffective(h, "2025-04-01")).toBe(false);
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

describe("quarterly statements: forms and due dates (Rule 219 of the 2026 Rules; Rules 31A/31AA of the 1962 Rules)", () => {
  it("from tax year 2026-27 the forms are 138, 140, 144 and 143, all due on the 31st", () => {
    expect(quarterlyStatement("resident", "2026-27", 2)).toEqual({ form: "Form 140", dueOn: "2026-10-31" });
    expect(quarterlyStatement("salary", "2026-27", 4)).toEqual({ form: "Form 138", dueOn: "2027-05-31" });
    expect(quarterlyStatement("tcs", "2026-27", 3)).toEqual({ form: "Form 143", dueOn: "2027-01-31" });
    expect(quarterlyStatement("nonResident", "2026-27", 1)).toEqual({ form: "Form 144", dueOn: "2026-07-31" });
  });
  it("2025-26 and earlier keep 24Q, 26Q and 27EQ, with TCS on the 15th", () => {
    expect(quarterlyStatement("resident", "2025-26", 4)).toEqual({ form: "26Q", dueOn: "2026-05-31" });
    expect(quarterlyStatement("tcs", "2025-26", 4)).toEqual({ form: "27EQ", dueOn: "2026-05-15" });
    expect(quarterlyStatement("salary", "2025-26", 1)).toEqual({ form: "24Q", dueOn: "2025-07-31" });
  });
});

describe("CA-5 worked examples: a late quarterly GSTR-3B in Assam", () => {
  // Quarter October-December 2026, quarterly filer in Assam: due 24 January 2027 (returnDueDate), filed 3 February 2027.
  it("late fee: 10 days at Rs 50 is Rs 500, half CGST and half SGST, under the Rs 2,000 cap for turnover up to Rs 1.5 crore", () => {
    expect(gstLateFee({ period: "122026", dueOn: "2027-01-24", filedOn: "2027-02-03", nil: false, aato: "10000000" }))
      .toEqual({ days: 10, perDay: "50", cap: "2000", total: "500.00", cgst: "250.00", sgst: "250.00" });
    // 60 days late on Rs 3 crore turnover: Rs 3,000, under the Rs 5,000 cap; 120 days: capped at Rs 5,000. A nil return: Rs 20 a day, cap Rs 500.
    expect(gstLateFee({ period: "122026", dueOn: "2027-01-24", filedOn: "2027-03-25", nil: false, aato: "30000000" }).total).toBe("3000.00");
    expect(gstLateFee({ period: "122026", dueOn: "2027-01-24", filedOn: "2027-05-24", nil: false, aato: "30000000" }).total).toBe("5000.00");
    expect(gstLateFee({ period: "122026", dueOn: "2027-01-24", filedOn: "2027-03-25", nil: true, aato: "0" }).total).toBe("500.00");
  });
  it("s.50(3): Rs 10,000 of IGST credit wrongly taken and used for 60 days at 18% is Rs 295.89", () => {
    const heads = { igst: "10000", cgst: "0", sgst: "0", cess: "0" };
    const r = computeItcInterest([{ utilisedOn: "2026-10-20", reversedOn: "2026-12-19", wronglyAvailed: heads, utilised: heads }]);
    expect(r.rows[0]!.days).toBe(60);
    expect(r.computed.igst).toBe("295.89"); // 10,000 x 18% x 60 / 365
  });
});
