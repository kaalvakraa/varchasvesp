import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { businessDate } from "@varchasv/domain";
import { testApp } from "./helpers.js";

let t: Awaited<ReturnType<typeof testApp>>;
let c: string;
let pcs: string;
let box: string;
let main: string;
const today = () => businessDate();
const day = (offset: number) => businessDate(new Date(Date.now() + offset * 86_400_000));

beforeAll(async () => {
  t = await testApp();
  c = (await t.signup("inventory-audit")).cookie;
  const setup = (await t.call(c, "GET", "/inventory/setup")).body;
  pcs = setup.uoms.find((u: { code: string }) => u.code === "PCS").id;
  box = setup.uoms.find((u: { code: string }) => u.code === "BOX").id;
  main = setup.warehouses.find((w: { isDefault: boolean }) => w.isDefault).id;
});
afterAll(() => t.close());

const item = (name: string, extra: Record<string, unknown> = {}) => t.call(c, "POST", "/items", { name, uomId: pcs, hsn: "6109", gstRate: "5", ...extra });
const adjust = (itemId: string, qty: string, direction: "in" | "out", warehouseId = main) =>
  t.call(c, "POST", "/stock-journals", { kind: "adjustment", date: today(), lines: [{ itemId, warehouseId, qty, direction, ...(direction === "in" ? { rate: "100" } : {}) }] });

describe("inventory audit: item codes", () => {
  it("refuses a barcode, SKU or short code that already finds another item, on create and on edit", async () => {
    const a = (await item("Code Tee A", { sku: "TEE-A", barcode: "8900000000011", shortCode: "TA" })).body;
    expect((await item("Code Tee B", { barcode: "8900000000011" })).body.error).toBe("barcode_in_use");
    // A SKU differing only in capitals, or equal to another item's barcode, would scan to the wrong item.
    expect((await item("Code Tee C", { sku: "tee-a" })).body.error).toBe("sku_taken");
    expect((await item("Code Tee D", { sku: "8900000000011" })).body.error).toBe("sku_taken");
    expect((await item("Code Tee E", { shortCode: "ta" })).body.error).toBe("short_code_taken");
    const b = (await item("Code Tee F", { sku: "TEE-F" })).body;
    expect((await t.call(c, "PATCH", `/items/${b.id}`, { sku: "TEE-A" })).body.error).toBe("sku_taken");
    expect((await t.call(c, "PATCH", `/items/${b.id}`, { barcode: "TEE-A" })).body.error).toBe("barcode_in_use");
    // Another code added to an item counts too.
    expect((await t.call(c, "POST", `/items/${a.id}/barcodes`, { code: "OLD-LABEL-1" })).status).toBe(201);
    expect((await t.call(c, "PATCH", `/items/${b.id}`, { barcode: "OLD-LABEL-1" })).body.error).toBe("barcode_in_use");
    // An item keeps its own codes on an edit.
    expect((await t.call(c, "PATCH", `/items/${a.id}`, { name: "Code Tee A1", sku: "TEE-A", barcode: "8900000000011" })).status).toBe(200);
  });

  it("stores a cleared SKU or barcode as empty, so two items can both be without one", async () => {
    const a = (await item("Blank Code A", { sku: "BLANK-A" })).body;
    const b = (await item("Blank Code B", { sku: "BLANK-B" })).body;
    expect((await t.call(c, "PATCH", `/items/${a.id}`, { sku: "", barcode: " " })).body).toMatchObject({ sku: null, barcode: null });
    expect((await t.call(c, "PATCH", `/items/${b.id}`, { sku: "" })).body).toMatchObject({ sku: null });
  });
});

describe("inventory audit: rates and units", () => {
  it("refuses a sale rate above the MRP, on create and when either changes later", async () => {
    expect((await item("Mrp Shirt", { saleRate: "1200", mrp: "999" })).body.error).toBe("above_mrp");
    const ok = (await item("Mrp Shirt 2", { saleRate: "900", mrp: "999" })).body;
    expect((await t.call(c, "PATCH", `/items/${ok.id}`, { saleRate: "1000" })).body.error).toBe("above_mrp");
    expect((await t.call(c, "PATCH", `/items/${ok.id}`, { mrp: "850" })).body.error).toBe("above_mrp");
    expect((await t.call(c, "PATCH", `/items/${ok.id}`, { mrp: "999", saleRate: "999" })).status).toBe(200);
    // An item without an MRP has no ceiling.
    expect((await item("No Mrp Shirt", { saleRate: "5000" })).status).toBe(201);
  });

  it("refuses an unknown unit, and a unit change once the item has stock entries", async () => {
    const fresh = (await item("Unit Tee")).body;
    expect((await t.call(c, "PATCH", `/items/${fresh.id}`, { uomId: "00000000-0000-4000-8000-000000000000" })).body.error).toBe("unknown_uom");
    expect((await t.call(c, "PATCH", `/items/${fresh.id}`, { uomId: box })).status).toBe(200);
    expect((await adjust(fresh.id, "3", "in")).status).toBe(201);
    const locked = await t.call(c, "PATCH", `/items/${fresh.id}`, { uomId: pcs });
    expect([locked.status, locked.body.error]).toEqual([400, "uom_locked"]);
  });
});

describe("inventory audit: stock journals and warehouses", () => {
  it("refuses new stock on an archived item, but lets its remaining stock be written off", async () => {
    const it2 = (await item("Retired Tee")).body;
    expect((await adjust(it2.id, "5", "in")).status).toBe(201);
    await t.call(c, "PATCH", `/items/${it2.id}`, { archived: true });
    expect((await adjust(it2.id, "1", "in")).body.error).toBe("item_archived");
    expect((await adjust(it2.id, "5", "out")).status).toBe(201);
    const stock = (await t.call(c, "GET", `/items/${it2.id}`)).body.stock;
    expect(stock.reduce((s: number, p: { qty: string }) => s + Number(p.qty), 0)).toBe(0);
  });

  it("needs the date rights to back-date or future-date a stock journal, as other stock documents do", async () => {
    const it3 = (await item("Rights Tee")).body;
    const role = (await t.call(c, "POST", "/roles", { name: "Store clerk", permissions: ["inventory.view", "inventory.create"] })).body;
    const inv = await t.call(c, "POST", "/invitations", { email: `clerk-${t.run}@test.varchasv.in`, roleId: role.id });
    const clerk = (await t.call("", "POST", "/invitations/accept", { token: inv.body.inviteUrl.split("/invite/")[1], name: "Clerk", password: "ledger-balanced-1" })).cookie as string;
    const post = (date: string) => t.call(clerk, "POST", "/stock-journals", { kind: "adjustment", date, lines: [{ itemId: it3.id, warehouseId: main, qty: "1", direction: "in", rate: "10" }] });
    expect((await post(today())).status).toBe(201);
    expect((await post(day(-2))).body.error).toBe("needs_change_date");
    expect((await post(day(2))).body.error).toBe("needs_future_date");
  });

  it("renames a warehouse, keeps names unique, and archives one only when it is empty and not built in", async () => {
    const w = (await t.call(c, "POST", "/warehouses", { name: "Back room" })).body;
    expect((await t.call(c, "POST", "/warehouses", { name: "Side room", branchId: "00000000-0000-4000-8000-000000000000" })).body.error).toBe("unknown_branch");
    expect((await t.call(c, "PATCH", `/warehouses/${w.id}`, { name: "Back store" })).body.name).toBe("Back store");
    expect((await t.call(c, "PATCH", `/warehouses/${w.id}`, { name: "main STORE" })).body.error).toBe("warehouse_name_taken");
    expect((await t.call(c, "PATCH", `/warehouses/${main}`, { archived: true })).body.error).toBe("warehouse_built_in");
    const it4 = (await item("Room Tee")).body;
    expect((await adjust(it4.id, "2", "in", w.id)).status).toBe(201);
    expect((await t.call(c, "PATCH", `/warehouses/${w.id}`, { archived: true })).body.error).toBe("warehouse_has_stock");
    expect((await adjust(it4.id, "2", "out", w.id)).status).toBe(201);
    expect((await t.call(c, "PATCH", `/warehouses/${w.id}`, { archived: true })).body.archived).toBe(true);
    expect((await adjust(it4.id, "1", "in", w.id)).body.error).toBe("warehouse_archived");
    expect((await t.call(c, "PATCH", `/warehouses/${w.id}`, { archived: false })).body.archived).toBe(false);
  });

  it("recomputes stock and value after a journal is cancelled", async () => {
    const it5 = (await item("Recompute Tee")).body;
    await adjust(it5.id, "10", "in");
    const out = (await adjust(it5.id, "4", "out")).body;
    let pos = (await t.call(c, "GET", `/items/${it5.id}`)).body.stock[0];
    expect([pos.qty, pos.value]).toEqual(["6.0000", "600.00"]);
    expect((await t.call(c, "POST", `/stock-journals/${out.id}/cancel`, { reason: "entered twice" })).status).toBe(200);
    pos = (await t.call(c, "GET", `/items/${it5.id}`)).body.stock[0];
    expect([pos.qty, pos.value]).toEqual(["10.0000", "1000.00"]);
    const summary = (await t.call(c, "GET", "/reports/stock-summary")).body.rows.find((r: { itemId: string }) => r.itemId === it5.id);
    expect(Number(summary.qty)).toBe(10);
  });
});
