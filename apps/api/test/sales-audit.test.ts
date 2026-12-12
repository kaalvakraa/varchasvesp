import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { businessDate } from "@varchasv/domain";
import { testApp } from "./helpers.js";

let t: Awaited<ReturnType<typeof testApp>>;
let c: string;
let pcs: string;
let main: string;
let debtors: string;
const today = () => businessDate();
const day = (offset: number) => businessDate(new Date(Date.now() + offset * 86_400_000));

beforeAll(async () => {
  t = await testApp();
  c = (await t.signup("sales-audit")).cookie;
  const setup = (await t.call(c, "GET", "/inventory/setup")).body;
  pcs = setup.uoms.find((u: { code: string }) => u.code === "PCS").id;
  main = setup.warehouses.find((w: { isDefault: boolean }) => w.isDefault).id;
  debtors = ((await t.call(c, "GET", "/accounts/groups")).body as { id: string; key: string }[]).find((g) => g.key === "sundry_debtors")!.id;
});
afterAll(() => t.close());

const item = async (name: string) => (await t.call(c, "POST", "/items", { name, uomId: pcs, hsn: "6109", gstRate: "5", saleRate: "100" })).body as { id: string };
const customer = async (name: string, extra: Record<string, unknown> = {}) => t.call(c, "POST", "/accounts", { name, groupId: debtors, stateCode: "27", ...extra });
const stockOf = async (id: string) => Number(((await t.call(c, "GET", "/items")).body as { id: string; stockQty: string }[]).find((i) => i.id === id)!.stockQty);

describe("sales audit: dates", () => {
  it("refuses a delivery date before the order date and a due date before the invoice date", async () => {
    const it1 = await item("Date Tee");
    const cust = (await customer("Date Traders")).body;
    const line = { itemId: it1.id, qty: "1", rate: "100" };
    expect((await t.call(c, "POST", "/sales-orders", { customerId: cust.id, date: today(), deliverBy: day(-1), lines: [line] })).body.error).toBe("deliver_by_before_date");
    expect((await t.call(c, "POST", "/sales-orders", { customerId: cust.id, date: today(), deliverBy: today(), lines: [line] })).status).toBe(201);
    expect((await t.call(c, "POST", "/sales-invoices", { customerId: cust.id, date: today(), dueOn: day(-1), lines: [line] })).body.error).toBe("due_before_date");
    expect((await t.call(c, "POST", "/sales-invoices", { customerId: cust.id, date: today(), dueOn: day(30), lines: [line] })).status).toBe(201);
  });

  it("holds a challan and a challan return to the back-date and future-date rights, like an invoice", async () => {
    const it2 = await item("Rights Kurta");
    const cust = (await customer("Rights Stores")).body;
    const role = (await t.call(c, "POST", "/roles", { name: "Dispatch clerk", permissions: ["sales.view", "sales.create", "inventory.view"] })).body;
    const inv = await t.call(c, "POST", "/invitations", { email: `dispatch-${t.run}@test.varchasv.in`, roleId: role.id });
    const clerk = (await t.call("", "POST", "/invitations/accept", { token: inv.body.inviteUrl.split("/invite/")[1], name: "Dispatch", password: "ledger-balanced-1" })).cookie as string;
    const challan = (date: string) => t.call(clerk, "POST", "/delivery-notes", { customerId: cust.id, warehouseId: main, date, reason: "approval", lines: [{ itemId: it2.id, qty: "1" }] });
    const ok = await challan(today());
    expect(ok.status).toBe(201);
    expect((await challan(day(-2))).body.error).toBe("needs_change_date");
    expect((await challan(day(2))).body.error).toBe("needs_future_date");
    const lineId = (await t.call(c, "GET", `/delivery-notes/${ok.body.id}`)).body.lines[0].id;
    expect((await t.call(clerk, "POST", `/delivery-notes/${ok.body.id}/returns`, { date: day(2), lines: [{ lineId, qty: "1" }] })).body.error).toBe("needs_future_date");
    expect((await t.call(clerk, "POST", `/delivery-notes/${ok.body.id}/returns`, { date: today(), lines: [{ lineId, qty: "1" }] })).status).toBe(201);
  });
});

describe("sales audit: price lists", () => {
  it("refuses an unknown or archived price list on a customer, and archiving a list that customers still use", async () => {
    expect((await customer("No List Co", { priceListId: "00000000-0000-4000-8000-000000000000" })).body.error).toBe("unknown_price_list");
    const list = (await t.call(c, "POST", "/price-lists", { name: "Wholesale", discountPct: "10" })).body;
    const cust = (await customer("Wholesale Buyer", { priceListId: list.id })).body;
    expect((await t.call(c, "PUT", `/price-lists/${list.id}`, { name: "Wholesale", archived: true })).body.error).toBe("price_list_in_use");
    expect((await t.call(c, "PATCH", `/accounts/${cust.id}`, { priceListId: null })).status).toBe(200);
    expect((await t.call(c, "PUT", `/price-lists/${list.id}`, { name: "Wholesale", archived: true })).status).toBe(200);
    expect((await customer("Late Buyer", { priceListId: list.id })).body.error).toBe("price_list_archived");
    // An archived list prices nothing, so the sales screens fall back to the item's own rate.
    expect((await t.call(c, "GET", `/price-lists/${list.id}/rates`)).body).toEqual({});
  });
});

describe("sales audit: recompute after cancel", () => {
  it("puts stock and the order's delivered and invoiced quantities back as each document is cancelled", async () => {
    const it3 = await item("Cycle Shirt");
    await t.call(c, "POST", "/stock-journals", { kind: "adjustment", date: today(), lines: [{ itemId: it3.id, warehouseId: main, qty: "10", direction: "in", rate: "60" }] });
    const cust = (await customer("Cycle Retail")).body;
    const order = (await t.call(c, "POST", "/sales-orders", { customerId: cust.id, date: today(), lines: [{ itemId: it3.id, qty: "3", rate: "100" }] })).body;
    const ol = (await t.call(c, "GET", `/sales-orders/${order.id}`)).body.lines[0].id;
    const ch = (await t.call(c, "POST", "/delivery-notes", { customerId: cust.id, orderId: order.id, warehouseId: main, date: today(), lines: [{ itemId: it3.id, qty: "2", orderLineId: ol }] })).body;
    expect(await stockOf(it3.id)).toBe(8);
    const dl = (await t.call(c, "GET", `/delivery-notes/${ch.id}`)).body.lines[0].id;
    const inv = (await t.call(c, "POST", "/sales-invoices", { customerId: cust.id, orderId: order.id, date: today(), lines: [{ itemId: it3.id, qty: "2", rate: "100", orderLineId: ol, deliveryLineId: dl }] })).body;
    // The invoice takes no more stock: the challan already moved it.
    expect(await stockOf(it3.id)).toBe(8);
    const lines = async () => (await t.call(c, "GET", `/sales-orders/${order.id}`)).body.lines.map((l: { deliveredQty: string; invoicedQty: string }) => [Number(l.deliveredQty), Number(l.invoicedQty)]);
    expect(await lines()).toEqual([[2, 2]]);
    const il = (await t.call(c, "GET", `/sales-invoices/${inv.id}`)).body.lines[0].id;
    const cn = (await t.call(c, "POST", "/credit-notes", { invoiceId: inv.id, date: today(), reason: "one returned", lines: [{ invoiceLineId: il, qty: "1" }] })).body;
    expect(await stockOf(it3.id)).toBe(9);
    expect((await t.call(c, "POST", `/sales-invoices/${inv.id}/cancel`, { reason: "wrong bill" })).body.error).toBe("invoice_has_credit_notes");
    expect((await t.call(c, "POST", `/credit-notes/${cn.id}/cancel`, { reason: "undo return" })).status).toBe(200);
    expect(await stockOf(it3.id)).toBe(8);
    expect((await t.call(c, "POST", `/sales-invoices/${inv.id}/cancel`, { reason: "wrong bill" })).status).toBe(200);
    expect(await lines()).toEqual([[2, 0]]);
    expect((await t.call(c, "POST", `/delivery-notes/${ch.id}/cancel`, { reason: "not sent" })).status).toBe(200);
    expect(await lines()).toEqual([[0, 0]]);
    expect(await stockOf(it3.id)).toBe(10);
  });
});
