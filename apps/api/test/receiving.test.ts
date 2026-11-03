import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { testApp } from "./helpers.js";

let t: Awaited<ReturnType<typeof testApp>>;
let c: string;
const id: Record<string, string> = {};

const get = async (url: string) => (await t.call(c, "GET", url)).body;
const post = (url: string, body: unknown) => t.call(c, "POST", url, body);
const stock = async (itemId: string, warehouseId?: string) => {
  const rows = ((await get("/reports/stock-summary?asOf=2026-12-31" + (warehouseId ? `&warehouseId=${warehouseId}` : ""))).rows as { itemId: string; qty: string }[]);
  return Number(rows.find((r) => r.itemId === itemId)?.qty ?? 0);
};

beforeAll(async () => {
  t = await testApp();
  c = (await t.signup("receiving", { gstin: "27AAPFU0939F1ZV" })).cookie;
  const groups: { id: string; key: string }[] = await get("/accounts/groups");
  id.mill = (await post("/accounts", { name: "Surat Mills", groupId: groups.find((g) => g.key === "sundry_creditors")!.id, gstin: "24AAACC1206D1ZM", stateCode: "24" })).body.id;
  const setup = await get("/inventory/setup");
  id.main = setup.warehouses[0].id;
  id.cloth = (await post("/items", { name: "Dyed cloth", uomId: setup.uoms.find((u: { code: string }) => u.code === "MTR")?.id ?? setup.uoms[0].id, gstRate: "5", hsn: "5208", purchaseRate: "100" })).body.id;
  const po = await post("/purchase-orders", { supplierId: id.mill, date: "2026-07-01", lines: [{ itemId: id.cloth, qty: "100", rate: "100" }] });
  id.po = po.body.id;
  id.poLine = (await get(`/purchase-orders/${id.po}`)).lines[0].id;
});
afterAll(() => t.close());

describe("receiving with exceptions", () => {
  let grn: { id: string };
  let line: { id: string; qty: string; holdQty: string; shortQty: string; damagedQty: string; challanQty: string };

  it("records what the challan said, what came short or damaged, and what goes on hold, and stocks only what was accepted", async () => {
    expect((await post("/goods-receipts", { supplierId: id.mill, orderId: id.po, date: "2026-07-10", lines: [{ itemId: id.cloth, orderLineId: id.poLine, qty: "50", challanQty: "100", short: "10", damaged: "5", hold: "20" }] })).body.error).toBe("challan_mismatch");
    const r = await post("/goods-receipts", { supplierId: id.mill, orderId: id.po, date: "2026-07-10", lines: [{ itemId: id.cloth, orderLineId: id.poLine, qty: "60", challanQty: "100", short: "10", damaged: "5", hold: "25" }] });
    expect(r.status).toBe(201);
    grn = r.body;
    line = (await get(`/goods-receipts/${grn.id}`)).lines[0];
    expect(line).toMatchObject({ qty: "60.0000", challanQty: "100.0000", shortQty: "10.0000", damagedQty: "5.0000", holdQty: "25.0000" });
    expect(await stock(id.cloth, id.main)).toBe(60);
    expect(await stock(id.cloth)).toBe(85); // 25 more sit on quality hold
  });

  it("counts held goods against the order, but not the short or damaged ones", async () => {
    const o = await get(`/purchase-orders/${id.po}`);
    expect(o.lines[0].receivedQty).toBe("85.0000");
    expect(o.status).toBe("partial");
  });

  it("lists goods waiting for inspection", async () => {
    const holds = await get("/goods-receipts/holds");
    expect(holds).toHaveLength(1);
    expect(holds[0]).toMatchObject({ item: "Dyed cloth", hold: "25.0000", supplier: "Surat Mills" });
  });

  it("passes some and rejects some, moving the passed goods into stock and sending the rest back", async () => {
    expect((await post(`/goods-receipts/${grn.id}/release-hold`, { date: "2026-07-12", lines: [{ lineId: line.id, accept: "20", reject: "10" }] })).body.error).toBe("more_than_on_hold");
    const r = await post(`/goods-receipts/${grn.id}/release-hold`, { date: "2026-07-12", lines: [{ lineId: line.id, accept: "15", reject: "5" }] });
    expect(r.status).toBe(200);
    const l = (await get(`/goods-receipts/${grn.id}`)).lines[0];
    expect(l).toMatchObject({ qty: "75.0000", holdQty: "5.0000", returnedQty: "5.0000" });
    expect(await stock(id.cloth, id.main)).toBe(75);
    expect(await stock(id.cloth)).toBe(80);
    expect((await get(`/purchase-orders/${id.po}`)).lines[0].receivedQty).toBe("80.0000"); // the 5 rejected are owed again
  });

  it("sends accepted goods back before they are billed, but not more than is unbilled", async () => {
    expect((await post(`/goods-receipts/${grn.id}/return`, { date: "2026-07-14", reason: "Wrong shade", lines: [{ lineId: line.id, qty: "80" }] })).body.error).toBe("more_than_unbilled");
    expect((await post(`/goods-receipts/${grn.id}/return`, { date: "2026-07-14", reason: "Wrong shade", lines: [{ lineId: line.id, qty: "10" }] })).status).toBe(200);
    expect(await stock(id.cloth, id.main)).toBe(65);
    const l = (await get(`/goods-receipts/${grn.id}`)).lines[0];
    expect(l).toMatchObject({ qty: "65.0000", returnedQty: "15.0000" });
  });

  it("totals what each supplier owes in credit or replacement", async () => {
    const r = await get("/reports/supplier-claims?from=2026-07-01&to=2026-07-31");
    // 10 short + 5 damaged + 15 sent back, 30 pieces at 100
    expect(r.suppliers[0]).toMatchObject({ supplier: "Surat Mills", value: "3000.00" });
    expect(r.suppliers[0].lines[0]).toMatchObject({ short: "10", damaged: "5", returned: "15" });
  });

  it("will not cancel a receipt that has had goods sent back", async () => {
    expect((await post(`/goods-receipts/${grn.id}/cancel`, { reason: "entered twice" })).body.error).toBe("receipt_has_returns");
  });
});
