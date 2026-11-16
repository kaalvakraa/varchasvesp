import { afterAll, beforeAll, expect, it } from "vitest";
import { businessDate } from "@varchasv/domain";
import { testApp } from "./helpers.js";

let t: Awaited<ReturnType<typeof testApp>>, owner: string, other: string;
let orderId: string, lineId: string, itemId: string, customerId: string, cashId: string;
const today = businessDate();
const call = (method: string, url: string, body?: unknown) => t.call(owner, method, url, body);
beforeAll(async () => {
  t = await testApp();
  owner = (await t.signup("order-history")).cookie!;
  other = (await t.signup("order-history-other")).cookie!;
  const groups = (await call("GET", "/accounts/groups")).body as { id: string; key: string }[];
  customerId = (await call("POST", "/accounts", { name: "Timeline customer", groupId: groups.find((g) => g.key === "sundry_debtors")!.id, stateCode: "27" })).body.id;
  const accounts = (await call("GET", "/accounts")).body as { id: string; groupId: string }[];
  cashId = accounts.find((a) => a.groupId === groups.find((g) => g.key === "cash_in_hand")!.id)!.id;
  const setup = (await call("GET", "/inventory/setup")).body;
  itemId = (await call("POST", "/items", { name: "Timeline item", uomId: setup.uoms.find((u: { code: string }) => u.code === "PCS").id, gstRate: "5", saleRate: "100" })).body.id;
  expect((await call("POST", "/stock-journals", { kind: "opening", lines: [{ itemId, warehouseId: setup.warehouses[0].id, qty: "20", rate: "50" }] })).status).toBe(201);
  const order = await call("POST", "/sales-orders", { customerId, date: today, lines: [{ itemId, qty: "5", rate: "100" }] });
  expect(order.status).toBe(201); orderId = order.body.id;
  lineId = (await call("GET", `/sales-orders/${orderId}`)).body.lines[0].id;
});
afterAll(() => t.close());

it("retains old and new promised dates with the line and reason", async () => {
  const set = (promisedOn: string, note: string) => call("PUT", `/sales-orders/${orderId}/lines/${lineId}/promise`, { promisedOn, note });
  expect((await set("2026-12-20", "Supplier confirmed")).status).toBe(200);
  expect((await set("2026-12-23", "Supplier delayed")).status).toBe(200);
  const history = (await call("GET", `/sales-orders/${orderId}/timeline`)).body;
  expect(history.entries.filter((e: { code: string }) => e.code === "promise_changed")).toEqual(expect.arrayContaining([
    expect.objectContaining({ lineId, lineRef: "1. Timeline item", previousPromisedOn: "2026-12-20", promisedOn: "2026-12-23", reason: "Supplier delayed" }),
  ]));
});

it("keeps computed promise history when recalculation replaces its rows", async () => {
  const order = await call("POST", "/sales-orders", { customerId, date: today, lines: [{ itemId, qty: "2", rate: "100" }] });
  expect(order.status).toBe(201);
  expect((await call("POST", `/sales-orders/${order.body.id}/promise`)).status).toBe(200);
  expect((await call("POST", `/sales-orders/${order.body.id}/promise`)).status).toBe(200);
  const history = (await call("GET", `/sales-orders/${order.body.id}/timeline`)).body;
  expect(history.entries.filter((e: { code: string }) => e.code === "promise_changed")).toEqual(expect.arrayContaining([
    expect.objectContaining({ promisedOn: today, source: "stock", qty: "2.0000" }),
  ]));
});

it("shows only the receipt allocation belonging to this order and retains cancellation", async () => {
  const invoice = await call("POST", "/sales-invoices", { customerId, orderId, date: today, lines: [{ itemId, orderLineId: lineId, qty: "5", rate: "100" }] });
  expect(invoice.status, JSON.stringify(invoice.body)).toBe(201);
  const invoiceDetail = (await call("GET", `/sales-invoices/${invoice.body.id}`)).body;
  const voucherId = invoiceDetail.invoice?.voucherId ?? invoiceDetail.voucherId;
  expect(voucherId).toBeTruthy();
  const receipt = await call("POST", "/bill-receipts", { kind: "receivable", partyId: customerId, accountId: cashId, date: today, amount: "200", allocations: [{ billVoucherId: voucherId, amount: "125" }] });
  expect(receipt.status, JSON.stringify(receipt.body)).toBe(201);
  const history = (await call("GET", `/sales-orders/${orderId}/timeline`)).body;
  expect(history.entries).toEqual(expect.arrayContaining([expect.objectContaining({ code: "receipt_allocated", amount: "125.00", invoiceRef: invoice.body.number })]));
  const cancelled = await call("POST", `/vouchers/${receipt.body.voucher.id}/cancel`, { reason: "Receipt entered twice" });
  expect(cancelled.status, JSON.stringify(cancelled.body)).toBe(200);
  const after = (await call("GET", `/sales-orders/${orderId}/timeline`)).body;
  expect(after.entries).toEqual(expect.arrayContaining([expect.objectContaining({ code: "receipt_cancelled", amount: "125.00", reason: "Receipt entered twice" })]));
  expect(after.entries.filter((e: { code: string }) => e.code === "receipt_allocated")).toHaveLength(1);
  expect((await t.call(other, "GET", `/sales-orders/${orderId}/timeline`)).status).toBe(404);
});
