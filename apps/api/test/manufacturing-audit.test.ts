import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { businessDate } from "@varchasv/domain";
import { testApp } from "./helpers.js";

let t: Awaited<ReturnType<typeof testApp>>;
let c: string;
const id: Record<string, string> = {};
const today = businessDate();

const get = async (url: string) => (await t.call(c, "GET", url)).body;
const post = (url: string, body: unknown) => t.call(c, "POST", url, body);
const put = (url: string, body: unknown) => t.call(c, "PUT", url, body);
const stock = async (itemId: string, warehouse?: string) => ((await get("/reports/stock-summary?asOf=2026-12-31")).rows as { itemId: string; warehouseId?: string; qty: string; value: string }[])
  .find((r) => r.itemId === itemId && (!warehouse || r.warehouseId === warehouse));

beforeAll(async () => {
  t = await testApp();
  c = (await t.signup("mfg-audit", { gstin: "27AAPFU0939F1ZV" })).cookie;
  const setup = await get("/inventory/setup");
  const uom = (code: string) => setup.uoms.find((u: { code: string }) => u.code === code).id;
  id.main = setup.warehouses[0].id;
  const item = async (name: string, u: string, rate: string, extra: object = {}) => (await post("/items", { name, uomId: uom(u), purchaseRate: rate, gstRate: "5", hsn: "5208", ...extra })).body.id;
  id.fabric = await item("Cotton fabric", "MTR", "120");
  id.button = await item("Shirt button", "PCS", "2");
  id.shirt = await item("Cotton shirt", "PCS", "0", { hsn: "6205", saleRate: "900" });
  id.old = await item("Old lining", "MTR", "50");
  id.service = (await post("/items", { name: "Stitching charge", kind: "service", uomId: uom("PCS"), hsn: "998821", gstRate: "5" })).body.id;
  await post("/stock-journals", { kind: "opening", date: "2026-10-01", lines: [
    { itemId: id.fabric, warehouseId: id.main, qty: "100", rate: "120" }, { itemId: id.button, warehouseId: id.main, qty: "500", rate: "2" },
    { itemId: id.old, warehouseId: id.main, qty: "10", rate: "50" },
  ] });
  expect((await t.call(c, "PATCH", `/items/${id.old}`, { archived: true })).status).toBe(200);
  const groups: { id: string; key: string }[] = await get("/accounts/groups");
  id.tailor = (await post("/accounts", { name: "Raju Tailors", groupId: groups.find((g) => g.key === "sundry_creditors")!.id, stateCode: "27" })).body.id;
  id.cutting = (await post("/work-centres", { name: "Cutting table", costPerHour: "240" })).body.id;
});
afterAll(() => t.close());

describe("manufacturing audit: work centres and BOMs", () => {
  it("refuses a second live work centre with the same name", async () => {
    expect((await post("/work-centres", { name: "CUTTING TABLE", costPerHour: "100" })).body.error).toBe("work_centre_name_taken");
    const other = (await post("/work-centres", { name: "Stitching line", costPerHour: "600" })).body;
    expect((await put(`/work-centres/${other.id}`, { name: "cutting table", costPerHour: "600" })).body.error).toBe("work_centre_name_taken");
    // Renaming a centre to its own name, or archiving it, is fine.
    expect((await put(`/work-centres/${other.id}`, { name: "Stitching line", costPerHour: "650.50" })).body).toMatchObject({ costPerHour: "650.50" });
  });

  it("refuses wastage over 100%, services, archived items and archived or zero-time operations", async () => {
    const bom = (lines: object[], extra: object = {}) => post("/boms", { itemId: id.shirt, outputQty: "1", makeDefault: false, lines, ...extra });
    for (const wastagePct of ["150", 100.5]) {
      const r = await bom([{ itemId: id.fabric, qty: "1", wastagePct }]);
      expect(r.status).toBe(400);
      expect(r.body.issues[0].message).toBe("invalid_pct");
    }
    expect((await bom([{ itemId: id.service, qty: "1" }])).body.error).toBe("service_has_no_stock");
    expect((await post("/boms", { itemId: id.service, outputQty: "1", lines: [{ itemId: id.fabric, qty: "1" }] })).body.error).toBe("service_has_no_stock");
    expect((await bom([{ itemId: id.old, qty: "1" }])).body.error).toBe("item_archived");
    expect((await bom([{ itemId: id.fabric, qty: "1" }], { operations: [{ name: "Cut", workCentreId: id.cutting, minutes: "0" }] })).body.error).toBe("invalid_minutes");
    const shut = (await post("/work-centres", { name: "Old press", costPerHour: "50" })).body;
    await put(`/work-centres/${shut.id}`, { name: "Old press", costPerHour: "50", archived: true });
    expect((await bom([{ itemId: id.fabric, qty: "1" }], { operations: [{ name: "Press", workCentreId: shut.id, minutes: "5" }] })).body.error).toBe("work_centre_archived");
  });

  it("costs a shirt from fabric with wastage, buttons and cutting time (worked example)", async () => {
    // 10 shirts: 16 m fabric + 10% wastage, 80 buttons, 60 min cutting at ₹240/h, ₹160 fixed overhead.
    const b = await post("/boms", {
      itemId: id.shirt, outputQty: "10", overhead: "160",
      lines: [{ itemId: id.fabric, qty: "16", wastagePct: "10" }, { itemId: id.button, qty: "80" }],
      operations: [{ name: "Cutting", workCentreId: id.cutting, minutes: "60" }],
    });
    expect(b.status).toBe(201);
    id.shirtBom = b.body.id;
    const detail = await get(`/boms/${id.shirtBom}`);
    // Per shirt: 1.76 m × 120 = 211.20, 8 buttons × 2 = 16, overhead (160 + 240) ÷ 10 = 40 → 267.20
    expect(detail).toMatchObject({ overheadPerBatch: "400.00", cost: { unitCost: "267.2000", overheadPerUnit: "40.00" } });
  });
});

describe("manufacturing audit: production orders", () => {
  it("refuses stores that can't hold production, an unknown sales order and an unknown store (no server error)", async () => {
    const order = (extra: object) => post("/production-orders", { itemId: id.shirt, qty: "10", date: "2026-10-05", ...extra });
    const spare = (await post("/warehouses", { name: "Old godown" })).body;
    await t.call(c, "PATCH", `/warehouses/${spare.id}`, { archived: true });
    expect((await order({ targetWarehouseId: spare.id })).body.error).toBe("warehouse_archived");
    expect((await order({ sourceWarehouseId: "00000000-0000-4000-8000-000000000000" })).body.error).toBe("unknown_warehouse");
    expect((await order({ salesOrderId: "00000000-0000-4000-8000-000000000000" })).body.error).toBe("unknown_sales_order");
    // A job worker's store is made by the first job-work challan; nothing is made in it.
    await post("/job-work/send", { date: "2026-10-05", jobWorkerId: id.tailor, lines: [{ itemId: id.button, qty: "10" }] });
    const jw = (await get("/inventory/setup")).warehouses.find((w: { jobWorkerId: string | null }) => w.jobWorkerId);
    expect((await order({ targetWarehouseId: jw.id })).body.error).toBe("warehouse_not_for_production");
  });

  it("refuses issues and output dated before the order, and costs the output (worked example)", async () => {
    const o = (await post("/production-orders", { itemId: id.shirt, qty: "10", date: "2026-10-06", release: true })).body;
    expect((await post(`/production-orders/${o.id}/issue`, { date: "2026-10-05", lines: [{ itemId: id.button, qty: "4" }] })).body.error).toBe("date_before_order");
    expect((await post(`/production-orders/${o.id}/issue`, { date: "2026-10-06", lines: [{ itemId: id.service, qty: "1" }] })).body.error).toBe("service_has_no_stock");
    expect((await post(`/production-orders/${o.id}/complete`, { date: "2026-10-05", goodQty: "10" })).body.error).toBe("date_before_order");
    // 4 spare buttons (₹8) issued, then 10 good shirts: 17.6 m × 120 = 2,112 + 80 buttons 160 + overhead 400 + 8 = 2,680 ÷ 10
    expect((await post(`/production-orders/${o.id}/issue`, { date: "2026-10-06", lines: [{ itemId: id.button, qty: "4" }] })).status).toBe(200);
    const done = await post(`/production-orders/${o.id}/complete`, { date: "2026-10-06", goodQty: "10" });
    expect(done.body.unitCost).toBe("268.0000");
    expect(await stock(id.shirt)).toMatchObject({ qty: "10.0000", value: "2680.00" });
    expect((await stock(id.fabric))!.qty).toBe("82.4000");
  });

  it("asks for the change-date right before a production entry dated in the past", async () => {
    const role = (await post("/roles", { name: "Floor clerk", permissions: ["inventory.view", "inventory.create", "inventory.edit"] })).body;
    const inv = await post("/invitations", { email: `floor-${t.run}@test.varchasv.in`, roleId: role.id });
    const clerk = (await t.call("", "POST", "/invitations/accept", { token: inv.body.inviteUrl.split("/invite/")[1], name: "Floor", password: "ledger-balanced-1" })).cookie as string;
    const past = await t.call(clerk, "POST", "/production-orders", { itemId: id.shirt, qty: "1", date: "2026-10-01" });
    expect(past.status).toBe(403);
    expect(past.body.error).toBe("needs_change_date");
    expect((await t.call(clerk, "POST", "/production-orders", { itemId: id.shirt, qty: "1", date: today })).status).toBe(201);
    expect((await t.call(clerk, "POST", "/job-work/send", { date: "2026-10-01", jobWorkerId: id.tailor, lines: [{ itemId: id.button, qty: "1" }] })).body.error).toBe("needs_change_date");
  });
});

describe("manufacturing audit: job work", () => {
  it("refuses duplicate lines, services, a job worker's own store and a receipt dated before the challan", async () => {
    const send = (extra: object) => post("/job-work/send", { date: "2026-10-08", jobWorkerId: id.tailor, lines: [{ itemId: id.fabric, qty: "5" }], ...extra });
    expect((await send({ lines: [{ itemId: id.fabric, qty: "2" }, { itemId: id.fabric, qty: "3" }] })).body.error).toBe("duplicate_line");
    expect((await send({ lines: [{ itemId: id.service, qty: "1" }] })).body.error).toBe("service_has_no_stock");
    const jw = (await get("/inventory/setup")).warehouses.find((w: { jobWorkerId: string | null }) => w.jobWorkerId);
    expect((await send({ fromWarehouseId: jw.id })).body.error).toBe("warehouse_not_for_job_work");
    const sent = await send({});
    expect(sent.status).toBe(201);
    const back = (extra: object) => post("/job-work/receive", { date: "2026-10-09", sentChallanId: sent.body.challan.id, charges: "100", received: [{ itemId: id.fabric, qty: "5" }], consumed: [{ itemId: id.fabric, qty: "5" }], ...extra });
    expect((await back({ date: "2026-10-07" })).body.error).toBe("date_before_challan");
    expect((await back({ toWarehouseId: jw.id })).body.error).toBe("warehouse_not_for_job_work");
    // 5 m at ₹120 back with ₹100 charges: (600 + 100) ÷ 5 = ₹140 a metre.
    const ok = await back({});
    expect(ok.status).toBe(201);
    expect(ok.body.rate).toBe("140.0000");
  });
});

describe("manufacturing audit: entries in a locked period", () => {
  it("refuses an issue or a completion dated in a locked period, as for any other dated entry", async () => {
    const o = (await post("/production-orders", { itemId: id.shirt, qty: "2", date: "2026-10-06", release: true })).body;
    const fy = ((await get("/fiscal-years")) as { id: string; startsOn: string; endsOn: string }[]).find((y) => y.startsOn <= "2026-10-07" && y.endsOn >= "2026-10-07")!;
    expect((await t.call(c, "PATCH", `/fiscal-years/${fy.id}`, { lockedUpTo: "2026-10-08" })).status).toBe(200);
    expect((await post(`/production-orders/${o.id}/issue`, { date: "2026-10-07", lines: [{ itemId: id.button, qty: "1" }] })).body.error).toBe("period_locked");
    expect((await post(`/production-orders/${o.id}/complete`, { date: "2026-10-07", goodQty: "2" })).body.error).toBe("period_locked");
    expect((await t.call(c, "PATCH", `/fiscal-years/${fy.id}`, { lockedUpTo: null })).status).toBe(200);
    expect((await post(`/production-orders/${o.id}/issue`, { date: "2026-10-07", lines: [{ itemId: id.button, qty: "1" }] })).status).toBe(200);
  });
});
