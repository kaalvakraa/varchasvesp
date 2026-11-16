import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { sql } from "drizzle-orm";
import { businessDate } from "@varchasv/domain";
import { testApp } from "./helpers.js";

let t: Awaited<ReturnType<typeof testApp>>;
let owner: string;
let other: string;
let viewer: string;
let buyer: string;
const id: Record<string, string> = {};
const today = businessDate();
const call = (c: string, m: string, u: string, b?: unknown) => t.call(c, m, u, b);
const get = (c: string, u: string) => call(c, "GET", u);
const post = (c: string, u: string, b: unknown = {}) => call(c, "POST", u, b);
const put = (c: string, u: string, b: unknown = {}) => call(c, "PUT", u, b);
const patch = (c: string, u: string, b: unknown = {}) => call(c, "PATCH", u, b);

async function invite(role: string, tag: string) {
  const roles = (await get(owner, "/roles")).body as { id: string; key: string }[];
  const inv = await post(owner, "/invitations", { email: `${tag}-${t.run}@test.varchasv.in`, roleId: roles.find((r) => r.key === role)!.id });
  return (await call("", "POST", "/invitations/accept", { token: inv.body.inviteUrl.split("/invite/")[1], name: tag, password: "ledger-balanced-1" })).cookie as string;
}
const group = async (c: string, key: string) => ((await get(c, "/accounts/groups")).body as { id: string; key: string }[]).find((g) => g.key === key)!.id;
const debtor = async (c: string, name: string, extra: Record<string, unknown> = {}) => {
  const r = await post(c, "/accounts", { name, groupId: await group(c, "sundry_debtors"), stateCode: "27", ...extra });
  expect(r.status, JSON.stringify(r.body)).toBe(201);
  return r.body.id as string;
};
const creditor = async (c: string, name: string) => {
  const r = await post(c, "/accounts", { name, groupId: await group(c, "sundry_creditors"), gstin: "29AAGCB7383J1Z4" });
  expect(r.status, JSON.stringify(r.body)).toBe(201);
  return r.body.id as string;
};
const newItem = async (c: string, name: string, barcode: string, stock: string, wh = id.main) => {
  const setup = (await get(c, "/inventory/setup")).body;
  const r = await post(c, "/items", { name, hsn: "6205", gstRate: "5", uomId: setup.uoms.find((u: { code: string }) => u.code === "PCS").id, saleRate: "500", purchaseRate: "300", barcode });
  expect(r.status, JSON.stringify(r.body)).toBe(201);
  if (stock !== "0") expect((await post(c, "/stock-journals", { kind: "opening", lines: [{ itemId: r.body.id, warehouseId: wh, qty: stock, rate: "300" }] })).status).toBe(201);
  return r.body.id as string;
};
const check = async (key: string) => ((await get(owner, "/reports/checks")).body.checks as { key: string; ok: boolean; items: { ref: string; detail: string }[] }[]).find((x) => x.key === key)!;
const sqlRows = async <T extends Record<string, unknown>>(q: ReturnType<typeof sql>) => [...(await t.ownerDb.db.execute<T>(q))];

beforeAll(async () => {
  t = await testApp();
  owner = (await t.signup("slice7", { gstin: "27AAPFU0939F1ZV" })).cookie as string;
  other = (await t.signup("slice7other", { gstin: "27AAPFU0939F1ZV" })).cookie as string;
  viewer = await invite("viewer", "s7viewer");
  buyer = await invite("purchase", "s7buyer");
  id.main = (await get(owner, "/inventory/setup")).body.warehouses[0].id;
  id.shop = await debtor(owner, "Slice Seven Shop");
});
afterAll(() => t.close());

// ---- editing the lines of an open order ----------------------------------------------------------------------

describe("editing the lines of an open sales order", () => {
  const makeOrder = async (customerId: string, lines: { itemId: string; qty: string; rate?: string }[]) => {
    const o = await post(owner, "/sales-orders", { customerId, date: today, lines: lines.map((l) => ({ rate: "500", ...l })) });
    expect(o.status, JSON.stringify(o.body)).toBe(201);
    const doc = (await get(owner, `/sales-orders/${o.body.id}`)).body;
    return { id: o.body.id as string, lines: doc.lines as { id: string; itemId: string; qty: string; rate: string }[] };
  };
  const edit = (orderId: string, lines: unknown[], extra: Record<string, unknown> = {}, c = owner) => put(c, `/sales-orders/${orderId}/lines`, { lines, ...extra });
  const held = async (orderId: string) => (await get(owner, `/sales-orders/${orderId}/reservations`)).body.lines.map((l: { held: string }) => l.held) as string[];
  const codes = async (orderId: string) => ((await get(owner, `/sales-orders/${orderId}/timeline`)).body.entries as { code: string; reason?: string }[]);

  it("changes quantity and rate, works the tax and total out again, and writes it to the order's history", async () => {
    const a = await newItem(owner, "Edit Shirt", "8905000000011", "100");
    const o = await makeOrder(id.shop, [{ itemId: a, qty: "10" }]);
    const r = await edit(o.id, [{ id: o.lines[0]!.id, itemId: a, qty: "12", rate: "520" }], { reason: "Customer asked for more" });
    expect(r.status, JSON.stringify(r.body)).toBe(200);
    // 12 x 520 = 6240, plus 5% GST = 6552
    expect(r.body).toMatchObject({ changed: true, total: "6552.00" });
    const doc = (await get(owner, `/sales-orders/${o.id}`)).body;
    expect(doc).toMatchObject({ total: "6552.00", taxable: "6240.00" });
    expect(doc.lines[0]).toMatchObject({ qty: "12.0000", rate: "520.0000", taxable: "6240.00" });
    const line = (await codes(o.id)).find((e) => e.code === "line_changed")!;
    expect(line.reason).toContain("qty 10 to 12");
    expect(line.reason).toContain("Customer asked for more");
  });

  it("says nothing changed when the same lines come back", async () => {
    const a = await newItem(owner, "Same Shirt", "8905000000028", "50");
    const o = await makeOrder(id.shop, [{ itemId: a, qty: "5" }]);
    const r = await edit(o.id, [{ id: o.lines[0]!.id, itemId: a, qty: "5", rate: "500" }]);
    expect(r.body).toMatchObject({ changed: false });
    expect((await codes(o.id)).some((e) => e.code === "line_changed")).toBe(false);
  });

  it("gives back reserved stock when the quantity falls, and sets more aside when it grows", async () => {
    const a = await newItem(owner, "Reserve Shirt", "8905000000035", "20");
    const o = await makeOrder(id.shop, [{ itemId: a, qty: "10" }]);
    expect((await post(owner, `/sales-orders/${o.id}/reserve`)).status).toBe(200);
    expect(await held(o.id)).toEqual(["10.0000"]);
    expect((await edit(o.id, [{ id: o.lines[0]!.id, itemId: a, qty: "6", rate: "500" }])).status).toBe(200);
    expect(await held(o.id)).toEqual(["6.0000"]);
    expect((await get(owner, `/availability?itemIds=${a}&asOf=${today}`)).body).toBeTruthy();
    const freed = (await codes(o.id)).find((e) => e.code === "released")!;
    expect(freed.reason).toBe("order_edited");
    // Growing it sets the extra pieces aside again, because the order had been reserved.
    expect((await edit(o.id, [{ id: o.lines[0]!.id, itemId: a, qty: "15", rate: "500" }])).status).toBe(200);
    expect(await held(o.id)).toEqual(["15.0000"]);
    // Not past what is free: 20 in stock, 15 held, so only 5 more can be set aside.
    expect((await edit(o.id, [{ id: o.lines[0]!.id, itemId: a, qty: "30", rate: "500" }])).status).toBe(200);
    expect(await held(o.id)).toEqual(["20.0000"]);
  });

  it("does not reserve for an order that was never reserved", async () => {
    const a = await newItem(owner, "Unreserved Shirt", "8905000000042", "20");
    const o = await makeOrder(id.shop, [{ itemId: a, qty: "4" }]);
    expect((await edit(o.id, [{ id: o.lines[0]!.id, itemId: a, qty: "8", rate: "500" }])).status).toBe(200);
    expect(await held(o.id)).toEqual(["0.0000"]);
  });

  it("adds a line (reserved when the order was) and removes a line, taking its stock with it", async () => {
    const a = await newItem(owner, "Add A", "8905000000059", "30");
    const b = await newItem(owner, "Add B", "8905000000066", "30");
    const o = await makeOrder(id.shop, [{ itemId: a, qty: "5" }]);
    await post(owner, `/sales-orders/${o.id}/reserve`);
    const r = await edit(o.id, [{ id: o.lines[0]!.id, itemId: a, qty: "5", rate: "500" }, { itemId: b, qty: "7", rate: "400" }]);
    expect(r.status, JSON.stringify(r.body)).toBe(200);
    expect(r.body).toMatchObject({ added: 1, removed: 0 });
    const doc = (await get(owner, `/sales-orders/${o.id}`)).body;
    expect(doc.lines.map((l: { itemId: string }) => l.itemId)).toEqual([a, b]);
    expect(await held(o.id)).toEqual(["5.0000", "7.0000"]);
    // 5 x 500 + 7 x 400 = 5300, plus 5% = 5565
    expect(doc.total).toBe("5565.00");
    const gone = await edit(o.id, [{ id: doc.lines[1].id, itemId: b, qty: "7", rate: "400" }]);
    expect(gone.status, JSON.stringify(gone.body)).toBe(200);
    expect(gone.body).toMatchObject({ removed: 1, total: "2940.00" });
    expect(await held(o.id)).toEqual(["7.0000"]);
    const log = await codes(o.id);
    expect(log.some((e) => e.code === "line_added")).toBe(true);
    expect(log.some((e) => e.code === "line_removed")).toBe(true);
  });

  it("refuses to go below what was delivered, to remove a delivered line, and to remove the last line", async () => {
    const a = await newItem(owner, "Delivered Shirt", "8905000000073", "40");
    const b = await newItem(owner, "Untouched Shirt", "8905000000080", "40");
    const o = await makeOrder(id.shop, [{ itemId: a, qty: "10" }, { itemId: b, qty: "5" }]);
    const ch = await post(owner, "/delivery-notes", { customerId: id.shop, date: today, warehouseId: id.main, orderId: o.id, lines: [{ itemId: a, qty: "6", orderLineId: o.lines[0]!.id }] });
    expect(ch.status, JSON.stringify(ch.body)).toBe(201);
    const low = await edit(o.id, [{ id: o.lines[0]!.id, itemId: a, qty: "5", rate: "500" }, { id: o.lines[1]!.id, itemId: b, qty: "5", rate: "500" }]);
    expect(low.status).toBe(400);
    expect(low.body.error).toBe("below_delivered");
    const drop = await edit(o.id, [{ id: o.lines[1]!.id, itemId: b, qty: "5", rate: "500" }]);
    expect(drop.status).toBe(400);
    expect(drop.body.error).toBe("line_has_activity");
    expect((await edit(o.id, [{ id: o.lines[0]!.id, itemId: a, qty: "6", rate: "500" }, { id: o.lines[1]!.id, itemId: b, qty: "5", rate: "500" }])).status).toBe(200);
    expect((await edit(o.id, [])).status).toBe(400);
  });

  it("refuses to go below what an open pick list covers", async () => {
    const a = await newItem(owner, "Picked Shirt", "8905000000097", "40");
    const o = await makeOrder(id.shop, [{ itemId: a, qty: "10" }]);
    await post(owner, `/sales-orders/${o.id}/reserve`);
    expect((await post(owner, "/pick-lists", { orderId: o.id, warehouseId: id.main })).status).toBe(201);
    const low = await edit(o.id, [{ id: o.lines[0]!.id, itemId: a, qty: "9", rate: "500" }]);
    expect(low.status).toBe(400);
    expect(low.body.error).toBe("below_pick_list");
    expect((await edit(o.id, [{ id: o.lines[0]!.id, itemId: a, qty: "12", rate: "500" }])).status).toBe(200);
  });

  it("checks credit again for a rise: blocked, then let through by an approver with a reason, and held when only warned", async () => {
    const a = await newItem(owner, "Credit Shirt", "8905000000103", "100");
    const strict = await debtor(owner, "Strict Edit Shop", { creditLimit: "6000", creditControl: "block" });
    const o = await makeOrder(strict, [{ itemId: a, qty: "10" }]); // 5,250
    const blocked = await edit(o.id, [{ id: o.lines[0]!.id, itemId: a, qty: "20", rate: "500" }]);
    expect(blocked.status).toBe(409);
    expect(blocked.body.error).toBe("credit_blocked");
    expect((await get(owner, `/sales-orders/${o.id}`)).body.total).toBe("5250.00");
    const noReason = await edit(o.id, [{ id: o.lines[0]!.id, itemId: a, qty: "20", rate: "500" }], { overrideCredit: true });
    expect(noReason.status).toBe(400);
    const ok = await edit(o.id, [{ id: o.lines[0]!.id, itemId: a, qty: "20", rate: "500" }], { overrideCredit: true, overrideReason: "Owner agreed a bigger order" });
    expect(ok.status, JSON.stringify(ok.body)).toBe(200);
    expect((await get(owner, `/sales-orders/${o.id}`)).body.total).toBe("10500.00");
    // A cut never trips the check.
    expect((await edit(o.id, [{ id: o.lines[0]!.id, itemId: a, qty: "2", rate: "500" }])).status).toBe(200);
    // A customer who is only warned: the order goes on credit hold, so nothing is set aside until cleared.
    const soft = await debtor(owner, "Soft Edit Shop", { creditLimit: "6000", creditControl: "warn" });
    const s = await makeOrder(soft, [{ itemId: a, qty: "10" }]);
    const warned = await edit(s.id, [{ id: s.lines[0]!.id, itemId: a, qty: "20", rate: "500" }]);
    expect(warned.status).toBe(200);
    expect(warned.body.warnings.map((w: { code: string }) => w.code)).toContain("credit_limit_exceeded");
    const tl = (await get(owner, `/sales-orders/${s.id}/timeline`)).body;
    expect(tl.creditHold).toBe(true);
    expect((await post(owner, `/sales-orders/${s.id}/reserve`)).body.error).toBe("credit_hold");
  });

  it("is refused for a viewer, for a closed order, and for another business's order; the override needs the approve right", async () => {
    const a = await newItem(owner, "Rights Shirt", "8905000000110", "10");
    const o = await makeOrder(id.shop, [{ itemId: a, qty: "2" }]);
    const body = [{ id: o.lines[0]!.id, itemId: a, qty: "3", rate: "500" }];
    expect((await edit(o.id, body, {}, viewer)).status).toBe(403);
    expect((await edit(o.id, body, {}, other)).status).toBe(404);
    const salesman = await invite("sales", "s7sales");
    expect((await edit(o.id, body, { overrideCredit: true, overrideReason: "trying it" }, salesman)).status).toBe(403);
    expect((await post(owner, `/sales-orders/${o.id}/close`)).status).toBe(200);
    const closed = await edit(o.id, body);
    expect(closed.status).toBe(409);
    expect(closed.body.error).toBe("order_not_open");
  });

  it("keeps an order's place of supply: an out-of-state customer is still charged IGST after an edit", async () => {
    const a = await newItem(owner, "Igst Shirt", "8905000000127", "20");
    const far = await debtor(owner, "Far Away Shop", { stateCode: "29" });
    const o = await makeOrder(far, [{ itemId: a, qty: "10" }]);
    expect((await edit(o.id, [{ id: o.lines[0]!.id, itemId: a, qty: "20", rate: "500" }])).status).toBe(200);
    expect((await get(owner, `/sales-orders/${o.id}`)).body).toMatchObject({ igst: "500.00", cgst: "0.00", sgst: "0.00", supplyKind: "inter", total: "10500.00" });
  });
});

// ---- bins keep in step with the stock ----------------------------------------------------------------------------

describe("bins follow goods receipts and challans", () => {
  const binTotal = async (itemId: string) => Number((await sqlRows<{ q: string }>(sql`select coalesce(sum(qty), 0)::text as q from bin_stock where item_id = ${itemId}`))[0]!.q);
  const stockOf = async (itemId: string) => Number((await sqlRows<{ q: string }>(sql`select coalesce(sum(qty_in - qty_out), 0)::text as q from stock_ledger where item_id = ${itemId}`))[0]!.q);
  const moves = async (itemId: string) => (await sqlRows<{ kind: string; qty: string }>(sql`select kind, qty::text from bin_stock_moves where item_id = ${itemId} order by at, id`));
  let supplier: string;

  beforeAll(async () => {
    supplier = await creditor(owner, "Bin Supplier");
    id.binRcv = (await post(owner, "/bins", { warehouseId: id.main, code: "RCV" })).body.id;
    id.binA = (await post(owner, "/bins", { warehouseId: id.main, code: "A-01" })).body.id;
  });

  it("makes the first bin of a godown the receiving bin, lets another be chosen, and moves the flag when it is archived", async () => {
    const overview = (await get(owner, `/warehouses/${id.main}/bins`)).body;
    expect(overview.bins.map((b: { code: string; receiving: boolean }) => [b.code, b.receiving])).toEqual([["A-01", false], ["RCV", true]]);
    expect((await post(owner, `/bins/${id.binA}/receiving`)).status).toBe(200);
    expect((await get(owner, `/warehouses/${id.main}/bins`)).body.bins.filter((b: { receiving: boolean }) => b.receiving).map((b: { code: string }) => b.code)).toEqual(["A-01"]);
    expect((await post(owner, `/bins/${id.binRcv}/receiving`)).status).toBe(200);
    expect((await post(owner, "/bins", { warehouseId: id.main, code: "TMP" })).status).toBe(201);
    const tmp = (await get(owner, `/warehouses/${id.main}/bins`)).body.bins.find((b: { code: string }) => b.code === "TMP").id;
    expect((await post(owner, `/bins/${id.binRcv}/archive`)).status).toBe(200);
    expect((await get(owner, `/warehouses/${id.main}/bins`)).body.bins.filter((b: { receiving: boolean }) => b.receiving).map((b: { code: string }) => b.code)).toEqual(["A-01"]);
    expect((await post(owner, `/bins/${tmp}/archive`)).status).toBe(200);
    expect((await post(owner, `/bins/${id.binA}/receiving`)).status).toBe(200);
    expect((await post(owner, `/bins/${id.binRcv}/receiving`)).status).toBe(404); // archived
  });

  it("places stock that was in the godown before bins, so the bins add up to the stock", async () => {
    const a = await newItem(owner, "Legacy Shirt", "8905100000011", "30");
    // Stock posted now lands in a bin by itself; this stock stands for what was there before bins were set up.
    await t.ownerDb.db.execute(sql`delete from bin_stock where item_id = ${a}`);
    expect(await binTotal(a)).toBe(0);
    expect((await check("binsMatchStock")).ok).toBe(false);
    const placed = await post(owner, `/warehouses/${id.main}/place-unplaced`);
    expect(placed.status, JSON.stringify(placed.body)).toBe(200);
    expect(placed.body.bin).toBe("A-01");
    expect(await binTotal(a)).toBe(30);
    expect((await check("binsMatchStock")).ok).toBe(true);
    expect((await get(owner, `/warehouses/${id.main}/bins`)).body.unplaced).toEqual([]);
    expect((await post(owner, `/warehouses/${id.main}/place-unplaced`)).body.items).toBe(0);
  });

  it("puts a goods receipt in the receiving bin and takes a challan out of it, and reverses both on cancel", async () => {
    const a = await newItem(owner, "Flow Shirt", "8905100000028", "0");
    await post(owner, `/warehouses/${id.main}/place-unplaced`);
    const po = await post(owner, "/purchase-orders", { supplierId: supplier, date: today, lines: [{ itemId: a, qty: "40", rate: "300" }] });
    expect(po.status, JSON.stringify(po.body)).toBe(201);
    const poLine = (await get(owner, `/purchase-orders/${po.body.id}`)).body.lines[0].id;
    const grn = await post(owner, "/goods-receipts", { supplierId: supplier, orderId: po.body.id, date: today, warehouseId: id.main, lines: [{ itemId: a, qty: "40", rate: "300", orderLineId: poLine }] });
    expect(grn.status, JSON.stringify(grn.body)).toBe(201);
    expect(await stockOf(a)).toBe(40);
    expect(await binTotal(a)).toBe(40);
    expect((await moves(a))[0]).toMatchObject({ kind: "receive", qty: "40.0000" });
    const ch = await post(owner, "/delivery-notes", { customerId: id.shop, date: today, warehouseId: id.main, lines: [{ itemId: a, qty: "15" }] });
    expect(ch.status, JSON.stringify(ch.body)).toBe(201);
    expect(await stockOf(a)).toBe(25);
    expect(await binTotal(a)).toBe(25);
    expect((await moves(a)).at(-1)).toMatchObject({ kind: "dispatch", qty: "-15.0000" });
    expect((await post(owner, `/delivery-notes/${ch.body.id}/cancel`, { reason: "Wrong party" })).status).toBe(200);
    expect(await stockOf(a)).toBe(40);
    expect(await binTotal(a)).toBe(40);
    expect((await post(owner, `/goods-receipts/${grn.body.id}/cancel`, { reason: "Wrong delivery" })).status).toBe(200);
    expect(await stockOf(a)).toBe(0);
    expect(await binTotal(a)).toBe(0);
    expect((await check("binsMatchStock")).ok).toBe(true);
  });

  it("does not take picked pieces out of the bins a second time when the challan for the order leaves", async () => {
    const a = await newItem(owner, "Picked Flow Shirt", "8905100000035", "50");
    await post(owner, `/warehouses/${id.main}/place-unplaced`);
    const o = await post(owner, "/sales-orders", { customerId: id.shop, date: today, lines: [{ itemId: a, qty: "10", rate: "500" }] });
    await post(owner, `/sales-orders/${o.body.id}/reserve`);
    const lineId = (await get(owner, `/sales-orders/${o.body.id}`)).body.lines[0].id;
    const list = await post(owner, "/pick-lists", { orderId: o.body.id, warehouseId: id.main });
    expect(list.status, JSON.stringify(list.body)).toBe(201);
    expect((await post(owner, `/pick-lists/${list.body.id}/scan`, { code: "8905100000035", qty: 10 })).status).toBe(200);
    expect((await post(owner, `/pick-lists/${list.body.id}/complete`)).status).toBe(200);
    const box = (await post(owner, "/packing-boxes", {})).body.id as string;
    expect((await post(owner, `/pick-lists/${list.body.id}/pack-scan`, { boxId: box, code: "8905100000035", qty: 10 })).status).toBe(200);
    expect((await post(owner, `/pick-lists/${list.body.id}/pack/${box}/close`)).status).toBe(200);
    // Picked: gone from the bins, still in stock until the challan.
    expect(await binTotal(a)).toBe(40);
    expect(await stockOf(a)).toBe(50);
    const ch = await post(owner, "/delivery-notes", { customerId: id.shop, date: today, warehouseId: id.main, orderId: o.body.id, lines: [{ itemId: a, qty: "10", orderLineId: lineId }] });
    expect(ch.status, JSON.stringify(ch.body)).toBe(201);
    expect(await stockOf(a)).toBe(40);
    expect(await binTotal(a)).toBe(40);
    expect((await sqlRows<{ d: string }>(sql`select dispatched_qty::text as d from pick_list_lines where list_id = ${list.body.id}`))[0]!.d).toBe("10.0000");
    expect((await check("binsMatchStock")).ok).toBe(true);
  });

  it("takes only what the bins hold when stock leaves that was never shelved, and never goes below zero", async () => {
    // A second godown with a bin, holding stock put there before the bin existed.
    const wh2 = await post(owner, "/warehouses", { name: "Shelf Godown" });
    expect(wh2.status, JSON.stringify(wh2.body)).toBe(201);
    const a = await newItem(owner, "Unshelved Shirt", "8905100000042", "20", wh2.body.id);
    expect((await post(owner, "/bins", { warehouseId: wh2.body.id, code: "S-1" })).status).toBe(201);
    const bin = (await get(owner, `/warehouses/${wh2.body.id}/bins`)).body.bins[0].id;
    expect((await post(owner, "/bins/put-away", { binId: bin, itemId: a, qty: "5" })).status).toBe(200);
    const ch = await post(owner, "/delivery-notes", { customerId: id.shop, date: today, warehouseId: wh2.body.id, lines: [{ itemId: a, qty: "12" }] });
    expect(ch.status, JSON.stringify(ch.body)).toBe(201);
    expect(await stockOf(a)).toBe(8);
    expect(await binTotal(a)).toBe(0);
    // Nothing shelved, nothing taken, and a later receipt lands in the bin without trouble.
    const ch2 = await post(owner, "/delivery-notes", { customerId: id.shop, date: today, warehouseId: wh2.body.id, lines: [{ itemId: a, qty: "3" }] });
    expect(ch2.status).toBe(201);
    expect(await binTotal(a)).toBe(0);
  });

  it("flags a bin total that differs from the stock register, with the item and both figures", async () => {
    const a = await newItem(owner, "Drift Shirt", "8905100000059", "9");
    await t.ownerDb.db.execute(sql`delete from bin_stock where item_id = ${a}`);
    const c = await check("binsMatchStock");
    expect(c.ok).toBe(false);
    expect(c.items.some((i) => i.detail.includes("Drift Shirt") && i.detail.includes("stock 9") && i.detail.includes("bins 0"))).toBe(true);
    await post(owner, `/warehouses/${id.main}/place-unplaced`);
    // The shirt is level now; the other godown still has the stock that was never shelved, which the check keeps reporting.
    const after = await check("binsMatchStock");
    expect(after.items.some((i) => i.detail.includes("Drift Shirt"))).toBe(false);
    expect(after.items.some((i) => i.detail.includes("Unshelved Shirt"))).toBe(true);
    expect(await binTotal(a)).toBe(9);
    // Another business sees none of it.
    expect((await get(other, "/reports/checks")).body.checks.find((x: { key: string }) => x.key === "binsMatchStock").ok).toBe(true);
  });
});

// ---- freight in the ledger and in the margin ---------------------------------------------------------------------

describe("freight is booked to the ledger and comes off the margin", () => {
  const lines = async (voucherId: string) => sqlRows<{ name: string; debit: string; credit: string }>(sql`
    select a.name, e.debit::text, e.credit::text from gl_entries e join accounts a on a.id = e.account_id where e.voucher_id = ${voucherId} and not e.is_reversal order by e.credit, e.debit`);
  const invoice = async (itemLines: { itemId: string; qty: string; rate: string }[], customerId = id.shop) => {
    const r = await post(owner, "/sales-invoices", { customerId, date: today, lines: itemLines });
    expect(r.status, JSON.stringify(r.body)).toBe(201);
    return r.body.id as string;
  };
  const lr = async (extra: Record<string, unknown>) => {
    const r = await post(owner, "/lr-entries", { date: today, transporter: "Slice Carrier", lrNumber: `S7-${Math.random().toString(36).slice(2, 8)}`, packages: 1, ...extra });
    expect(r.status, JSON.stringify(r.body)).toBe(201);
    return r.body.id as string;
  };

  it("posts Freight Outward against Freight Payable, once, and keeps the figures from changing while posted", async () => {
    const a = await newItem(owner, "Freight Shirt", "8905200000011", "50");
    const inv = await invoice([{ itemId: a, qty: "2", rate: "1000" }]);
    const l = await lr({ invoiceId: inv, freight: "150", freightBy: "paid" });
    const posted = await post(owner, `/lr-entries/${l}/post-freight`);
    expect(posted.status, JSON.stringify(posted.body)).toBe(200);
    expect(posted.body).toMatchObject({ freight: "150.00", recovery: null });
    expect(await lines(posted.body.voucherId)).toEqual([
      { name: "Freight Outward", debit: "150.00", credit: "0.00" },
      { name: "Freight Payable", debit: "0.00", credit: "150.00" },
    ]);
    expect((await post(owner, `/lr-entries/${l}/post-freight`)).body.error).toBe("freight_already_posted");
    const blocked = await patch(owner, `/lr-entries/${l}`, { freight: "200" });
    expect(blocked.status).toBe(409);
    expect(blocked.body.error).toBe("freight_posted");
    expect((await patch(owner, `/lr-entries/${l}`, { status: "in_transit" })).status).toBe(200);
    expect((await get(owner, "/lr-entries")).body.find((x: { id: string }) => x.id === l).voucherId).toBe(posted.body.voucherId);
    // Taking it out cancels the voucher and frees the LR for changes.
    expect((await post(owner, `/lr-entries/${l}/unpost-freight`, { reason: "x" })).status).toBe(400);
    expect((await post(owner, `/lr-entries/${l}/unpost-freight`, { reason: "Wrong amount" })).status).toBe(200);
    expect((await post(owner, `/lr-entries/${l}/unpost-freight`, { reason: "Again" })).body.error).toBe("freight_not_posted");
    expect((await patch(owner, `/lr-entries/${l}`, { freight: "200" })).status).toBe(200);
    expect((await post(owner, `/lr-entries/${l}/post-freight`)).status).toBe(200);
  });

  it("books nothing for freight the customer pays on delivery or for no freight, and refuses a viewer", async () => {
    const toPay = await lr({ freight: "300", freightBy: "to_pay" });
    expect((await post(owner, `/lr-entries/${toPay}/post-freight`)).body.error).toBe("no_freight_to_post");
    const none = await lr({ freight: "0" });
    expect((await post(owner, `/lr-entries/${none}/post-freight`)).body.error).toBe("no_freight_to_post");
    const paid = await lr({ freight: "10", freightBy: "paid" });
    expect((await post(viewer, `/lr-entries/${paid}/post-freight`)).status).toBe(403);
    expect((await post(other, `/lr-entries/${paid}/post-freight`)).status).toBe(404);
  });

  it("books what was charged on to the customer only when asked, as a debit to the customer and a credit to Freight Recovered", async () => {
    const cust = await debtor(owner, "Freight Recovery Shop");
    const l = await lr({ freight: "200", freightBy: "paid", freightBilled: "200", freightBilledTo: "customer", customerId: cust });
    const posted = await post(owner, `/lr-entries/${l}/post-freight`, { includeRecovery: true });
    expect(posted.status, JSON.stringify(posted.body)).toBe(200);
    expect(posted.body.recovery).toBe("200.00");
    expect((await lines(posted.body.voucherId)).map((r) => [r.name, r.debit, r.credit])).toEqual([
      ["Freight Outward", "200.00", "0.00"], ["Freight Recovery Shop", "200.00", "0.00"], ["Freight Payable", "0.00", "200.00"], ["Freight Recovered from Customers", "0.00", "200.00"],
    ].sort((x, y) => Number(x[2]) - Number(y[2]) || Number(x[1]) - Number(y[1])));
  });

  it("deducts the freight we paid from the margin, shared over an invoice's lines by value, and leaves to-pay freight out", async () => {
    const cheap = await newItem(owner, "Margin Cheap", "8905200000028", "50");
    const dear = await newItem(owner, "Margin Dear", "8905200000035", "50");
    const cust = await debtor(owner, "Margin Freight Shop");
    const inv = await invoice([{ itemId: cheap, qty: "1", rate: "1000" }, { itemId: dear, qty: "1", rate: "3000" }], cust);
    await lr({ invoiceId: inv, freight: "400", freightBy: "paid", customerId: cust });
    await lr({ invoiceId: inv, freight: "999", freightBy: "to_pay", customerId: cust });
    const r = (await get(owner, `/reports/profitability?from=${today}&to=${today}&by=customer`)).body;
    const row = r.rows.find((x: { name: string }) => x.name === "Margin Freight Shop");
    expect(row.freight).toBe("400.00");
    expect(row.contribution).toBe((Number(row.grossMargin) - 400).toFixed(2));
    const byItem = (await get(owner, `/reports/profitability?from=${today}&to=${today}&by=item`)).body.rows;
    expect(byItem.find((x: { name: string }) => x.name === "Margin Cheap").freight).toBe("100.00");
    expect(byItem.find((x: { name: string }) => x.name === "Margin Dear").freight).toBe("300.00");
    expect(r.bridge.find((s: { key: string }) => s.key === "freight").amount).toBe(r.total.freight);
  });

  it("shares a challan's freight over the invoices made from it, and shows it against the lots sold", async () => {
    const a = await newItem(owner, "Lot Freight Shirt", "8905200000042", "0");
    const supplier = await creditor(owner, "Lot Freight Supplier");
    const po = await post(owner, "/purchase-orders", { supplierId: supplier, date: today, lines: [{ itemId: a, qty: "20", rate: "100" }] });
    const poLine = (await get(owner, `/purchase-orders/${po.body.id}`)).body.lines[0].id;
    expect((await post(owner, "/goods-receipts", { supplierId: supplier, orderId: po.body.id, date: today, warehouseId: id.main, lines: [{ itemId: a, qty: "20", rate: "100", orderLineId: poLine }] })).status).toBe(201);
    const cust = await debtor(owner, "Lot Freight Shop");
    const ch = await post(owner, "/delivery-notes", { customerId: cust, date: today, warehouseId: id.main, lines: [{ itemId: a, qty: "10" }] });
    expect(ch.status, JSON.stringify(ch.body)).toBe(201);
    const noteLines = (await get(owner, `/delivery-notes/${ch.body.id}`)).body.lines as { id: string }[];
    const inv = await post(owner, "/sales-invoices", { customerId: cust, date: today, lines: [{ itemId: a, qty: "10", rate: "500", deliveryLineId: noteLines[0]!.id }] });
    expect(inv.status, JSON.stringify(inv.body)).toBe(201);
    await lr({ deliveryNoteId: ch.body.id, freight: "250", freightBy: "paid", customerId: cust });
    const margins = (await get(owner, `/reports/lot-margins?from=${today}&to=${today}`)).body.rows as { item: string; revenue: string; costOfSold: string; freight: string; margin: string }[];
    const lot = margins.find((m) => m.item === "Lot Freight Shirt")!;
    expect(lot).toMatchObject({ revenue: "5000.00", costOfSold: "1000.00", freight: "250.00", margin: "3750.00" });
  });

  it("records a carton's weight and size, and a new LR for a challan takes its weight from the weighed cartons", async () => {
    const a = await newItem(owner, "Carton Shirt", "8905200000059", "50");
    const ch = await post(owner, "/delivery-notes", { customerId: id.shop, date: today, warehouseId: id.main, lines: [{ itemId: a, qty: "20" }] });
    const box = async (qty: string) => {
      const b = await post(owner, "/packing-boxes", {});
      expect((await post(owner, `/packing-boxes/${b.body.id}/repack`, { lines: [{ itemId: a, qty }] })).status).toBe(200);
      return b.body.id as string;
    };
    const b1 = await box("10"), b2 = await box("10");
    expect((await post(owner, `/delivery-notes/${ch.body.id}/packing-list`, { boxIds: [b1, b2] })).status).toBe(200);
    const sized = await patch(owner, `/packing-boxes/${b1}/size`, { weightKg: "12.5", lengthCm: "60", widthCm: "40", heightCm: "30" });
    expect(sized.status, JSON.stringify(sized.body)).toBe(200);
    expect(sized.body).toMatchObject({ weightKg: "12.500", lengthCm: "60.0", widthCm: "40.0", heightCm: "30.0" });
    expect((await patch(owner, `/packing-boxes/${b1}/size`, { weightKg: "-1" })).status).toBe(400);
    expect((await patch(owner, `/packing-boxes/${b1}/size`, {})).status).toBe(400);
    // One carton still unweighed: no weight is guessed.
    let l = await post(owner, "/lr-entries", { date: today, transporter: "Weigh Carrier", lrNumber: `W1-${t.run}`, deliveryNoteId: ch.body.id, packages: 2, freight: "0" });
    expect(l.body.weightKg).toBeNull();
    expect((await patch(owner, `/packing-boxes/${b2}/size`, { weightKg: "9.25" })).status).toBe(200);
    l = await post(owner, "/lr-entries", { date: today, transporter: "Weigh Carrier", lrNumber: `W2-${t.run}`, deliveryNoteId: ch.body.id, packages: 2, freight: "0" });
    expect(l.body.weightKg).toBe("21.750");
    const typed = await post(owner, "/lr-entries", { date: today, transporter: "Weigh Carrier", lrNumber: `W3-${t.run}`, deliveryNoteId: ch.body.id, packages: 2, freight: "0", weightKg: "30" });
    expect(typed.body.weightKg).toBe("30.000");
    expect((await patch(viewer, `/packing-boxes/${b1}/size`, { weightKg: "1" })).status).toBe(403);
  });
});

// ---- a request for quotation with several lines -----------------------------------------------------------------

describe("a request for quotation with several lines", () => {
  let sup: Record<string, string>;
  let items: Record<string, string>;
  const rfq = async (extra: Record<string, unknown> = {}) => {
    const r = await post(buyer, "/purchase/rfqs", {
      date: today, supplierIds: [sup.a, sup.b, sup.c], lines: [{ itemId: items.shirt, qty: "100" }, { itemId: items.blouse, qty: "50" }], ...extra,
    });
    expect(r.status, JSON.stringify(r.body)).toBe(201);
    const doc = (await get(buyer, `/purchase/rfqs/${r.body.id}`)).body;
    return { id: r.body.id as string, number: r.body.number as string, lines: doc.lines as { lineId: string }[] };
  };
  const answer = (rfqId: string, supplierId: string, lineId: string, rate: string, extra: Record<string, unknown> = {}) =>
    post(buyer, `/purchase/rfqs/${rfqId}/responses`, { supplierId, lineId, rate, ...extra });

  beforeAll(async () => {
    sup = { a: await creditor(owner, "Rfq Supplier A"), b: await creditor(owner, "Rfq Supplier B"), c: await creditor(owner, "Rfq Supplier C"), outsider: await creditor(owner, "Rfq Not Asked") };
    items = { shirt: await newItem(owner, "Rfq Shirt", "8905300000011", "0"), blouse: await newItem(owner, "Rfq Blouse", "8905300000028", "0") };
  });

  it("is numbered, lists its lines and suppliers, and starts with no answers", async () => {
    const r = await rfq({ respondBy: today, narration: "Winter stock" });
    expect(r.number).toMatch(/^RFQ\//);
    const doc = (await get(buyer, `/purchase/rfqs/${r.id}`)).body;
    expect(doc).toMatchObject({ status: "open", narration: "Winter stock" });
    expect(doc.suppliers).toHaveLength(3);
    expect(doc.lines.map((l: { item: string; qty: string }) => [l.item, l.qty])).toEqual([["Rfq Shirt", "100.0000"], ["Rfq Blouse", "50.0000"]]);
    expect(doc.grid.baskets).toEqual([]);
    const list = (await get(buyer, "/purchase/rfqs")).body;
    expect(list.find((x: { id: string }) => x.id === r.id)).toMatchObject({ lines: 2, suppliers: 3, answers: 0, expected: 6, status: "open" });
  });

  it("refuses a bad request: no lines, no suppliers, a repeat supplier, a zero quantity, a respond date before the request, another business's supplier", async () => {
    const base = { date: today, supplierIds: [sup.a], lines: [{ itemId: items.shirt, qty: "1" }] };
    expect((await post(buyer, "/purchase/rfqs", { ...base, lines: [] })).status).toBe(400);
    expect((await post(buyer, "/purchase/rfqs", { ...base, supplierIds: [] })).status).toBe(400);
    expect((await post(buyer, "/purchase/rfqs", { ...base, supplierIds: [sup.a, sup.a] })).body.error).toBe("supplier_twice");
    expect((await post(buyer, "/purchase/rfqs", { ...base, lines: [{ itemId: items.shirt, qty: "0" }] })).status).toBe(400);
    expect((await post(buyer, "/purchase/rfqs", { ...base, respondBy: "2020-01-01" })).body.error).toBe("respond_by_before_date");
    expect((await post(other, "/purchase/rfqs", base)).status).toBe(400);
    expect((await post(viewer, "/purchase/rfqs", base)).status).toBe(403);
  });

  it("keeps each supplier's answer per line, ranks each line, and totals each supplier's whole basket", async () => {
    const r = await rfq();
    const [l1, l2] = r.lines.map((l) => l.lineId) as [string, string];
    for (const [s, shirt, blouse] of [[sup.a, "100", "60"], [sup.b, "95", "65"]] as const) {
      expect((await answer(r.id, s, l1, shirt, { leadDays: 7 })).status).toBe(201);
      expect((await answer(r.id, s, l2, blouse, { leadDays: 14 })).status).toBe(201);
    }
    expect((await answer(r.id, sup.c, l1, "90")).status).toBe(201); // C left the blouse out
    const grid = (await get(buyer, `/purchase/rfqs/${r.id}`)).body.grid;
    expect(grid.rows[0].quotes.find((q: { cheapest: boolean }) => q.cheapest).supplier).toBe("Rfq Supplier C");
    expect(grid.rows[1].quotes.find((q: { cheapest: boolean }) => q.cheapest).supplier).toBe("Rfq Supplier A");
    // A: 100*100 + 50*60 = 13000; B: 100*95 + 50*65 = 12750; C is incomplete.
    expect(grid.baskets.map((b: { supplier: string; total: string; complete: boolean }) => [b.supplier, b.total, b.complete])).toEqual([
      ["Rfq Supplier B", "12750.00", true], ["Rfq Supplier A", "13000.00", true], ["Rfq Supplier C", "9000.00", false],
    ]);
    expect(grid.cheapestWholeSupplierId).toBe(sup.b);
    // Answering again replaces the earlier answer and keeps one row.
    expect((await answer(r.id, sup.b, l1, "92")).status).toBe(201);
    const again = (await get(buyer, `/purchase/rfqs/${r.id}`)).body.grid;
    expect(again.rows[0].quotes.filter((q: { supplierId: string }) => q.supplierId === sup.b)).toHaveLength(1);
    expect(again.baskets.find((b: { supplierId: string }) => b.supplierId === sup.b).total).toBe("12450.00");
    // Each answer is also a supplier quote, so the single-item comparison sees it.
    const cmp = (await get(buyer, `/purchase/quotes?itemId=${items.shirt}`)).body;
    expect(cmp.quotes.filter((q: { note: string | null }) => q.note?.startsWith(`RFQ ${r.number}`))).toHaveLength(3);
  });

  it("refuses an answer from a supplier that was not asked, for another request's line, with a bad rate or an old validity date", async () => {
    const r = await rfq();
    const other2 = await rfq();
    const l1 = r.lines[0]!.lineId;
    expect((await answer(r.id, sup.outsider, l1, "10")).body.error).toBe("supplier_not_asked");
    expect((await answer(r.id, sup.a, other2.lines[0]!.lineId, "10")).body.error).toBe("unknown_line");
    expect((await answer(r.id, sup.a, l1, "10", { validUntil: "2020-01-01" })).body.error).toBe("valid_before_quoted");
    expect((await answer(r.id, sup.a, l1, "abc")).status).toBe(400);
    expect((await answer(r.id, sup.a, l1, "10", { minQty: "1000" })).status).toBe(201);
    expect((await post(viewer, `/purchase/rfqs/${r.id}/responses`, { supplierId: sup.a, lineId: l1, rate: "5" })).status).toBe(403);
    expect((await get(other, `/purchase/rfqs/${r.id}`)).status).toBe(404);
  });

  it("awards the whole request to one supplier and turns it into one purchase order at the quoted rates", async () => {
    const r = await rfq();
    const [l1, l2] = r.lines.map((l) => l.lineId) as [string, string];
    for (const [s, shirt, blouse] of [[sup.a, "100", "60"], [sup.b, "95", "65"]] as const) { await answer(r.id, s, l1, shirt, { leadDays: 7 }); await answer(r.id, s, l2, blouse, { leadDays: 14 }); }
    await answer(r.id, sup.c, l1, "80");
    expect((await post(buyer, `/purchase/rfqs/${r.id}/award`, { wholeSupplierId: sup.c })).body.error).toBe("supplier_not_complete");
    const awarded = await post(buyer, `/purchase/rfqs/${r.id}/award`, { wholeSupplierId: sup.b });
    expect(awarded.status, JSON.stringify(awarded.body)).toBe(200);
    expect(awarded.body.status).toBe("awarded");
    expect(awarded.body.awards.map((a: { supplier: string; qty: string }) => [a.supplier, a.qty])).toEqual(expect.arrayContaining([["Rfq Supplier B", "100.0000"], ["Rfq Supplier B", "50.0000"]]));
    const done = await post(buyer, `/purchase/rfqs/${r.id}/convert`, { date: today });
    expect(done.status, JSON.stringify(done.body)).toBe(201);
    expect(done.body).toMatchObject({ closed: true });
    expect(done.body.orders).toHaveLength(1);
    const po = (await get(buyer, `/purchase-orders/${done.body.orders[0].id}`)).body;
    expect(po.supplierId).toBe(sup.b);
    expect(po.expectedOn).toBe(new Date(Date.parse(`${today}T00:00:00Z`) + 14 * 86_400_000).toISOString().slice(0, 10));
    expect(po.lines.map((l: { rate: string; qty: string }) => [l.qty, l.rate])).toEqual([["100.0000", "95.0000"], ["50.0000", "65.0000"]]);
    expect(po.narration).toContain(r.number);
    expect((await get(buyer, `/purchase/rfqs/${r.id}`)).body).toMatchObject({ status: "closed" });
    expect((await post(buyer, `/purchase/rfqs/${r.id}/convert`, { date: today })).body.error).toBe("rfq_not_open");
  });

  it("awards line by line, splits one line between two suppliers, and makes one order for each supplier", async () => {
    const r = await rfq();
    const [l1, l2] = r.lines.map((l) => l.lineId) as [string, string];
    const resp = async (s: string, l: string, rate: string) => (await answer(r.id, s, l, rate)).body.id as string;
    const a1 = await resp(sup.a, l1, "100"), b1 = await resp(sup.b, l1, "98"), b2 = await resp(sup.b, l2, "65"), a2 = await resp(sup.a, l2, "70");
    void a2;
    // Over-awarding a line is refused; so is awarding a response to the wrong line.
    expect((await post(buyer, `/purchase/rfqs/${r.id}/award`, { awards: [{ lineId: l1, responseId: a1, qty: "60" }, { lineId: l1, responseId: b1, qty: "60" }] })).body.error).toBe("over_awarded");
    expect((await post(buyer, `/purchase/rfqs/${r.id}/award`, { awards: [{ lineId: l1, responseId: b2 }] })).body.error).toBe("unknown_response");
    const part = await post(buyer, `/purchase/rfqs/${r.id}/award`, { awards: [{ lineId: l1, responseId: a1, qty: "60" }, { lineId: l1, responseId: b1, qty: "40" }] });
    expect(part.status, JSON.stringify(part.body)).toBe(200);
    expect(part.body.status).toBe("open"); // the blouse line is not awarded yet
    const full = await post(buyer, `/purchase/rfqs/${r.id}/award`, { awards: [{ lineId: l2, responseId: b2 }] });
    expect(full.body.status).toBe("awarded");
    expect(full.body.lines.map((l: { awardedQty: string }) => l.awardedQty)).toEqual(["100.0000", "50.0000"]);
    const done = await post(buyer, `/purchase/rfqs/${r.id}/convert`, { date: today });
    expect(done.status, JSON.stringify(done.body)).toBe(201);
    expect(done.body.orders).toHaveLength(2);
    const detail = (await get(buyer, `/purchase/rfqs/${r.id}`)).body;
    expect(detail.awards.every((a: { purchaseOrder: string | null }) => a.purchaseOrder)).toBe(true);
    // An answer that has been awarded cannot be changed.
    expect((await answer(r.id, sup.a, l1, "50")).body.error).toBe("rfq_not_open");
  });

  it("will not award an expired answer or one below its minimum, and a line already ordered cannot be awarded again", async () => {
    const r = await rfq({ lines: [{ itemId: items.shirt, qty: "100" }, { itemId: items.blouse, qty: "50" }] });
    const [l1, l2] = r.lines.map((l) => l.lineId) as [string, string];
    const minq = (await answer(r.id, sup.a, l1, "100", { minQty: "80" })).body.id as string;
    expect((await post(buyer, `/purchase/rfqs/${r.id}/award`, { awards: [{ lineId: l1, responseId: minq, qty: "50" }] })).body.error).toBe("below_quote_moq");
    const soon = (await answer(r.id, sup.b, l1, "99", { validUntil: today })).body.id as string;
    await t.ownerDb.db.execute(sql`update rfq_responses set valid_until = ${"2020-01-01"}::date where id = ${soon}`);
    expect((await post(buyer, `/purchase/rfqs/${r.id}/award`, { awards: [{ lineId: l1, responseId: soon }] })).body.error).toBe("quote_expired");
    const ok = (await answer(r.id, sup.a, l2, "60")).body.id as string;
    expect((await post(buyer, `/purchase/rfqs/${r.id}/award`, { awards: [{ lineId: l2, responseId: ok }] })).status).toBe(200);
    expect((await post(buyer, `/purchase/rfqs/${r.id}/convert`, { date: today })).status).toBe(201);
    expect((await post(buyer, `/purchase/rfqs/${r.id}/award`, { awards: [{ lineId: l2, responseId: ok, qty: "10" }] })).body.error).toBe("line_already_ordered");
    expect((await post(buyer, `/purchase/rfqs/${r.id}/cancel`, { reason: "Changed our mind" })).body.error).toBe("rfq_has_orders");
  });

  it("can be cancelled before anything is ordered, and then takes no more answers; converting with nothing awarded is refused", async () => {
    const r = await rfq();
    expect((await post(buyer, `/purchase/rfqs/${r.id}/convert`, { date: today })).body.error).toBe("nothing_to_order");
    expect((await post(buyer, `/purchase/rfqs/${r.id}/cancel`, { reason: "x" })).status).toBe(400);
    expect((await post(buyer, `/purchase/rfqs/${r.id}/cancel`, { reason: "Not needed any more" })).status).toBe(200);
    expect((await answer(r.id, sup.a, r.lines[0]!.lineId, "10")).body.error).toBe("rfq_not_open");
    expect((await get(buyer, "/purchase/rfqs")).body.find((x: { id: string }) => x.id === r.id).status).toBe("cancelled");
    expect((await post(viewer, `/purchase/rfqs/${r.id}/cancel`, { reason: "Not allowed" })).status).toBe(403);
  });
});

// ---- a bill on payment hold also stops a payment voucher ---------------------------------------------------------

describe("a bill on payment hold stops a payment voucher", () => {
  let cash: string;
  let bank: string;
  const bill = async (supplierId: string, no: string, qty = "10") => {
    const item = await newItem(owner, `Hold Item ${no}`, `89054${String(Math.floor(Math.random() * 1e7)).padStart(7, "0")}`, "0");
    const r = await post(owner, "/purchase-bills", { supplierId, date: today, supplierInvoiceNo: no, supplierInvoiceDate: today, lines: [{ itemId: item, qty, rate: "100" }] });
    expect(r.status, JSON.stringify(r.body)).toBe(201);
    return { id: r.body.id as string, voucherId: r.body.voucherId as string, total: r.body.total as string };
  };
  const hold = (billId: string, on = true) => t.ownerDb.db.execute(sql`update purchase_bills set payment_hold = ${on}, hold_reason = 'test hold' where id = ${billId}`);
  const pay = (supplierId: string, amount: string, extra: Record<string, unknown> = {}, c = owner) =>
    post(c, "/vouchers", { type: "payment", date: today, reference: "HOLD-1", lines: [{ accountId: supplierId, debit: amount }, { accountId: cash, credit: amount }], ...extra });
  const billPay = (supplierId: string, amount: string, allocations: { billVoucherId: string; amount: string }[], extra: Record<string, unknown> = {}, c = owner) =>
    post(c, "/bill-receipts", { kind: "payable", partyId: supplierId, accountId: cash, date: today, amount, allocations, ...extra });
  const overrides = async () => sqlRows<{ after: { reason: string; bills: string } }>(sql`select after from audit_log where entity = 'payment_hold_override' order by at desc`);

  beforeAll(async () => {
    cash = (await get(owner, "/accounts")).body.find((a: { key: string }) => a.key === "cash").id;
    bank = cash;
  });

  it("lets a payment through to a supplier with no held bill", async () => {
    const s = await creditor(owner, "Free Payee");
    await bill(s, "FREE/1");
    expect((await pay(s, "100")).status).toBe(201);
    expect((await billPay(s, "100", [])).status).toBe(201);
  });

  it("refuses a free-form payment voucher to a supplier with a bill on hold, naming the bill", async () => {
    const s = await creditor(owner, "Held Payee");
    const b = await bill(s, "HELD/1");
    await hold(b.id);
    const r = await pay(s, "100");
    expect(r.status).toBe(409);
    expect(r.body.error).toBe("payment_on_hold");
    // Not saved.
    expect((await sqlRows<{ n: string }>(sql`select count(*)::text as n from vouchers where reference = 'HOLD-1' and total = 100 and id in (select voucher_id from gl_entries where account_id = ${s})`))[0]!.n).toBe("0");
    // A receipt, and a payment that debits no supplier, are not affected.
    expect((await post(owner, "/vouchers", { type: "payment", date: today, lines: [{ accountId: (await get(owner, "/accounts")).body.find((a: { key: string }) => a.key === "rent")?.id ?? cash, debit: "10" }, { accountId: cash, credit: "10" }] })).status).not.toBe(409);
  });

  it("refuses a bill-wise payment that names the held bill, and one that leaves part unnamed", async () => {
    const s = await creditor(owner, "Named Payee");
    const held = await bill(s, "NAMED/1");
    const fine = await bill(s, "NAMED/2");
    await hold(held.id);
    const named = await billPay(s, "100", [{ billVoucherId: held.voucherId, amount: "100" }]);
    expect(named.status).toBe(409);
    expect(named.body.error).toBe("payment_on_hold");
    const partly = await billPay(s, "300", [{ billVoucherId: fine.voucherId, amount: "100" }]);
    expect(partly.status).toBe(409);
    // Every rupee set against a bill that is not held goes through.
    const ok = await billPay(s, "100", [{ billVoucherId: fine.voucherId, amount: "100" }]);
    expect(ok.status, JSON.stringify(ok.body)).toBe(201);
  });

  it("lets an approver pay anyway with a reason, kept in the audit log, and refuses it without the approve right or without a reason", async () => {
    const s = await creditor(owner, "Override Payee");
    const b = await bill(s, "OVR/1");
    await hold(b.id);
    expect((await pay(s, "100", { overrideHold: { reason: "ab" } })).status).toBe(400);
    const salesman = await invite("sales", "s7pay");
    const accountant = await invite("accountant", "s7acct");
    const denied = await pay(s, "100", { overrideHold: { reason: "Supplier is chasing us" } }, accountant);
    expect(denied.status).toBe(403);
    expect(denied.body.error).toBe("hold_override_not_allowed");
    expect((await pay(s, "100", { overrideHold: { reason: "Supplier is chasing us" } }, salesman)).status).toBe(403); // no accounts right at all
    const ok = await pay(s, "100", { overrideHold: { reason: "Supplier is chasing us" } });
    expect(ok.status, JSON.stringify(ok.body)).toBe(201);
    const log = (await overrides()).find((o) => o.after.reason === "Supplier is chasing us")!;
    expect(log.after.bills).toMatch(/^PB\//);
    const viaBill = await billPay(s, "50", [], { overrideHold: { reason: "Part payment agreed" } });
    expect(viaBill.status, JSON.stringify(viaBill.body)).toBe(201);
  });

  it("lets payments through again once the hold is released", async () => {
    const s = await creditor(owner, "Released Payee");
    const b = await bill(s, "REL/1");
    await hold(b.id);
    expect((await pay(s, "100")).status).toBe(409);
    expect((await post(owner, `/purchase-bills/${b.id}/release-hold`, { reason: "Checked with the supplier" })).status).toBe(200);
    expect((await pay(s, "100")).status).toBe(201);
  });

  it("does not stop another business, and a replayed voucher id still comes back as it was", async () => {
    const s = await creditor(owner, "Replay Payee");
    const clientId = crypto.randomUUID();
    const first = await pay(s, "100", { clientId });
    expect(first.status).toBe(201);
    const b = await bill(s, "REPLAY/1");
    await hold(b.id);
    const again = await pay(s, "100", { clientId });
    expect(again.status).toBe(200);
    expect(again.body.id).toBe(first.body.id);
    void bank;
    // Another business has its own suppliers and its own holds.
    const otherSup = await creditor(other, "Other Payee");
    const otherCash = (await get(other, "/accounts")).body.find((a: { key: string }) => a.key === "cash").id;
    expect((await post(other, "/vouchers", { type: "payment", date: today, lines: [{ accountId: otherSup, debit: "10" }, { accountId: otherCash, credit: "10" }] })).status).toBe(201);
  });
});

void sql;
