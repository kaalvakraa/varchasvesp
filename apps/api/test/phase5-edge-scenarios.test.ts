import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { gstinCheckChar } from "@varchasv/domain";
import { testApp } from "./helpers.js";

// Phase 5 edges that carry real money/tax risk: the inter-state vs intra-state tax head, valuation when stock goes negative then positive, and multi-line rounding.
const gstin = (s14: string) => s14 + gstinCheckChar(s14);
let t: Awaited<ReturnType<typeof testApp>>;
let c: string;
const id: Record<string, string> = {};
const num = (v: unknown) => Number(v ?? 0);
const get = async (url: string) => (await t.call(c, "GET", url)).body;
const post = (url: string, body: unknown) => t.call(c, "POST", url, body);
const bsDiff = async (asOf: string) => num((await get(`/reports/balance-sheet?asOf=${asOf}`)).difference);
const stockVal = async (asOf: string) => num((await get(`/reports/stock-summary?asOf=${asOf}`)).totalValue);

beforeAll(async () => {
  t = await testApp();
  c = (await t.signup("phase5edge", { gstin: "27AAPFU0939F1ZV" })).cookie as string; // company in state 27
  const accounts: { id: string; key: string | null }[] = await get("/accounts");
  for (const a of accounts) if (a.key) id[a.key] = a.id;
  const groups = (await get("/accounts/groups")) as { id: string; key: string }[];
  const debtors = groups.find((g) => g.key === "sundry_debtors")!.id;
  id.local = (await post("/accounts", { name: "Local 27", groupId: debtors, stateCode: "27", gstin: gstin("27AAACL1234A1Z") })).body.id;
  id.other = (await post("/accounts", { name: "Other 29", groupId: debtors, stateCode: "29", gstin: gstin("29AAACK1234A1Z") })).body.id;
  const setup = await get("/inventory/setup");
  id.main = setup.warehouses[0].id;
  const pcs = setup.uoms.find((u: { code: string }) => u.code === "PCS").id;
  id.w = (await post("/items", { name: "Edge Widget", hsn: "6205", gstRate: "5", uomId: pcs, saleRate: "300", purchaseRate: "100" })).body.id;
  id.odd = (await post("/items", { name: "Odd priced", hsn: "6205", gstRate: "12", uomId: pcs, saleRate: "99.99", purchaseRate: "33.33" })).body.id;
  await post("/stock-journals", { kind: "opening", lines: [{ itemId: id.w, warehouseId: id.main, qty: "100", rate: "100" }, { itemId: id.odd, warehouseId: id.main, qty: "100", rate: "33.33" }] });
});
afterAll(() => t.close());

describe("GST tax head follows the place of supply (phase 4/5)", () => {
  it("charges CGST+SGST within the state and IGST across states, each only once", async () => {
    const local = (await post("/sales-invoices", { customerId: id.local, date: "2026-04-10", lines: [{ itemId: id.w, qty: "1", rate: "300" }] })).body;
    expect([num(local.cgst), num(local.sgst), num(local.igst)]).toEqual([7.5, 7.5, 0]);
    const inter = (await post("/sales-invoices", { customerId: id.other, date: "2026-04-10", lines: [{ itemId: id.w, qty: "1", rate: "300" }] })).body;
    expect([num(inter.cgst), num(inter.sgst), num(inter.igst)]).toEqual([0, 0, 15]);
    // GSTR-3B 3.1(a) carries both, with the tax split by head.
    const r = await get("/gst/gstr3b?period=042026");
    const a = r["3.1"].a_taxable as { taxable: string; cgst: string; sgst: string; igst: string };
    expect(num(a.taxable)).toBeCloseTo(600, 2);
    expect(num(a.cgst) + num(a.sgst) + num(a.igst)).toBeCloseTo(30, 2);
    expect(num(a.igst)).toBeCloseTo(15, 2);
  });
});

describe("valuation holds when stock goes negative then positive", () => {
  it("keeps the balance sheet balanced through an oversell and a later receipt", async () => {
    c = (await t.signup("phase5neg", { gstin: "27AAPFU0939F1ZV" })).cookie as string;
    const accounts: { id: string; key: string | null }[] = await get("/accounts");
    for (const a of accounts) if (a.key) id[a.key] = a.id;
    const groups = (await get("/accounts/groups")) as { id: string; key: string }[];
    const cust = (await post("/accounts", { name: "Neg Cust", groupId: groups.find((g) => g.key === "sundry_debtors")!.id, stateCode: "27" })).body.id;
    const sup = (await post("/accounts", { name: "Neg Sup", groupId: groups.find((g) => g.key === "sundry_creditors")!.id, stateCode: "27", gstin: gstin("27AAACN1234A1Z") })).body.id;
    const setup = await get("/inventory/setup");
    const wh = setup.warehouses[0].id;
    const item = (await post("/items", { name: "Neg Widget", hsn: "6205", gstRate: "5", uomId: setup.uoms.find((u: { code: string }) => u.code === "PCS").id, saleRate: "500", purchaseRate: "100" })).body.id;
    // Sell 5 before any stock exists: allowed (negative stock), books must still balance.
    const sale = await post("/sales-invoices", { customerId: cust, date: "2026-04-10", lines: [{ itemId: item, qty: "5", rate: "500" }] });
    expect(sale.status, JSON.stringify(sale.body)).toBe(201);
    expect(Math.abs(await bsDiff("2026-04-30")), "balanced while stock is negative").toBeLessThan(0.01);
    // Now buy 10 @ 100; 5 remain.
    expect((await post("/purchase-bills", { supplierId: sup, date: "2026-04-11", supplierInvoiceNo: "NS-1", supplierInvoiceDate: "2026-04-11", lines: [{ itemId: item, qty: "10", rate: "100", warehouseId: wh }] })).status).toBe(201);
    expect(Math.abs(await bsDiff("2026-04-30")), "balanced after the receipt").toBeLessThan(0.01);
    const close = await post("/inventory/stock-ledger-reconciliations", { asOf: "2026-04-30", reason: "neg close", acknowledgeUnlinked: true });
    expect([200, 201]).toContain(close.status);
    expect(Math.abs(await bsDiff("2026-04-30")), "balanced after close").toBeLessThan(0.01);
    expect(await stockVal("2026-04-30")).toBeGreaterThanOrEqual(0); // never a negative stock value on the balance sheet
  });
});

describe("multi-line rounding ties out", () => {
  it("line tax sums to the header and the voucher balances on odd prices and quantities", async () => {
    c = (await t.signup("phase5round", { gstin: "27AAPFU0939F1ZV" })).cookie as string;
    const accounts: { id: string; key: string | null }[] = await get("/accounts");
    for (const a of accounts) if (a.key) id[a.key] = a.id;
    const groups = (await get("/accounts/groups")) as { id: string; key: string }[];
    const cust = (await post("/accounts", { name: "Round Cust", groupId: groups.find((g) => g.key === "sundry_debtors")!.id, stateCode: "27" })).body.id;
    const setup = await get("/inventory/setup");
    const pcs = setup.uoms.find((u: { code: string }) => u.code === "PCS").id;
    const a = (await post("/items", { name: "R A", hsn: "6205", gstRate: "5", uomId: pcs, saleRate: "99.99" })).body.id;
    const b = (await post("/items", { name: "R B", hsn: "6205", gstRate: "12", uomId: pcs, saleRate: "33.33" })).body.id;
    const d = (await post("/items", { name: "R C", hsn: "6205", gstRate: "18", uomId: pcs, saleRate: "7.77" })).body.id;
    const inv = (await post("/sales-invoices", { customerId: cust, date: "2026-04-10", lines: [
      { itemId: a, qty: "3", rate: "99.99" }, { itemId: b, qty: "1.5", rate: "33.33" }, { itemId: d, qty: "7", rate: "7.77" },
    ] })).body;
    const full = await get(`/sales-invoices/${inv.id}`);
    const lines = full.lines as { cgst: string; sgst: string; igst: string; taxable: string }[];
    const sumHead = (k: "cgst" | "sgst" | "igst" | "taxable") => lines.reduce((s, l) => s + num(l[k]), 0);
    expect(sumHead("cgst")).toBeCloseTo(num(inv.cgst), 2);
    expect(sumHead("sgst")).toBeCloseTo(num(inv.sgst), 2);
    expect(sumHead("taxable")).toBeCloseTo(num(inv.taxable), 2);
    // The invoice total = taxable + tax + round-off, and the ledger ties.
    const tb = await get("/reports/trial-balance?asOf=2026-04-30");
    expect(Math.abs(num(tb.totalDebit) - num(tb.totalCredit))).toBeLessThan(0.01);
    expect(num(tb.openingDifference)).toBe(0);
  });
});
