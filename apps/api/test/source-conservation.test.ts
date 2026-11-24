import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { businessDate } from "@varchasv/domain";
import { testApp } from "./helpers.js";

let t: Awaited<ReturnType<typeof testApp>>, cookie: string;
const id: Record<string, string> = {};
const date = businessDate();
const post = (url: string, body: unknown) => t.call(cookie, "POST", url, body);
const get = async (url: string) => (await t.call(cookie, "GET", url)).body;
beforeAll(async () => {
  t = await testApp();
  const signed = await t.signup("conservation");
  expect(signed.status, JSON.stringify(signed.body)).toBe(201);
  cookie = signed.cookie;
  const groups = await get("/accounts/groups");
  for (const [key, group] of [["customer", "sundry_debtors"], ["other", "sundry_debtors"], ["supplier", "sundry_creditors"]]) {
    id[key!] = (await post("/accounts", { name: key, groupId: groups.find((g: { key: string }) => g.key === group).id, stateCode: "27" })).body.id;
  }
  const setup = await get("/inventory/setup");
  id.warehouse = setup.warehouses[0].id;
  for (const key of ["item", "second"]) id[key] = (await post("/items", { name: key, uomId: setup.uoms.find((u: { code: string }) => u.code === "PCS").id, gstRate: "18", hsn: "6109", saleRate: "100" })).body.id;
  await post("/stock-journals", { kind: "opening", lines: [{ itemId: id.item, warehouseId: id.warehouse, qty: "200", rate: "50" }] });
});
afterAll(async () => { if (t) await t.close(); });
const order = async (customerId = id.customer) => {
  const r = await post("/sales-orders", { customerId, date, lines: [{ itemId: id.item, qty: "10", rate: "100" }] });
  expect(r.status).toBe(201);
  return get(`/sales-orders/${r.body.id}`);
};
const invoice = async (discount = "0") => {
  const r = await post("/sales-invoices", { customerId: id.customer, date, lines: [{ itemId: id.item, qty: "10", rate: "100", discount }] });
  expect(r.status).toBe(201);
  return get(`/sales-invoices/${r.body.id}`);
};
describe("source conservation", () => {
  it("refuses a direct invoice from a manually held order", async () => {
    const o = await order();
    await post(`/sales-orders/${o.id}/credit-hold`, {hold: true, reason: "Manual review"});
    const r = await post("/sales-invoices", {customerId: id.customer, orderId: o.id, date, lines: [{itemId: id.item, orderLineId: o.lines[0].id, qty: "1", rate: "100"}]});
    expect(r.body.error).toBe("order_on_credit_hold");
  });
  it("rechecks current exposure when dispatching an earlier released order", async () => {
    const groups = await get("/accounts/groups");
    const customer = (await post("/accounts", {name: "Exposure changed", groupId: groups.find((g: {key: string}) => g.key === "sundry_debtors").id, stateCode: "27", creditLimit: "2000", creditControl: "block"})).body.id;
    const o = await order(customer);
    expect((await post("/sales-invoices", {customerId: customer, date, overrideCredit: true, overrideReason: "Owner approval of separate supply", lines: [{itemId: id.item, qty: "20", rate: "100"}]})).status).toBe(201);
    const r = await post("/delivery-notes", {customerId: customer, orderId: o.id, date, lines: [{itemId: id.item, orderLineId: o.lines[0].id, qty: "1"}]});
    expect(r.body.error).toBe("credit_blocked");
  });
  it("refuses duplicate direct purchase-order source consumption", async () => {
    const po = await post("/purchase-orders", {supplierId: id.supplier, date, lines: [{itemId: id.item, qty: "10", rate: "100"}]});
    expect(po.status).toBe(201);
    const detail = await get(`/purchase-orders/${po.body.id}`);
    const r = await post("/purchase-bills", {supplierId: id.supplier, orderId: po.body.id, date, supplierInvoiceNo: "DIRECT-PO", supplierInvoiceDate: date,
      lines: [1,2].map(() => ({itemId: id.item, orderLineId: detail.lines[0].id, qty: "6", rate: "100"}))});
    expect(r.body.error).toBe("duplicate_source_line");
  });
  it("blocks held-order dispatch before any pick list exists", async () => {
    const o = await order();
    expect((await post(`/sales-orders/${o.id}/credit-hold`, { hold: true, reason: "Credit review" })).status).toBe(200);
    const r = await post("/delivery-notes", { customerId: id.customer, orderId: o.id, date, lines: [{ itemId: id.item, qty: "1", orderLineId: o.lines[0].id }] });
    expect(r.body.error).toBe("order_on_credit_hold");
    expect((await get(`/sales-orders/${o.id}`)).lines[0].deliveredQty).toBe("0.0000");
  });
  it.each(["invoice", "return"])("refuses duplicate delivery references in %s", async (kind) => {
    const note = (await post("/delivery-notes", { customerId: id.customer, date, lines: [{ itemId: id.item, qty: "10" }] })).body;
    const detail = await get(`/delivery-notes/${note.id}`);
    const r = kind === "invoice"
      ? await post("/sales-invoices", { customerId: id.customer, date, lines: [1, 2].map(() => ({ itemId: id.item, qty: "6", rate: "100", deliveryLineId: detail.lines[0].id })) })
      : await post(`/delivery-notes/${note.id}/returns`, { date, lines: [1, 2].map(() => ({ lineId: detail.lines[0].id, qty: "6" })) });
    expect(r.body.error).toBe("duplicate_source_line");
  });
  it("refuses duplicate purchase receipt references", async () => {
    const po = (await post("/purchase-orders", { supplierId: id.supplier, date, lines: [{ itemId: id.item, qty: "10", rate: "100" }] })).body;
    const pol = (await get(`/purchase-orders/${po.id}`)).lines[0];
    const duplicate = await post("/goods-receipts", { supplierId: id.supplier, orderId: po.id, date, lines: [1, 2].map(() => ({ itemId: id.item, qty: "6", orderLineId: pol.id })) });
    expect(duplicate.body.error).toBe("duplicate_source_line");
  });
  it("refuses duplicate purchase billing references", async () => {
    const receipt = (await post("/goods-receipts", { supplierId: id.supplier, date, lines: [{ itemId: id.item, qty: "10", rate: "100" }] })).body;
    const line = (await get(`/goods-receipts/${receipt.id}`)).lines[0];
    const r = await post("/purchase-bills", { supplierId: id.supplier, date, supplierInvoiceDate: date, supplierInvoiceNo: "DUPRECEIPT", lines: [1, 2].map(() => ({ itemId: id.item, qty: "6", rate: "100", receiptLineId: line.id })) });
    expect(r.body.error).toBe("duplicate_source_line");
  });
  it.each(["hold", "return"])("refuses duplicate receipt %s references", async (kind) => {
    const receipt = (await post("/goods-receipts", { supplierId: id.supplier, date, lines: [{ itemId: id.item, qty: kind === "hold" ? "0" : "10", hold: kind === "hold" ? "10" : "0", rate: "100" }] })).body;
    const detail = await get(`/goods-receipts/${receipt.id}`);
    const r = kind === "hold"
      ? await post(`/goods-receipts/${receipt.id}/release-hold`, { date, lines: [1, 2].map(() => ({ lineId: detail.lines[0].id, accept: "6", reject: "0" })) })
      : await post(`/goods-receipts/${receipt.id}/return`, { date, reason: "Wrong goods", lines: [1, 2].map(() => ({ lineId: detail.lines[0].id, qty: "6" })) });
    expect(r.body.error).toBe("duplicate_source_line");
  });
  it("serializes concurrent direct order consumption", async () => {
    const o = await order();
    const body = { customerId: id.customer, orderId: o.id, date, lines: [{ itemId: id.item, qty: "6", rate: "100", orderLineId: o.lines[0].id }] };
    const results = await Promise.all([post("/sales-invoices", body), post("/sales-invoices", body)]);
    expect(results.map((r) => r.status).sort()).toEqual([201, 400]);
    expect((await get(`/sales-orders/${o.id}`)).lines[0]).toMatchObject({ invoicedQty: "6.0000", deliveredQty: "6.0000" });
  });
  it("caps mixed goods and price credits and frees cancelled credit capacity", async () => {
    const inv = await invoice();
    const price = await post("/credit-notes", { invoiceId: inv.id, date, reason: "Price", goodsReturned: false, lines: [{ invoiceLineId: inv.lines[0].id, qty: "10", rate: "60" }] });
    expect(price.status).toBe(201);
    const body = { invoiceId: inv.id, date, reason: "Goods", lines: [{ invoiceLineId: inv.lines[0].id, qty: "5" }] };
    expect((await post("/credit-notes", body)).body.error).toBe("credit_above_invoice_value");
    expect((await post(`/credit-notes/${price.body.id}/cancel`, { reason: "Correction" })).status).toBe(200);
    expect((await post("/credit-notes", body)).status).toBe(201);
  });
  it("conserves original rounded tax through partial goods returns and cancellation", async () => {
    const created = await post("/sales-invoices", {customerId: id.customer, date, lines: [{itemId: id.item, qty: "2", rate: "100.06"}]});
    expect(created.status).toBe(201);
    const inv = await get(`/sales-invoices/${created.body.id}`);
    const body = {invoiceId: inv.id, date, reason: "Partial return", lines: [{invoiceLineId: inv.lines[0].id, qty: "1"}]};
    const first = await post("/credit-notes", body);
    expect(first.status, JSON.stringify(first.body)).toBe(201);
    const second = await post("/credit-notes", body);
    expect(second.status, JSON.stringify(second.body)).toBe(201);
    for (const field of ["taxable", "cgst", "sgst", "utgst", "igst", "cess", "total"]) {
      expect(Math.round((Number(first.body[field]) + Number(second.body[field])) * 100), field).toBe(Math.round(Number(inv[field]) * 100));
    }
    expect((await post(`/credit-notes/${second.body.id}/cancel`, {reason: "Redo return"})).status).toBe(200);
    const replacement = await post("/credit-notes", body);
    expect(replacement.status, JSON.stringify(replacement.body)).toBe(201);
    expect(replacement.body).toMatchObject({taxable: second.body.taxable, cgst: second.body.cgst, sgst: second.body.sgst, total: second.body.total});
  });
  it("conserves discounted net value across fractional partial goods returns", async () => {
    const created = await post("/sales-invoices", {customerId: id.customer, date, lines: [{itemId: id.item, qty: "3", rate: "100", discount: "0.01"}]});
    expect(created.status).toBe(201);
    const inv = await get(`/sales-invoices/${created.body.id}`);
    const notes = [];
    for (let i = 0; i < 3; i++) {
      const result = await post("/credit-notes", {invoiceId: inv.id, date, reason: "Return one", lines: [{invoiceLineId: inv.lines[0].id, qty: "1"}]});
      expect(result.status, JSON.stringify(result.body)).toBe(201);
      notes.push(result.body);
    }
    for (const field of ["taxable", "cgst", "sgst", "total"]) expect(Math.round(notes.reduce((sum, note) => sum + Number(note[field]), 0) * 100), field).toBe(Math.round(Number(inv[field]) * 100));
  });
  it("conserves invoice roundoff across mixed price and goods credits", async () => {
    const created = await post("/sales-invoices", {customerId: id.customer, date, lines: [{itemId: id.item, qty: "2", rate: "100.50"}]});
    expect(created.status).toBe(201);
    const inv = await get(`/sales-invoices/${created.body.id}`);
    const price = await post("/credit-notes", {invoiceId: inv.id, date, reason: "Half price", goodsReturned: false, lines: [{invoiceLineId: inv.lines[0].id, qty: "2", rate: "50.25"}]});
    expect(price.status, JSON.stringify(price.body)).toBe(201);
    const goodsBody = {invoiceId: inv.id, date, reason: "Return one", lines: [{invoiceLineId: inv.lines[0].id, qty: "1"}]};
    const goods = await post("/credit-notes", goodsBody);
    expect(goods.status, JSON.stringify(goods.body)).toBe(201);
    expect(Number(price.body.total) + Number(goods.body.total)).toBe(Number(inv.total));
    expect(Math.round((Number(price.body.roundOff) + Number(goods.body.roundOff)) * 100)).toBe(Math.round(Number(inv.roundOff) * 100));
    expect((await post("/credit-notes", goodsBody)).body.error).toBe("credit_above_invoice_value");
  });
  it("refuses duplicate dispatch references atomically", async () => {
    const o = await order();
    const r = await post("/delivery-notes", { customerId: id.customer, orderId: o.id, date, lines: [1, 2].map(() => ({ itemId: id.item, qty: "6", orderLineId: o.lines[0].id })) });
    expect(r.body.error).toBe("duplicate_source_line");
    expect((await get(`/sales-orders/${o.id}`)).lines[0].deliveredQty).toBe("0.0000");
  });
  it.each(["party", "parent", "item", "closed", "remaining"])("validates direct invoice order %s", async (kind) => {
    const o = await order(kind === "party" ? id.other : id.customer);
    const parent = kind === "parent" ? await order() : o;
    if (kind === "closed") expect((await post(`/sales-orders/${o.id}/close`, {})).status).toBe(200);
    const r = await post("/sales-invoices", { customerId: id.customer, orderId: parent.id, date, lines: [{ itemId: kind === "item" ? id.second : id.item, qty: kind === "remaining" ? "11" : "1", rate: "100", orderLineId: o.lines[0].id }] });
    expect(r.status).toBeGreaterThanOrEqual(400);
    expect(r.status).toBeLessThan(500);
    expect((await get(`/sales-orders/${o.id}`)).lines[0].invoicedQty).toBe("0.0000");
  });
  it("refuses order-line references without their parent", async () => {
    const o = await order();
    const r = await post("/sales-invoices", { customerId: id.customer, date, lines: [{ itemId: id.item, qty: "1", rate: "100", orderLineId: o.lines[0].id }] });
    expect(r.body.error).toBe("order_required");
  });
  it("caps price credits at original discounted value across concurrent notes", async () => {
    const inv = await invoice("100");
    const body = { invoiceId: inv.id, date, reason: "Price correction", goodsReturned: false, lines: [{ invoiceLineId: inv.lines[0].id, qty: "6", rate: "100" }] };
    const results = await Promise.all([post("/credit-notes", body), post("/credit-notes", body)]);
    expect(results.map((r) => r.status).sort()).toEqual([201, 400]);
    expect(results.find((r) => r.status === 400)!.body.error).toBe("credit_above_invoice_value");
  });
  it("refuses duplicate goods-credit references", async () => {
    const inv = await invoice();
    const r = await post("/credit-notes", { invoiceId: inv.id, date, reason: "Return", lines: [1, 2].map(() => ({ invoiceLineId: inv.lines[0].id, qty: "6" })) });
    expect(r.body.error).toBe("duplicate_source_line");
  });
  it("refuses duplicate purchase-return references", async () => {
    const r = await post("/purchase-bills", { supplierId: id.supplier, date, supplierInvoiceDate: date, supplierInvoiceNo: "CONSERVE", lines: [{ itemId: id.item, qty: "10", rate: "100" }] });
    expect(r.status).toBe(201);
    const bill = await get(`/purchase-bills/${r.body.id}`);
    const result = await post("/purchase-returns", { billId: bill.id, date, reason: "Return", lines: [1, 2].map(() => ({ billLineId: bill.lines[0].id, qty: "6" })) });
    expect(result.body.error).toBe("duplicate_source_line");
  });
  it("refuses duplicate job-work consumption", async () => {
    const sent = await post("/job-work/send", { date, jobWorkerId: id.supplier, process: "Test", lines: [{ itemId: id.item, qty: "10" }] });
    expect(sent.status).toBe(201);
    const r = await post("/job-work/receive", { date, sentChallanId: sent.body.challan.id, received: [{ itemId: id.second, qty: "1" }], consumed: [1, 2].map(() => ({ itemId: id.item, qty: "6" })) });
    expect(r.body.error).toBe("duplicate_source_line");
  });
  it("refuses POS void after a partial return", async () => {
    const terminal = (await post("/pos/terminals", { name: "Conservation" })).body;
    await post("/pos/sessions", { terminalId: terminal.id });
    const bill = (await post("/pos/bills", { terminalId: terminal.id, lines: [{ itemId: id.item, qty: "10" }], payments: [{ mode: "cash", amount: "1180" }] })).body;
    const detail = await get(`/pos/bills/${bill.id}`);
    const back = await post("/pos/returns", { billId: bill.id, terminalId: terminal.id, refundMode: "cash", lines: [{ lineId: detail.lines[0].id, qty: "3", reason: "other", grade: "A" }] });
    expect(back.status).toBe(201);
    expect((await post(`/pos/bills/${bill.id}/void`, { reason: "Correction" })).body.error).toBe("bill_has_returns");
    expect((await get(`/pos/bills/${bill.id}`)).status).toBe("paid");
  });
});
