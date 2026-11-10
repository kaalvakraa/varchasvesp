import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { testApp } from "./helpers.js";

let t: Awaited<ReturnType<typeof testApp>>;
let c: string;
const id: Record<string, string> = {};
const get = async (url: string) => (await t.call(c, "GET", url)).body;
const post = (url: string, body: unknown) => t.call(c, "POST", url, body);

beforeAll(async () => {
  t = await testApp();
  c = (await t.signup("purchasereports")).cookie as string;
  const groups = (await get("/accounts/groups")) as { id: string; key: string }[];
  id.supplier = (await post("/accounts", { name: "Match Supplier", groupId: groups.find((g) => g.key === "sundry_creditors")!.id, gstin: "29AAGCB7383J1Z4" })).body.id;
  const setup = await get("/inventory/setup");
  id.shirt = (await post("/items", { name: "Match Shirt", hsn: "6205", gstRate: "5", uomId: setup.uoms.find((u: { code: string }) => u.code === "PCS").id, purchaseRate: "300" })).body.id;
});
afterAll(() => t.close());

describe("ordered, received and billed", () => {
  it("flags a bill above the order rate, an under-delivery and goods not yet billed", async () => {
    const order = await post("/purchase-orders", { supplierId: id.supplier, date: "2026-06-01", expectedOn: "2026-06-05", lines: [{ itemId: id.shirt, qty: "100", rate: "300" }] });
    expect(order.status, JSON.stringify(order.body)).toBe(201);
    const line = (await get(`/purchase-orders/${order.body.id}`)).lines[0].id;
    const grn = await post("/goods-receipts", { supplierId: id.supplier, orderId: order.body.id, date: "2026-06-08", lines: [{ itemId: id.shirt, qty: "80", orderLineId: line }] });
    expect(grn.status, JSON.stringify(grn.body)).toBe(201);
    const open = await get(`/purchase/match?orderId=${order.body.id}`);
    expect(open.lines[0].flags).toEqual(expect.arrayContaining(["received_not_billed", "not_yet_received"]));
    const receiptLine = (await get(`/goods-receipts/${grn.body.id}`)).lines[0].id;
    const bill = await post("/purchase-bills", { supplierId: id.supplier, date: "2026-06-09", supplierInvoiceNo: "M/1", supplierInvoiceDate: "2026-06-08", lines: [{ itemId: id.shirt, qty: "80", rate: "310", receiptLineId: receiptLine, orderLineId: line }] });
    expect(bill.status, JSON.stringify(bill.body)).toBe(201);
    const m = await get(`/purchase/match?orderId=${order.body.id}`);
    expect(m.status).toBe("exception");
    expect(m.lines[0]).toMatchObject({ billedRate: "310.0000", rateDifference: "10.00", rateCost: "800.00" });
    expect(m.lines[0].flags).toContain("rate_differs");
    expect(m.rateCost).toBe("800.00");
  });

  it("reports on time, in full and billed rate gap per supplier", async () => {
    const s = await get("/purchase/supplier-scorecard?from=2026-04-01&to=2026-12-31");
    const row = s.suppliers.find((x: { supplier: string }) => x.supplier === "Match Supplier");
    expect(row).toMatchObject({ orders: 1, receipts: 1, onTimePct: "0.0", inFullPct: "80.0", leadDaysAvg: "7.0", leadDaysMax: 7 });
    expect(Number(row.billedRateGapPct)).toBeCloseTo(3.33, 1);
  });

  it("refuses a backwards date range and keeps other businesses out", async () => {
    expect((await t.call(c, "GET", "/purchase/supplier-scorecard?from=2026-12-31&to=2026-04-01")).status).toBe(400);
    const other = (await t.signup("purchasereports-other")).cookie;
    const orders = (await get("/purchase-orders")) as { id: string }[];
    expect((await t.call(other, "GET", `/purchase/match?orderId=${orders[0]!.id}`)).status).toBe(404);
  });
});
