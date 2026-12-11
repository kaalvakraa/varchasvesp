import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { testApp } from "./helpers.js";

// QA-B-004: a stock transfer could take the source store below zero (Main store 189.23 went to -999,809.77) with only a warning.
// Owner decision: refuse it by default. A business may allow it with a company setting (txn.allowNegativeTransfer), and
// changing that setting needs its own right (special.setNegativeStock) on top of the right to edit settings.

let t: Awaited<ReturnType<typeof testApp>>;
let c: string;
let tenantId: string;
const id: Record<string, string> = {};

const get = async (url: string) => (await t.call(c, "GET", url)).body;
const post = (url: string, body: unknown) => t.call(c, "POST", url, body);
const put = (body: unknown) => t.call(c, "PUT", "/settings/preferences", body);
const sql = () => t.ownerDb.client;
const stock = async (itemId: string, warehouseId: string) => {
  const rows = (await get("/reports/stock-summary?asOf=2026-12-31")).rows as { itemId: string; warehouses: { warehouseId: string; qty: string }[] }[];
  return Number(rows.find((r) => r.itemId === itemId)?.warehouses.find((w) => w.warehouseId === warehouseId)?.qty ?? 0);
};
const send = (qty: string) => post("/stock-transfers", { fromWarehouseId: id.main, toWarehouseId: id.shop, date: "2026-10-10", lines: [{ itemId: id.shirt, qty }] });

beforeAll(async () => {
  t = await testApp();
  const s = await t.signup("negtransfer");
  c = s.cookie as string; tenantId = s.body.tenantId;
  const setup = await get("/inventory/setup");
  id.main = setup.warehouses[0].id;
  id.shop = (await post("/warehouses", { name: "Shop 2" })).body.id;
  id.shirt = (await post("/items", { name: "Negative Shirt", uomId: setup.uoms.find((u: { code: string }) => u.code === "PCS").id, saleRate: "500" })).body.id;
  await post("/stock-journals", { kind: "opening", lines: [{ itemId: id.shirt, warehouseId: id.main, qty: "10", rate: "300" }] });
});
afterAll(() => t.close());

describe("stock transfers below zero", () => {
  it("are refused by default with a clear code, and nothing is saved", async () => {
    expect((await get("/settings/preferences"))["txn.allowNegativeTransfer"]).toBe(false);
    const r = await send("11");
    expect([r.status, r.body.error]).toEqual([409, "transfer_below_zero"]);
    expect(await stock(id.shirt, id.main)).toBe(10);
    expect(await get("/stock-transfers")).toEqual([]);
  });

  it("still allow a transfer that leaves exactly nothing behind", async () => {
    const r = await send("10");
    expect(r.status, JSON.stringify(r.body)).toBe(201);
    expect(await stock(id.shirt, id.main)).toBe(0);
    expect((await post(`/stock-transfers/${r.body.id}/cancel`, { reason: "Put back" })).status).toBe(200);
    expect(await stock(id.shirt, id.main)).toBe(10);
  });

  it("need their own right to switch on: the right to edit settings alone is not enough", async () => {
    await sql()`update roles set permissions = array_remove(permissions, 'special.setNegativeStock') where tenant_id = ${tenantId}::uuid and key = 'owner'`;
    const refused = await put({ "txn.allowNegativeTransfer": true });
    expect([refused.status, refused.body.error]).toEqual([403, "needs_negative_stock_right"]);
    expect((await get("/settings/preferences"))["txn.allowNegativeTransfer"]).toBe(false);
    await sql()`update roles set permissions = array_append(permissions, 'special.setNegativeStock') where tenant_id = ${tenantId}::uuid and key = 'owner'`;
  });

  it("go through, with the warning, once the business allows them, and the change is audited", async () => {
    const on = await put({ "txn.allowNegativeTransfer": true });
    expect(on.status, JSON.stringify(on.body)).toBe(200);
    const audit = await sql()`select count(*)::int as n from audit_log where tenant_id = ${tenantId}::uuid and entity = 'company_preferences' and after::text like '%allowNegativeTransfer%'`;
    expect(audit[0]!.n).toBeGreaterThan(0);
    const r = await send("12");
    expect(r.status, JSON.stringify(r.body)).toBe(201);
    expect(r.body.warnings).toEqual([expect.objectContaining({ itemId: id.shirt, warehouseId: id.main, qty: "-2.0000" })]);
    expect(await stock(id.shirt, id.main)).toBe(-2);
  });

  it("are refused again once the setting is switched back off", async () => {
    expect((await put({ "txn.allowNegativeTransfer": false })).status).toBe(200);
    expect((await send("1")).body.error).toBe("transfer_below_zero");
  });
});
