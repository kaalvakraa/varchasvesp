import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { testApp } from "./helpers.js";

// A goods receipt that names an order used to be free to leave the order-line link off its lines, and every
// check that depends on the order then passed it by: `ol` was undefined, so the over-receipt refusal
// (services/purchasing.ts) never ran, the substitute-item rule never ran, and received_qty on the order line
// was never moved. 150 could be taken in against an order for 100 while the order still read as nothing
// received and stayed open — the one control over paying for goods nobody ordered, skipped by omitting a
// field. Goods that genuinely are not on the order have their own place: `exceptions`, which records them at
// the gate without receiving them against the order.

let t: Awaited<ReturnType<typeof testApp>>;
let c: string;
const id: Record<string, string> = {};

const get = async (url: string) => (await t.call(c, "GET", url)).body;
const post = (url: string, body: unknown) => t.call(c, "POST", url, body);

beforeAll(async () => {
  t = await testApp();
  c = (await t.signup("receiptorderline")).cookie as string;
  const groups = (await get("/accounts/groups")) as { id: string; key: string }[];
  id.supplier = (await post("/accounts", { name: "Line Link Supplier", groupId: groups.find((g) => g.key === "sundry_creditors")!.id, gstin: "29AAGCB7383J1Z4" })).body.id;
  const setup = await get("/inventory/setup");
  id.shirt = (await post("/items", { name: "Line Link Shirt", hsn: "6205", gstRate: "5", uomId: setup.uoms.find((u: { code: string }) => u.code === "PCS").id, purchaseRate: "300" })).body.id;
  const order = await post("/purchase-orders", { supplierId: id.supplier, date: "2026-06-01", lines: [{ itemId: id.shirt, qty: "100", rate: "300" }] });
  expect(order.status, JSON.stringify(order.body)).toBe(201);
  id.order = order.body.id;
  id.orderLine = (await get(`/purchase-orders/${id.order}`)).lines[0].id;
});
afterAll(() => t.close());

describe("a receipt against an order", () => {
  it("refuses a line that does not say which order line it answers", async () => {
    const r = await post("/goods-receipts", { supplierId: id.supplier, orderId: id.order, date: "2026-06-05", lines: [{ itemId: id.shirt, qty: "150", rate: "300" }] });
    expect(r.status, JSON.stringify(r.body)).toBe(400);
    expect(r.body.error).toBe("order_line_required");
    // Nothing was taken in, and the order is untouched.
    const order = await get(`/purchase-orders/${id.order}`);
    expect(order.lines[0].receivedQty).toBe("0.0000");
    expect(order.status).not.toBe("closed");
  });

  it("still refuses more than was ordered when the line is linked", async () => {
    const r = await post("/goods-receipts", { supplierId: id.supplier, orderId: id.order, date: "2026-06-05", lines: [{ itemId: id.shirt, qty: "150", rate: "300", orderLineId: id.orderLine }] });
    expect(r.status).toBe(400);
    expect(r.body.error).toBe("over_receipt");
  });

  it("receives what was ordered and moves the order line on", async () => {
    const r = await post("/goods-receipts", { supplierId: id.supplier, orderId: id.order, date: "2026-06-05", lines: [{ itemId: id.shirt, qty: "100", orderLineId: id.orderLine }] });
    expect(r.status, JSON.stringify(r.body)).toBe(201);
    const order = await get(`/purchase-orders/${id.order}`);
    expect(order.lines[0].receivedQty).toBe("100.0000");
  });

  // QA-B-003 part 2: a line may not borrow another order's line to dodge this order's open quantity.
  it("refuses a line linked to a line of a different order", async () => {
    const other = await post("/purchase-orders", { supplierId: id.supplier, date: "2026-06-02", lines: [{ itemId: id.shirt, qty: "500", rate: "300" }] });
    expect(other.status, JSON.stringify(other.body)).toBe(201);
    const otherLine = (await get(`/purchase-orders/${other.body.id}`)).lines[0].id;
    const second = await post("/purchase-orders", { supplierId: id.supplier, date: "2026-06-03", lines: [{ itemId: id.shirt, qty: "10", rate: "300" }] });
    const r = await post("/goods-receipts", { supplierId: id.supplier, orderId: second.body.id, date: "2026-06-05", lines: [{ itemId: id.shirt, qty: "200", rate: "300", orderLineId: otherLine }] });
    expect(r.status, JSON.stringify(r.body)).toBe(400);
    expect(r.body.error).toBe("unknown_order_line");
    expect((await get(`/purchase-orders/${other.body.id}`)).lines[0].receivedQty).toBe("0.0000");
  });

  it("still takes a receipt that names no order at all", async () => {
    const r = await post("/goods-receipts", { supplierId: id.supplier, date: "2026-06-06", lines: [{ itemId: id.shirt, qty: "7", rate: "300" }] });
    expect(r.status, JSON.stringify(r.body)).toBe(201);
  });
});
