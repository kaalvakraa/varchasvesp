import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { businessDate } from "@varchasv/domain";
import { testApp } from "./helpers.js";

let t: Awaited<ReturnType<typeof testApp>>;
let c: string;
let pcs: string;
let creditors: string;
const today = () => businessDate();
const day = (offset: number) => businessDate(new Date(Date.now() + offset * 86_400_000));

beforeAll(async () => {
  t = await testApp();
  c = (await t.signup("purchase-audit")).cookie;
  const setup = (await t.call(c, "GET", "/inventory/setup")).body;
  pcs = setup.uoms.find((u: { code: string }) => u.code === "PCS").id;
  creditors = ((await t.call(c, "GET", "/accounts/groups")).body as { id: string; key: string }[]).find((g) => g.key === "sundry_creditors")!.id;
});
afterAll(() => t.close());

const item = async (name: string) => (await t.call(c, "POST", "/items", { name, uomId: pcs, hsn: "6109", gstRate: "5", saleRate: "100" })).body as { id: string };
const supplier = async (name: string) => (await t.call(c, "POST", "/accounts", { name, groupId: creditors, stateCode: "27" })).body as { id: string };
const stockOf = async (id: string) => Number(((await t.call(c, "GET", "/items")).body as { id: string; stockQty: string }[]).find((i) => i.id === id)!.stockQty);
const orderQty = async (id: string) => ((await t.call(c, "GET", `/purchase-orders/${id}`)).body.lines as { qty: string; receivedQty: string; billedQty: string }[])
  .map((l) => [Number(l.qty), Number(l.receivedQty), Number(l.billedQty)]);

describe("purchase audit: bill dates", () => {
  it("refuses a due date before the supplier's invoice date", async () => {
    const it1 = await item("Due Tee");
    const sup = await supplier("Due Mills");
    const bill = (no: string, dueOn: string) => t.call(c, "POST", "/purchase-bills", { supplierId: sup.id, date: today(), supplierInvoiceNo: no, supplierInvoiceDate: day(-5), dueOn, lines: [{ itemId: it1.id, qty: "1", rate: "100" }] });
    expect((await bill("D-1", day(-6))).body.error).toBe("due_before_invoice_date");
    expect((await bill("D-1", day(-5))).status).toBe(201);
  });
});

describe("purchase audit: a cancelled bill frees its supplier invoice number", () => {
  it("lets a wrongly entered bill be cancelled and entered again under the same supplier invoice, but never twice live", async () => {
    const it2 = await item("Rebill Shirt");
    const sup = await supplier("Rebill Fabrics");
    const body = (rate: string) => ({ supplierId: sup.id, date: today(), supplierInvoiceNo: "INV-77", supplierInvoiceDate: today(), lines: [{ itemId: it2.id, qty: "4", rate }] });
    const wrong = await t.call(c, "POST", "/purchase-bills", body("90"));
    expect(wrong.status).toBe(201);
    expect((await t.call(c, "POST", "/purchase-bills", body("95"))).body.error).toBe("duplicate_supplier_invoice");
    expect((await t.call(c, "POST", `/purchase-bills/${wrong.body.id}/cancel`, { reason: "rate typed wrong" })).status).toBe(200);
    const right = await t.call(c, "POST", "/purchase-bills", body("95"));
    expect(right.status).toBe(201);
    expect((await t.call(c, "POST", "/purchase-bills", body("95"))).body.error).toBe("duplicate_supplier_invoice");
    // Reinstating is not a thing, so the cancelled bill stays cancelled and stock counts the live bill only.
    expect(await stockOf(it2.id)).toBe(4);
  });
});

describe("purchase audit: return date rights", () => {
  it("holds a purchase return to the back-date and future-date rights, like the bill it returns against", async () => {
    const it3 = await item("Return Kurta");
    const sup = await supplier("Return Traders");
    const bill = (await t.call(c, "POST", "/purchase-bills", { supplierId: sup.id, date: day(-3), supplierInvoiceNo: "R-1", supplierInvoiceDate: day(-3), lines: [{ itemId: it3.id, qty: "5", rate: "80" }] })).body;
    const lineId = (await t.call(c, "GET", `/purchase-bills/${bill.id}`)).body.lines[0].id;
    const role = (await t.call(c, "POST", "/roles", { name: "Stores clerk", permissions: ["purchase.view", "purchase.create", "inventory.view"] })).body;
    const inv = await t.call(c, "POST", "/invitations", { email: `stores-${t.run}@test.varchasv.in`, roleId: role.id });
    const clerk = (await t.call("", "POST", "/invitations/accept", { token: inv.body.inviteUrl.split("/invite/")[1], name: "Stores", password: "ledger-balanced-1" })).cookie as string;
    const ret = (date: string) => t.call(clerk, "POST", "/purchase-returns", { billId: bill.id, date, reason: "torn pieces", lines: [{ billLineId: lineId, qty: "1" }] });
    expect((await ret(day(-2))).body.error).toBe("needs_change_date");
    expect((await ret(day(2))).body.error).toBe("needs_future_date");
    expect((await ret(today())).status).toBe(201);
    expect(await stockOf(it3.id)).toBe(4);
  });
});

describe("purchase audit: recompute after cancel", () => {
  it("puts stock and the order's received and billed quantities back as each document is cancelled", async () => {
    const it4 = await item("Cycle Trouser");
    const sup = await supplier("Cycle Weavers");
    const po = (await t.call(c, "POST", "/purchase-orders", { supplierId: sup.id, date: today(), lines: [{ itemId: it4.id, qty: "10", rate: "50" }] })).body;
    const pol = (await t.call(c, "GET", `/purchase-orders/${po.id}`)).body.lines[0].id;
    const grn = (await t.call(c, "POST", "/goods-receipts", { supplierId: sup.id, orderId: po.id, date: today(), lines: [{ itemId: it4.id, qty: "6", rate: "50", orderLineId: pol }] })).body;
    expect(await stockOf(it4.id)).toBe(6);
    expect((await t.call(c, "POST", `/purchase-orders/${po.id}/cancel`, {})).body.error).toBe("order_has_receipts");
    const grl = (await t.call(c, "GET", `/goods-receipts/${grn.id}`)).body.lines[0].id;
    const bill = (await t.call(c, "POST", "/purchase-bills", { supplierId: sup.id, orderId: po.id, date: today(), supplierInvoiceNo: "C-1", supplierInvoiceDate: today(), lines: [{ itemId: it4.id, qty: "6", rate: "50", orderLineId: pol, receiptLineId: grl }] })).body;
    // The bill takes in no more stock: the goods receipt already did.
    expect(await stockOf(it4.id)).toBe(6);
    expect(await orderQty(po.id)).toEqual([[10, 6, 6]]);
    expect((await t.call(c, "POST", `/goods-receipts/${grn.id}/cancel`, { reason: "test cancel" })).body.error).toBe("receipt_is_billed");
    const bl = (await t.call(c, "GET", `/purchase-bills/${bill.id}`)).body.lines[0].id;
    const ret = (await t.call(c, "POST", "/purchase-returns", { billId: bill.id, date: today(), reason: "two damaged", lines: [{ billLineId: bl, qty: "2" }] })).body;
    expect(await stockOf(it4.id)).toBe(4);
    expect((await t.call(c, "POST", `/purchase-bills/${bill.id}/cancel`, { reason: "test cancel" })).body.error).toBe("bill_has_returns");
    expect((await t.call(c, "POST", `/purchase-returns/${ret.id}/cancel`, { reason: "test cancel" })).status).toBe(200);
    expect(await stockOf(it4.id)).toBe(6);
    expect((await t.call(c, "POST", `/purchase-bills/${bill.id}/cancel`, { reason: "test cancel" })).status).toBe(200);
    expect(await orderQty(po.id)).toEqual([[10, 6, 0]]);
    expect((await t.call(c, "POST", `/goods-receipts/${grn.id}/cancel`, { reason: "test cancel" })).status).toBe(200);
    expect(await stockOf(it4.id)).toBe(0);
    expect(await orderQty(po.id)).toEqual([[10, 0, 0]]);
    expect((await t.call(c, "POST", `/purchase-orders/${po.id}/cancel`, {})).status).toBe(200);
  });
});
