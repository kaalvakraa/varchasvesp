import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { businessDate } from "@varchasv/domain";
import { testApp } from "./helpers.js";

// Date checks on stock, sales, purchase and production entries that the module audit left for later (QA-5, QA-6, QA-7, QA-9).

let t: Awaited<ReturnType<typeof testApp>>;
let c: string;
let pcs: string;
let main: string;
let debtors: string;
let creditors: string;
const today = () => businessDate();
const day = (offset: number) => businessDate(new Date(Date.now() + offset * 86_400_000));

beforeAll(async () => {
  t = await testApp();
  c = (await t.signup("entry-date-checks")).cookie;
  const setup = (await t.call(c, "GET", "/inventory/setup")).body;
  pcs = setup.uoms.find((u: { code: string }) => u.code === "PCS").id;
  main = setup.warehouses.find((w: { isDefault: boolean }) => w.isDefault).id;
  const groups = (await t.call(c, "GET", "/accounts/groups")).body as { id: string; key: string }[];
  debtors = groups.find((g) => g.key === "sundry_debtors")!.id;
  creditors = groups.find((g) => g.key === "sundry_creditors")!.id;
});
afterAll(() => t.close());

const item = async (name: string) => (await t.call(c, "POST", "/items", { name, uomId: pcs, hsn: "3004", gstRate: "5", saleRate: "100" })).body as { id: string };
const party = async (name: string, groupId: string) => (await t.call(c, "POST", "/accounts", { name, groupId, stateCode: "18" })).body as { id: string };
const summaryRow = async (itemId: string) => ((await t.call(c, "GET", `/reports/stock-summary?asOf=${day(30)}`)).body.rows as { itemId: string; qty: string; value: string; rate: string }[])
  .find((r) => r.itemId === itemId)!;

describe("batch expiry on goods coming in (QA-5, QA-7)", () => {
  it("refuses a stock adjustment in whose batch expired before the journal date", async () => {
    const med = await item("Cough syrup");
    const adjust = (expiry: string) => t.call(c, "POST", "/stock-journals", { kind: "adjustment", date: today(), lines: [{ itemId: med.id, warehouseId: main, qty: "5", direction: "in", rate: "40", batchNo: "B1", expiry }] });
    expect((await adjust(day(-1))).body.error).toBe("expiry_before_date");
    expect((await adjust(today())).status).toBe(201);
    // Taking an expired batch out (to write it off) stays allowed.
    const out = await t.call(c, "POST", "/stock-journals", { kind: "adjustment", date: today(), lines: [{ itemId: med.id, warehouseId: main, qty: "1", direction: "out", batchNo: "B1", expiry: day(-30) }] });
    expect(out.status).toBe(201);
  });

  it("refuses a goods receipt, or a bill that brings stock in directly, with a batch already expired", async () => {
    const med = await item("Antacid tablets");
    const sup = await party("Expiry Pharma", creditors);
    const grn = (expiry: string) => t.call(c, "POST", "/goods-receipts", { supplierId: sup.id, date: today(), lines: [{ itemId: med.id, qty: "10", rate: "12", batchNo: "G1", expiry }] });
    expect((await grn(day(-2))).body.error).toBe("expiry_before_date");
    expect((await grn(day(365))).status).toBe(201);
    const bill = (no: string, expiry: string) => t.call(c, "POST", "/purchase-bills", { supplierId: sup.id, date: today(), supplierInvoiceNo: no, supplierInvoiceDate: today(), lines: [{ itemId: med.id, qty: "4", rate: "12", batchNo: "P1", expiry }] });
    expect((await bill("EXP-1", day(-1))).body.error).toBe("expiry_before_date");
    expect((await bill("EXP-1", day(200))).status).toBe(201);
  });
});

describe("negative stock in the stock summary (QA-5)", () => {
  it("shows the cost the shortfall is valued at, not 0.00", async () => {
    const it1 = await item("Short Tee");
    await t.call(c, "POST", "/stock-journals", { kind: "adjustment", date: today(), lines: [{ itemId: it1.id, warehouseId: main, qty: "2", direction: "in", rate: "150" }] });
    await t.call(c, "POST", "/stock-journals", { kind: "adjustment", date: today(), lines: [{ itemId: it1.id, warehouseId: main, qty: "5", direction: "out" }] });
    expect(await summaryRow(it1.id)).toMatchObject({ qty: "-3.0000", value: "-450.00", rate: "150.00" });
  });
});

describe("sales dates and quotation validity (QA-6)", () => {
  it("refuses a challan dated before the sales order it delivers", async () => {
    const it1 = await item("Order Kurta");
    const cust = await party("Challan Traders", debtors);
    await t.call(c, "POST", "/stock-journals", { kind: "adjustment", date: day(-5), lines: [{ itemId: it1.id, warehouseId: main, qty: "10", direction: "in", rate: "80" }] });
    const order = (await t.call(c, "POST", "/sales-orders", { customerId: cust.id, date: today(), lines: [{ itemId: it1.id, qty: "3", rate: "100" }] })).body;
    const lineId = (await t.call(c, "GET", `/sales-orders/${order.id}`)).body.lines[0].id;
    const challan = (date: string) => t.call(c, "POST", "/delivery-notes", { customerId: cust.id, orderId: order.id, date, lines: [{ itemId: it1.id, qty: "1", orderLineId: lineId }] });
    expect((await challan(day(-1))).body.error).toBe("challan_before_order");
    expect((await challan(today())).status).toBe(201);
  });

  it("refuses to accept or convert an open quotation after its validity, but lets a quotation accepted in time be converted", async () => {
    const it1 = await item("Quote Shirt");
    const cust = await party("Quote Stores", debtors);
    const lines = [{ itemId: it1.id, qty: "2", rate: "100" }];
    const expired = (await t.call(c, "POST", "/quotations", { customerId: cust.id, date: day(-20), validUntil: day(-5), lines })).body;
    expect((await t.call(c, "POST", `/quotations/${expired.id}/accept`, {})).body.error).toBe("quotation_expired");
    expect((await t.call(c, "POST", "/sales-orders", { customerId: cust.id, quotationId: expired.id, date: today(), lines })).body.error).toBe("quotation_expired");
    // Declining or cancelling an expired quotation is still fine.
    expect((await t.call(c, "POST", `/quotations/${expired.id}/decline`, {})).status).toBe(200);

    // Converted on a date inside its validity, even if that date has passed, is fine.
    const late = (await t.call(c, "POST", "/quotations", { customerId: cust.id, date: day(-20), validUntil: day(-5), lines })).body;
    expect((await t.call(c, "POST", "/sales-orders", { customerId: cust.id, quotationId: late.id, date: day(-6), lines })).status).toBe(201);

    const live = (await t.call(c, "POST", "/quotations", { customerId: cust.id, date: today(), validUntil: day(10), lines })).body;
    expect((await t.call(c, "POST", `/quotations/${live.id}/accept`, {})).status).toBe(200);
  });
});

describe("cancelling a production order whose output is gone (QA-9)", () => {
  it("refuses once the goods it made have been sold, and allows it while they are still in the store", async () => {
    const cloth = await item("Grey cloth");
    const towel = await item("Hand towel");
    await t.call(c, "POST", "/stock-journals", { kind: "adjustment", date: today(), lines: [{ itemId: cloth.id, warehouseId: main, qty: "50", direction: "in", rate: "30" }] });
    expect((await t.call(c, "POST", "/boms", { itemId: towel.id, outputQty: "1", lines: [{ itemId: cloth.id, qty: "1" }] })).status).toBe(201);
    const make = async () => {
      const o = (await t.call(c, "POST", "/production-orders", { itemId: towel.id, qty: "5", date: today(), release: true })).body;
      expect((await t.call(c, "POST", `/production-orders/${o.id}/complete`, { date: today(), goodQty: "5" })).status).toBe(200);
      return o.id as string;
    };
    const kept = await make();
    const sold = await make();
    const cust = await party("Towel Mart", debtors);
    // 10 towels made, 7 sold: 3 left, so neither order's 5 can be taken back.
    expect((await t.call(c, "POST", "/sales-invoices", { customerId: cust.id, date: today(), lines: [{ itemId: towel.id, qty: "7", rate: "100" }] })).status).toBe(201);
    expect((await t.call(c, "POST", `/production-orders/${sold}/cancel`, { reason: "made in error" })).body.error).toBe("production_output_used");
    expect((await t.call(c, "POST", `/production-orders/${kept}/cancel`, { reason: "made in error" })).body.error).toBe("production_output_used");
    // Once enough is back in the store, the cancel goes through and the cloth returns.
    await t.call(c, "POST", "/stock-journals", { kind: "adjustment", date: today(), lines: [{ itemId: towel.id, warehouseId: main, qty: "2", direction: "in", rate: "30" }] });
    expect((await t.call(c, "POST", `/production-orders/${kept}/cancel`, { reason: "made in error" })).status).toBe(200);
  });
});
