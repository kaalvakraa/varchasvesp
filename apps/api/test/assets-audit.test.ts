import { afterAll, beforeAll, expect, it } from "vitest";
import { capitalGoodsSupplyFloor, gstinCheckChar } from "@varchasv/domain";
import { testApp } from "./helpers.js";

// Module 11 audit (fixed assets), for an Assam business (state 18). Worked figures are in the comments.
let t: Awaited<ReturnType<typeof testApp>>, c: string, classId: string, cash: string;
const supplier = "18AAGCB7383J1Z" + gstinCheckChar("18AAGCB7383J1Z");
const bal = async (key: string) => (await t.call(c, "GET", "/accounts")).body.find((a: { key: string }) => a.key === key).balance;
const buy = (body: object) => t.call(c, "POST", "/assets", { classId, cost: "100000", acquisition: "paid", accountId: cash, gstRate: "18", supplierGstin: supplier, itcTreatment: "eligible", itcReason: "Business computer reviewed", itcEvidence: "Invoice reviewed", ...body });

beforeAll(async () => {
  t = await testApp();
  c = (await t.signup("assets-audit", { gstin: "18AAPFU0939F1ZU", stateCode: "18" })).cookie;
  classId = (await t.call(c, "POST", "/assets/classes", { preset: "computers" })).body.id;
  cash = (await t.call(c, "GET", "/accounts")).body.find((a: { key: string }) => a.key === "cash").id;
});
afterAll(() => t?.close());

it("works out the section 18(6) floor by quarters from the invoice date (Rule 40(2))", () => {
  // Invoice 1 Apr 2026, sale 20 Nov 2026: quarters from 1 Apr, 1 Jul, 1 Oct (part) = 3, so 15 points off.
  // Credit taken 18,000 x 85% = 15,300; tax on a 50,000 sale at 18% = 9,000; pay 15,300, i.e. 6,300 more.
  expect(capitalGoodsSupplyFloor({ invoiceDate: "2026-04-01", supplyDate: "2026-11-20", itcTaken: "18000", taxOnValue: "9000" }))
    .toEqual({ quarters: 3, reductionPct: 15, itcTaken: "18000.00", reducedItc: "15300.00", taxOnValue: "9000.00", payable: "15300.00", additional: "6300.00" });
  // A sale the same day still loses 5 points (a part quarter counts); the tax on value wins when it is higher.
  expect(capitalGoodsSupplyFloor({ invoiceDate: "2026-04-01", supplyDate: "2026-04-01", itcTaken: "18000", taxOnValue: "18000" })).toMatchObject({ quarters: 1, reducedItc: "17100.00", additional: "0.00", payable: "18000.00" });
  // The quarter boundary falls on the same date three months on; 31 Jan + 3 months is 30 Apr.
  expect(capitalGoodsSupplyFloor({ invoiceDate: "2026-04-01", supplyDate: "2026-07-01", itcTaken: "100", taxOnValue: "0" }).quarters).toBe(2);
  expect(capitalGoodsSupplyFloor({ invoiceDate: "2027-01-31", supplyDate: "2027-04-29", itcTaken: "100", taxOnValue: "0" }).quarters).toBe(1);
  expect(capitalGoodsSupplyFloor({ invoiceDate: "2027-01-31", supplyDate: "2027-04-30", itcTaken: "100", taxOnValue: "0" }).quarters).toBe(2);
  // After 20 quarters (five years) nothing of the credit is left to pay back.
  expect(capitalGoodsSupplyFloor({ invoiceDate: "2020-04-01", supplyDate: "2026-04-02", itcTaken: "18000", taxOnValue: "0" })).toMatchObject({ reductionPct: 100, reducedItc: "0.00", additional: "0.00" });
});

it("pays the section 18(6) floor when an asset that had input credit is sold cheap, and reports it in 3B but not GSTR-1", async () => {
  // Bought 1 Apr 2026 for 1,00,000 + 18% from an Assam supplier: CGST 9,000 + SGST 9,000 taken as credit.
  const a = await buy({ name: "Billing server", purchaseDate: "2026-04-01", invoiceRef: "SRV/1" });
  expect(a.status, JSON.stringify(a.body)).toBe(201);
  expect(await bal("input_cgst")).toBe("9000.00");
  // A sale needs a GST rate when credit was taken on the asset.
  const noRate = await t.call(c, "POST", `/assets/${a.body.id}/dispose`, { date: "2026-11-20", saleValue: "50000", accountId: cash, gstRate: "0", buyerStateCode: "18" });
  expect(noRate.body.error).toBe("gst_rate_required");
  // Sold 20 Nov 2026 for 50,000 + 18% within Assam: invoice tax CGST 4,500 + SGST 4,500 = 9,000. Floor 15,300 (above), so
  // 6,300 more is due: CGST 3,150 + SGST 3,150. Output CGST = 4,500 + 3,150 = 7,650.
  const sold = await t.call(c, "POST", `/assets/${a.body.id}/dispose`, { date: "2026-11-20", saleValue: "50000", accountId: cash, gstRate: "18", buyerStateCode: "18", hsn: "8471" });
  expect(sold.status, JSON.stringify(sold.body)).toBe(200);
  expect(sold.body.s186).toMatchObject({ invoiceDate: "2026-04-01", quarters: 3, reductionPct: 15, reducedItc: "15300.00", taxOnValue: "9000.00", additional: "6300.00", additionalHeads: { cgst: "3150.00", sgst: "3150.00", utgst: "0.00", igst: "0.00" } });
  expect(await bal("output_cgst")).toBe("-7650.00");
  expect(await bal("output_sgst")).toBe("-7650.00");
  // The extra tax is a cost of the sale: profit = 50,000 - book value - 6,300.
  expect(sold.body.profit).toBe((50000 - Number(sold.body.bookValue) - 6300).toFixed(2));
  // The tax invoice and GSTR-1 carry the tax on the sale value; GSTR-3B 3.1(a) carries what the ledgers hold.
  const one = (await t.call(c, "GET", "/gst/gstr1?period=112026")).body;
  expect(JSON.stringify(one.json.b2cs)).toContain("4500");
  const three = (await t.call(c, "GET", "/gst/gstr3b?period=112026")).body;
  expect(three["3.1"].a_taxable).toMatchObject({ taxable: "50000.00", cgst: "7650.00", sgst: "7650.00" });
  const page = (await t.call(c, "GET", `/assets/${a.body.id}`)).body;
  expect(page.disposalTax).toMatchObject({ cgst: "4500.00", sgst: "4500.00", s186: { additional: "6300.00" } });
});

it("takes no extra tax when the tax on the sale value is higher than the reduced credit", async () => {
  // 1,00,000 + 18% bought 1 Apr 2026, sold 20 Nov 2026 for 1,00,000: tax 18,000 beats the floor of 15,300.
  const a = await buy({ name: "Second server", purchaseDate: "2026-04-01", invoiceRef: "SRV/2" });
  const sold = await t.call(c, "POST", `/assets/${a.body.id}/dispose`, { date: "2026-11-20", saleValue: "100000", accountId: cash, gstRate: "18", buyerStateCode: "18" });
  expect(sold.status, JSON.stringify(sold.body)).toBe(200);
  expect(sold.body.s186).toMatchObject({ reducedItc: "15300.00", taxOnValue: "18000.00", additional: "0.00" });
});

it("claims an asset invoice that GSTR-2B shows on the 2B basis, and holds a differing one back until accepted", async () => {
  // December 2026 purchases: server A on invoice AST/42 (CGST 9,000 + SGST 9,000), server B on AST/43 (the same tax).
  const a = await buy({ name: "Rack A", purchaseDate: "2026-12-05", invoiceRef: "AST/42" });
  const b = await buy({ name: "Rack B", purchaseDate: "2026-12-06", invoiceRef: "AST/43" });
  expect([a.status, b.status]).toEqual([201, 201]);
  expect((await t.call(c, "GET", `/assets/${a.body.id}`)).body).toMatchObject({ purchaseTaxReviewRequired: true, purchaseTaxReviewReason: "statement_reconciliation_pending", statementPeriods: [] });
  // The statement shows A as "ast-42" with the same tax, and B with CGST and SGST of 8,900 each (100 less a head).
  const imp = await t.call(c, "POST", "/gst/work/2b", { json: { data: { gstin: "18AAPFU0939F1ZU", rtnprd: "122026", docdata: { b2b: [{ ctin: supplier, trdnm: "Rack supplier", inv: [
    { inum: "ast-42", dt: "05-12-2026", val: 118000, txval: 100000, cgst: 9000, sgst: 9000, itcavl: "Y" },
    { inum: "AST/43", dt: "06-12-2026", val: 117800, txval: 100000, cgst: 8900, sgst: 8900, itcavl: "Y" },
  ] }] } } } });
  expect(imp.status, JSON.stringify(imp.body)).toBe(201);
  // The 2B screen calls A matched and B an amount difference, not "not in your books".
  const rec = (await t.call(c, "GET", "/gst/work/2b/122026")).body;
  expect(rec.totals).toMatchObject({ statementRows: 2, matched: 1, amountDiff: 1, notBooked: 0, creditClaimable: "18000.00" });
  const rowB = rec.reviewRows.find((r: { docNo: string }) => r.docNo === "AST/43");
  expect(rowB).toMatchObject({ match: "amount_diff", diff: { cgst: "-100.00", sgst: "-100.00" }, assetId: b.body.id });
  // On the 2B basis 4(A)(5) claims A in full (18,000) and holds B back until someone accepts the difference.
  expect((await t.call(c, "PUT", "/gst/workpaper", { returnType: "GSTR3B", period: "122026", manual: { itcBasis: "2b" } })).status).toBe(200);
  let three = (await t.call(c, "GET", "/gst/gstr3b?period=122026")).body;
  expect(three["4"].itcBasis).toBe("2b");
  expect(three["4"].a5_allOther).toMatchObject({ cgst: "9000.00", sgst: "9000.00" });
  expect(three.comparison).toMatchObject({ assetsIn2b: 2, in2bNotInBooks: 0, assetItcNotIn2b: { igst: "0.00", cgst: "0.00", sgst: "0.00", cess: "0.00" } });
  // Accepted, B earns the lower of the books and the statement, head by head (Rule 36(4)): 8,900 + 8,900.
  expect((await t.call(c, "POST", `/gst/work/2b/rows/${rowB.id}/decide`, { decision: "accepted", note: "Supplier short-charged; credit limited to 2B" })).status).toBe(200);
  three = (await t.call(c, "GET", "/gst/gstr3b?period=122026")).body;
  expect(three["4"].a5_allOther).toMatchObject({ cgst: "17900.00", sgst: "17900.00" });
  // The asset now shows the statement month, and no longer asks for review.
  expect((await t.call(c, "GET", `/assets/${a.body.id}`)).body).toMatchObject({ purchaseTaxReviewRequired: false, purchaseTaxReviewReason: null, statementPeriods: ["122026"] });
});
