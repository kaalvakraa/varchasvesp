import {it, expect} from "vitest";
import {testApp} from "./helpers.js";

it("keeps posted HSN facts after an item master edit", async () => {
  const t = await testApp();
  try {
    const c = (await t.signup("gst-posted-facts", {gstin: "27AAPFU0939F1ZV"})).cookie;
    const call = (method: string, url: string, body?: unknown) => t.call(c, method, url, body);
    const groups = (await call("GET", "/accounts/groups")).body;
    const customer = (await call("POST", "/accounts", {name: "Snapshot buyer", stateCode: "27", groupId: groups.find((g: {key: string}) => g.key === "sundry_debtors").id})).body;
    const setup = (await call("GET", "/inventory/setup")).body;
    const item = (await call("POST", "/items", {name: "Posted garment", uomId: setup.uoms.find((u: {code: string}) => u.code === "PCS").id, hsn: "6109", gstRate: "18"})).body;
    await call("POST", "/stock-journals", {kind: "opening", lines: [{itemId: item.id, warehouseId: setup.warehouses[0].id, qty: "10", rate: "50"}]});
    const invoice = await call("POST", "/sales-invoices", {customerId: customer.id, date: "2026-11-20", lines: [{itemId: item.id, qty: "2", rate: "100"}]});
    expect(invoice.status).toBe(201);
    expect((await call("PATCH", `/items/${item.id}`, {hsn: "6205"})).status).toBe(200);
    const ret = await call("GET", "/gst/gstr1?period=112026");
    expect(ret.status).toBe(200);
    expect(ret.body.json.hsn.hsn_b2c).toEqual(expect.arrayContaining([expect.objectContaining({hsn_sc: "6109", txval: 200})]));
    expect(ret.body.json.hsn.hsn_b2c.some((r: {hsn_sc: string}) => r.hsn_sc === "6205")).toBe(false);
  } finally {await t.close();}
});

it("keeps the posted POS unit after item-master changes", async () => {
  const t = await testApp();
  try {
    const c = (await t.signup("pos-posted-facts", {gstin: "27AAPFU0939F1ZV"})).cookie;
    const call = (method: string, url: string, body?: unknown) => t.call(c, method, url, body);
    const setup = (await call("GET", "/inventory/setup")).body;
    const unit = setup.uoms.find((u: {code: string}) => u.code === "PCS");
    const alternative = setup.uoms.find((u: {id: string}) => u.id !== unit.id);
    const item = (await call("POST", "/items", {name: "POS snapshot garment", uomId: unit.id, hsn: "6109", gstRate: "18", saleRate: "100"})).body;
    await call("POST", "/stock-journals", {kind: "opening", lines: [{itemId: item.id, warehouseId: setup.warehouses[0].id, qty: "10", rate: "50"}]});
    const terminal = (await call("POST", "/pos/terminals", {name: "Snapshot terminal"})).body;
    await call("POST", "/pos/sessions", {terminalId: terminal.id});
    const bill = await call("POST", "/pos/bills", {terminalId: terminal.id, lines: [{itemId: item.id, qty: "2"}], payments: [{mode: "cash", amount: "236"}]});
    expect(bill.status).toBe(201);
    // The unit of an item with stock entries no longer changes (inventory audit): its posted quantities were counted in it.
    expect((await call("PATCH", `/items/${item.id}`, {uomId: alternative.id})).body.error).toBe("uom_locked");
    const [year, month] = (bill.body.date as string).split("-");
    const ret = await call("GET", `/gst/gstr1?period=${month}${year}`);
    expect(ret.status).toBe(200);
    expect(ret.body.json.hsn.hsn_b2c).toEqual(expect.arrayContaining([expect.objectContaining({hsn_sc: "6109", uqc: "PCS", qty: 2})]));
  } finally {await t.close();}
});
