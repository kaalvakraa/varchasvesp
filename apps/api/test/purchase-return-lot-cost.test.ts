import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { testApp } from "./helpers.js";

// QA-B-010: goods sent back to a supplier used to leave the stock register at the current average (FIFO: the oldest layer),
// and the debit note credited Purchase Returns at the billed value. Owner decision: value the return at the original cost
// of the lot it came in on (the rate recorded on the receipt line being returned, or on the bill line for a bill that
// brought the goods in itself), debit the supplier, credit the inventory side at that lot cost, put any difference between
// what the supplier is debited and the lot cost to Purchase Price Variance, and reverse the input credit on the note.
// Under periodic inventory (this system) the inventory side of a purchase is the Purchase Returns ledger: the Stock-in-Hand
// ledger is set by the closing-stock journal, and the P&L and balance sheet read stock from the register.

let t: Awaited<ReturnType<typeof testApp>>;

type Line = { accountId: string; debit: string; credit: string };
type Ctx = { c: string; id: Record<string, string> };

const get = async (x: Ctx, url: string) => (await t.call(x.c, "GET", url)).body;
const post = (x: Ctx, url: string, body: unknown) => t.call(x.c, "POST", url, body);
const itemStock = async (x: Ctx, itemId: string, asOf = "2026-12-31") =>
  ((await get(x, `/reports/stock-summary?asOf=${asOf}`)).rows as { itemId: string; qty: string; value: string }[]).find((r) => r.itemId === itemId)!;
const voucherLines = async (x: Ctx, voucherId: string) => (await get(x, `/vouchers/${voucherId}`)).lines as Line[];
const amountOn = (lines: Line[], accountId: string) => {
  const l = lines.find((v) => v.accountId === accountId);
  return l ? { debit: l.debit, credit: l.credit } : null;
};

/** A business on the given valuation method with 10 pieces of opening stock at Rs 100 and an inter-state supplier. */
async function business(tag: string, method: "average" | "fifo"): Promise<Ctx> {
  const x: Ctx = { c: (await t.signup(tag)).cookie as string, id: {} };
  const m = await t.call(x.c, "PATCH", "/inventory/valuation-method", { method, reason: "Lot cost returns test" });
  expect(m.status, JSON.stringify(m.body)).toBe(200);
  const groups: { id: string; key: string }[] = await get(x, "/accounts/groups");
  x.id.supplier = (await post(x, "/accounts", { name: "Karnataka Mills", groupId: groups.find((g) => g.key === "sundry_creditors")!.id, gstin: "29AAGCB7383J1Z4" })).body.id;
  const setup = await get(x, "/inventory/setup");
  x.id.main = setup.warehouses[0].id;
  x.id.shirt = (await post(x, "/items", { name: "Lot Shirt", hsn: "6205", gstRate: "5", uomId: setup.uoms.find((u: { code: string }) => u.code === "PCS").id, purchaseRate: "100", saleRate: "300" })).body.id;
  expect((await post(x, "/stock-journals", { kind: "opening", lines: [{ itemId: x.id.shirt, warehouseId: x.id.main, qty: "10", rate: "100" }] })).status).toBe(201);
  // Posting accounts, made on first use: a bill posts Purchases and Input IGST.
  return x;
}

async function accountIds(x: Ctx) {
  const accounts: { id: string; key: string | null }[] = await get(x, "/accounts");
  for (const a of accounts) if (a.key) x.id[a.key] = a.id;
}

/** Receives 10 at Rs 160 on an inward challan and bills them at `billRate`; returns the bill line. */
async function receiveAndBill(x: Ctx, billRate: string, invoiceNo: string) {
  const grn = await post(x, "/goods-receipts", { supplierId: x.id.supplier, date: "2026-10-05", lines: [{ itemId: x.id.shirt, qty: "10", rate: "160" }] });
  expect(grn.status, JSON.stringify(grn.body)).toBe(201);
  const receiptLineId = (await get(x, `/goods-receipts/${grn.body.id}`)).lines[0].id;
  const bill = await post(x, "/purchase-bills", {
    supplierId: x.id.supplier, date: "2026-10-06", supplierInvoiceNo: invoiceNo, supplierInvoiceDate: "2026-10-06", lines: [{ itemId: x.id.shirt, qty: "10", rate: billRate, receiptLineId }],
  });
  expect(bill.status, JSON.stringify(bill.body)).toBe(201);
  return { billId: bill.body.id as string, lineId: (await get(x, `/purchase-bills/${bill.body.id}`)).lines[0].id as string };
}

beforeAll(async () => { t = await testApp(); });
afterAll(() => t.close());

describe("purchase returns at the lot's cost (average costing)", () => {
  let x: Ctx;
  let ret: { id: string; voucherId: string };

  it("takes the receipt line's cost out of the register, not the running average", async () => {
    x = await business("lotavg", "average");
    const { billId, lineId } = await receiveAndBill(x, "170", "KM-1");
    // 10 at 100 and 10 at 160: the average is 130.
    expect(await itemStock(x, x.id.shirt)).toMatchObject({ qty: "20.0000", value: "2600.00" });
    const r = await post(x, "/purchase-returns", { billId, date: "2026-10-10", reason: "Wrong colour", supplierNoteNo: "KM-CN-7", lines: [{ billLineId: lineId, qty: "2" }] });
    expect(r.status, JSON.stringify(r.body)).toBe(201);
    ret = r.body;
    // The supplier is debited what they billed for two pieces (2 x 170 + 5% IGST).
    expect(r.body).toMatchObject({ taxable: "340.00", igst: "17.00", total: "357.00", supplierNoteNo: "KM-CN-7" });
    // Two pieces at their lot cost of 160 leave the register (not 2 x 130 = 260).
    expect(await itemStock(x, x.id.shirt)).toMatchObject({ qty: "18.0000", value: "2280.00" });
  });

  it("debits the supplier, credits the inventory side at lot cost, reverses the input credit and books the difference as price variance", async () => {
    await accountIds(x);
    const lines = await voucherLines(x, ret.voucherId);
    expect(amountOn(lines, x.id.supplier)).toEqual({ debit: "357.00", credit: "0.00" });
    expect(amountOn(lines, x.id.purchase_returns!)).toEqual({ debit: "0.00", credit: "320.00" });
    expect(amountOn(lines, x.id.input_igst!)).toEqual({ debit: "0.00", credit: "17.00" });
    expect(x.id.purchase_price_variance, "a Purchase Price Variance ledger is made on first use").toBeTruthy();
    expect(amountOn(lines, x.id.purchase_price_variance!)).toEqual({ debit: "0.00", credit: "20.00" });
    const dr = lines.reduce((s, l) => s + Number(l.debit), 0);
    const cr = lines.reduce((s, l) => s + Number(l.credit), 0);
    expect(dr.toFixed(2)).toBe(cr.toFixed(2));
  });

  it("keeps the balance sheet in balance and puts everything back when the note is cancelled", async () => {
    const bs = await get(x, "/reports/balance-sheet?asOf=2026-12-31");
    expect(bs.closingStock).toBe("2280.00");
    const before = await get(x, "/reports/balance-sheet?asOf=2026-03-31");
    expect(bs.difference).toBe(before.difference); // only the opening-stock difference the trial balance always shows
    expect((await post(x, `/purchase-returns/${ret.id}/cancel`, { reason: "Supplier refused it" })).status).toBe(200);
    expect(await itemStock(x, x.id.shirt)).toMatchObject({ qty: "20.0000", value: "2600.00" });
  });

  it("books no variance when the bill rate is the lot cost", async () => {
    const { billId, lineId } = await receiveAndBill(x, "160", "KM-2");
    const r = await post(x, "/purchase-returns", { billId, date: "2026-10-11", reason: "Torn", lines: [{ billLineId: lineId, qty: "1" }] });
    expect(r.status, JSON.stringify(r.body)).toBe(201);
    const lines = await voucherLines(x, r.body.voucherId);
    expect(amountOn(lines, x.id.purchase_returns!)).toEqual({ debit: "0.00", credit: "160.00" });
    expect(amountOn(lines, x.id.purchase_price_variance!)).toBeNull();
  });

  it("debits the variance when the supplier is debited less than the lot cost", async () => {
    // A bill straight into stock (no inward challan): its lot is the bill line itself, at 150 after a Rs 100 discount on 10.
    const bill = await post(x, "/purchase-bills", {
      supplierId: x.id.supplier, date: "2026-10-12", supplierInvoiceNo: "KM-3", supplierInvoiceDate: "2026-10-12", lines: [{ itemId: x.id.shirt, qty: "10", rate: "160", discount: "100" }],
    });
    expect(bill.status, JSON.stringify(bill.body)).toBe(201);
    const lineId = (await get(x, `/purchase-bills/${bill.body.id}`)).lines[0].id;
    const r = await post(x, "/purchase-returns", { billId: bill.body.id, date: "2026-10-13", reason: "Excess", lines: [{ billLineId: lineId, qty: "3" }] });
    expect(r.status, JSON.stringify(r.body)).toBe(201);
    expect(r.body).toMatchObject({ taxable: "450.00" }); // 3 x 160 less 3/10 of the 100 discount
    const lines = await voucherLines(x, r.body.voucherId);
    expect(amountOn(lines, x.id.purchase_returns!)).toEqual({ debit: "0.00", credit: "450.00" });
    expect(amountOn(lines, x.id.purchase_price_variance!)).toBeNull();
  });

  it("leaves shortage debit notes, which move no stock, at the billed value", async () => {
    const grn = await post(x, "/goods-receipts", { supplierId: x.id.supplier, date: "2026-10-14", lines: [{ itemId: x.id.shirt, qty: "8", rate: "160", challanQty: "10", short: "2" }] });
    expect(grn.status, JSON.stringify(grn.body)).toBe(201);
    const receiptLineId = (await get(x, `/goods-receipts/${grn.body.id}`)).lines[0].id;
    const bill = await post(x, "/purchase-bills", {
      supplierId: x.id.supplier, date: "2026-10-15", supplierInvoiceNo: "KM-4", supplierInvoiceDate: "2026-10-15", lines: [{ itemId: x.id.shirt, qty: "10", rate: "170", receiptLineId }],
    });
    expect(bill.status, JSON.stringify(bill.body)).toBe(201);
    const lineId = (await get(x, `/purchase-bills/${bill.body.id}`)).lines[0].id;
    const r = await post(x, "/purchase-returns", { billId: bill.body.id, date: "2026-10-16", reason: "Short", kind: "shortage", lines: [{ billLineId: lineId, qty: "2" }] });
    expect(r.status, JSON.stringify(r.body)).toBe(201);
    const lines = await voucherLines(x, r.body.voucherId);
    expect(amountOn(lines, x.id.purchase_returns!)).toEqual({ debit: "0.00", credit: "340.00" });
    expect(amountOn(lines, x.id.purchase_price_variance!)).toBeNull();
  });
});

describe("purchase returns at the lot's cost (FIFO)", () => {
  it("takes the returned pieces out of their own lot, leaving the older lot whole", async () => {
    const x = await business("lotfifo", "fifo");
    const { billId, lineId } = await receiveAndBill(x, "160", "KF-1");
    const r = await post(x, "/purchase-returns", { billId, date: "2026-10-10", reason: "Wrong colour", lines: [{ billLineId: lineId, qty: "2" }] });
    expect(r.status, JSON.stringify(r.body)).toBe(201);
    // FIFO alone would have taken two of the 100 pieces (200); the lot cost takes two of the 160 pieces (320).
    expect(await itemStock(x, x.id.shirt)).toMatchObject({ qty: "18.0000", value: "2280.00" });
    // The ten older pieces are still there at 100: issuing ten more takes 1,000.
    const issue = await post(x, "/stock-journals", { kind: "adjustment", date: "2026-10-11", narration: "Issue", lines: [{ itemId: x.id.shirt, warehouseId: x.id.main, qty: "10", direction: "out" }] });
    expect(issue.status, JSON.stringify(issue.body)).toBe(201);
    expect(await itemStock(x, x.id.shirt)).toMatchObject({ qty: "8.0000", value: "1280.00" });
  });
});
