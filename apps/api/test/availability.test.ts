import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { sql } from "drizzle-orm";
import { businessDate } from "@varchasv/domain";
import { testApp } from "./helpers.js";
import { runLapsedHoldSweep } from "../src/services/reservations.js";

let t: Awaited<ReturnType<typeof testApp>>;
let owner: string;
let other: string;
const id: Record<string, string> = {};
const today = businessDate();
const addDays = (n: number) => new Date(Date.parse(`${today}T00:00:00Z`) + n * 86_400_000).toISOString().slice(0, 10);
const get = (cookie: string, url: string) => t.call(cookie, "GET", url);
const post = (cookie: string, url: string, body: unknown = {}) => t.call(cookie, "POST", url, body);
const put = (cookie: string, url: string, body: unknown = {}) => t.call(cookie, "PUT", url, body);

/** Makes a person with exactly these permissions and returns their session. */
async function person(name: string, permissions: string[]) {
  const role = await post(owner, "/roles", { name: `Role ${name}`, permissions });
  expect(role.status).toBe(201);
  const inv = await post(owner, "/invitations", { email: `${name}-${t.run}@test.varchasv.in`, roleId: role.body.id });
  const ok = await t.call("", "POST", "/invitations/accept", { token: inv.body.inviteUrl.split("/invite/")[1], name, password: "ledger-balanced-1" });
  return { cookie: ok.cookie as string, email: `${name}-${t.run}@test.varchasv.in` };
}

const account = async (cookie: string, name: string, key: "sundry_debtors" | "sundry_creditors") => {
  const groups: { id: string; key: string }[] = (await get(cookie, "/accounts/groups")).body;
  const r = await post(cookie, "/accounts", { name, groupId: groups.find((g) => g.key === key)!.id, stateCode: "27" });
  expect(r.status, JSON.stringify(r.body)).toBe(201);
  return r.body.id as string;
};
const plainItem = async (name: string, barcode: string, stock: string) => {
  const setup = (await get(owner, "/inventory/setup")).body;
  const uomId = setup.uoms.find((u: { code: string }) => u.code === "PCS").id;
  const item = (await post(owner, "/items", { name, hsn: "6205", gstRate: "5", uomId, saleRate: "500", barcode })).body.id as string;
  if (stock !== "0") await post(owner, "/stock-journals", { kind: "opening", lines: [{ itemId: item, warehouseId: id.main, qty: stock, rate: "300" }] });
  return item;
};
const purchaseOrder = async (itemId: string, qty: string, expectedOn: string | undefined, cookie = owner, date = today) =>
  post(cookie, "/purchase-orders", { supplierId: id.supplier, date, ...(expectedOn ? { expectedOn } : {}), lines: [{ itemId, qty, rate: "200" }] });
const salesOrder = async (itemId: string, qty: string, deliverBy?: string) => {
  const r = await post(owner, "/sales-orders", { customerId: id.shop, date: today, ...(deliverBy ? { deliverBy } : {}), lines: [{ itemId, qty, rate: "500" }] });
  expect(r.status, JSON.stringify(r.body)).toBe(201);
  return r.body as { id: string; number: string };
};
const lineOf = async (orderId: string) => (await get(owner, `/sales-orders/${orderId}`)).body.lines[0].id as string;
const row = (rows: { itemId: string }[], itemId: string) => rows.find((r) => r.itemId === itemId) as Record<string, unknown> & { itemId: string };

beforeAll(async () => {
  t = await testApp();
  owner = (await t.signup("availability", { gstin: "27AAPFU0939F1ZV" })).cookie as string;
  other = (await t.signup("availability-other", { gstin: "27AAPFU0939F1ZV" })).cookie as string;
  const setup = (await get(owner, "/inventory/setup")).body;
  id.main = setup.warehouses[0].id;
  const pcs = setup.uoms.find((u: { code: string }) => u.code === "PCS").id;
  id.red = (await post(owner, "/colors", { name: "Red" })).body.id;
  const style = async (code: string, sizes: string[]) => {
    const s = await post(owner, "/styles", { code, name: `Style ${code}`, uomId: pcs, colorIds: [id.red], sizes, saleRate: "500", mrp: "600", gstRate: "5" });
    expect(s.status, JSON.stringify(s.body)).toBe(201);
    const variants = (await get(owner, `/styles/${s.body.id}`)).body.variants as { id: string; size: string }[];
    return { styleId: s.body.id as string, byS: Object.fromEntries(variants.map((v) => [v.size, v.id])) as Record<string, string> };
  };
  const av1 = await style("AV-1", ["S", "M", "L"]);
  const av2 = await style("AV-2", ["M"]);
  id.style = av1.styleId;
  id.s = av1.byS.S!; id.m = av1.byS.M!; id.l = av1.byS.L!; id.otherStyle = av2.byS.M!;
  await post(owner, "/stock-journals", { kind: "opening", lines: [
    { itemId: id.s, warehouseId: id.main, qty: "50", rate: "300" }, { itemId: id.m, warehouseId: id.main, qty: "20", rate: "300" }, { itemId: id.otherStyle, warehouseId: id.main, qty: "10", rate: "300" },
  ] });
  id.shop = await account(owner, "Availability Shop", "sundry_debtors");
  id.supplier = await account(owner, "Availability Mills", "sundry_creditors");
});
afterAll(() => t.close());

describe("dated availability (C25)", () => {
  it("counts incoming by the date asked for, and ignores an overdue order nobody confirmed", async () => {
    expect((await purchaseOrder(id.l, "40", addDays(5))).status).toBe(201);
    expect((await purchaseOrder(id.l, "15", addDays(-3), owner, addDays(-10))).status).toBe(201); // overdue, never confirmed (ordered ten days ago)
    const dated = (await purchaseOrder(id.m, "10", addDays(-3), owner, addDays(-10))).body; // overdue but the supplier has confirmed a new date
    expect((await put(owner, `/purchase-orders/${dated.id}/confirmed-date`, { confirmedOn: addDays(2) })).status).toBe(200);

    const now = (await get(owner, `/availability?styleId=${id.style}`)).body;
    expect(row(now.rows, id.l)).toMatchObject({ onHand: "0.0000", free: "0.0000", incomingByAsOf: "0.0000", staleIncoming: "15.0000", availableOnDate: "0.0000" });
    expect(row(now.rows, id.l).incomingByDate).toEqual([{ date: addDays(5), qty: "40.0000" }]);

    const later = (await get(owner, `/availability?styleId=${id.style}&asOf=${addDays(6)}`)).body;
    expect(row(later.rows, id.l)).toMatchObject({ incomingByAsOf: "40.0000", availableOnDate: "40.0000" });
    // M: 20 in stock; the confirmed date, not the lapsed expected date, decides when the 10 count.
    expect(row(now.rows, id.m)).toMatchObject({ incomingByAsOf: "0.0000", availableOnDate: "20.0000" });
    expect(row((await get(owner, `/availability?styleId=${id.style}&asOf=${addDays(2)}`)).body.rows, id.m)).toMatchObject({ incomingByAsOf: "10.0000", availableOnDate: "30.0000" });
    expect(row(now.rows, id.m).incomingByDate).toEqual([{ date: addDays(2), qty: "10.0000" }]);
  });

  it("agrees with the stock summary, which also leaves out the overdue unconfirmed order", async () => {
    const stock = (await get(owner, `/reports/stock-summary?asOf=${today}&includeCommitments=true`)).body;
    expect(row(stock.rows, id.l).incomingQty).toBe("40.0000");
  });

  it("does not count an order that is waiting for approval", async () => {
    await put(owner, "/settings/purchase-approval", { limit: "100" });
    const buyer = await person("buyer", ["purchase.view", "purchase.create"]);
    const pending = await purchaseOrder(id.s, "30", addDays(1), buyer.cookie);
    expect(pending.status, JSON.stringify(pending.body)).toBe(201);
    expect((await get(owner, `/purchase-orders/${pending.body.id}`)).body.approvalStatus).toBe("pending");
    expect(row((await get(owner, `/availability?styleId=${id.style}&asOf=${addDays(3)}`)).body.rows, id.s)).toMatchObject({ incomingByAsOf: "0.0000" });
    await put(owner, "/settings/purchase-approval", { limit: null });
    expect((await post(owner, `/purchase-orders/${pending.body.id}/decide`, { decision: "approve" })).status).toBe(200);
    expect(row((await get(owner, `/availability?styleId=${id.style}&asOf=${addDays(3)}`)).body.rows, id.s)).toMatchObject({ incomingByAsOf: "30.0000" });
  });

  it("separates stock on quality hold and what orders have set aside", async () => {
    const hold = (await post(owner, "/warehouses", { name: "Quality hold" })).body.id as string;
    await t.ownerDb.db.execute(sql`update warehouses set quality_hold = true where id = ${hold}`);
    await post(owner, "/stock-journals", { kind: "opening", lines: [{ itemId: id.s, warehouseId: hold, qty: "5", rate: "300" }] });
    const o = await salesOrder(id.s, "8");
    expect((await post(owner, `/sales-orders/${o.id}/reserve`)).status).toBe(200);
    expect(row((await get(owner, `/availability?itemIds=${id.s}`)).body.rows, id.s)).toMatchObject({ onHand: "55.0000", held: "5.0000", reserved: "8.0000", free: "42.0000" });
  });

  it("refuses a past date, a request that names nothing, and a store-limited user", async () => {
    expect((await get(owner, `/availability?styleId=${id.style}&asOf=${addDays(-1)}`)).body.error).toBe("availability_not_in_past");
    expect((await get(owner, "/availability")).body.error).toBe("choose_style_or_items");
    const clerk = await person("scoped", ["inventory.view", "sales.view"]);
    const member = ((await get(owner, "/members")).body as { id: string; email: string }[]).find((m) => m.email === clerk.email)!;
    expect((await t.call(owner, "PATCH", `/members/${member.id}`, { warehouseScope: [id.main] })).status).toBe(200);
    expect((await get(clerk.cookie, "/auth/me")).body.warehouseScope).toEqual([id.main]);
    expect((await get(clerk.cookie, `/availability?styleId=${id.style}`)).body.error).toBe("full_company_access_required");
  });

  it("shows nothing of another business's items", async () => {
    expect((await get(other, `/availability?styleId=${id.style}`)).body.rows).toEqual([]);
    expect((await get(other, `/availability?itemIds=${id.s},${id.m}`)).body.rows).toEqual([]);
  });
});

describe("backorders share incoming goods once (C27)", () => {
  it("never lets one purchase order quantity cover two orders, and says which order and what date", async () => {
    const z = await plainItem("Backorder Shirt", "8900000000201", "0");
    expect((await purchaseOrder(z, "40", addDays(5))).status).toBe(201);
    const first = await salesOrder(z, "30", addDays(10));
    const second = await salesOrder(z, "30", addDays(20));
    const back = (await get(owner, "/reports/backorders")).body;
    const item = row(back.items, z) as unknown as { wanted: string; coveredByIncoming: boolean; unmet: string; lines: { orderId: string; orderNumber: string; covered: string; unmet: string; promisedOn: string | null; source: string | null }[] };
    expect(item).toMatchObject({ wanted: "60.0000", coveredByIncoming: false, unmet: "20.0000" });
    const a = item.lines.find((l) => l.orderId === first.id)!, b = item.lines.find((l) => l.orderId === second.id)!;
    expect(a).toMatchObject({ orderNumber: first.number, covered: "30.0000", unmet: "0.0000", promisedOn: addDays(5), source: "po" });
    expect(b).toMatchObject({ orderNumber: second.number, covered: "10.0000", unmet: "20.0000" });

    // The date is stored against the line on request, and a date given by hand sits beside it.
    const stored = await post(owner, `/sales-orders/${first.id}/promise`);
    expect(stored.status, JSON.stringify(stored.body)).toBe(200);
    expect(stored.body.promises).toEqual([expect.objectContaining({ promisedOn: addDays(5), source: "po", qty: "30.0000" })]);
    const lineId = await lineOf(first.id);
    expect((await put(owner, `/sales-orders/${first.id}/lines/${lineId}/promise`, { promisedOn: addDays(7), note: "Told the buyer on the phone" })).status).toBe(200);
    const res = (await get(owner, `/sales-orders/${first.id}/reservations`)).body;
    expect(res.lines[0].promises.map((p: { source: string }) => p.source).sort()).toEqual(["manual", "po"]);
    const again = (await get(owner, "/reports/backorders")).body.items.find((x: { itemId: string }) => x.itemId === z);
    expect(again.lines.find((l: { orderId: string }) => l.orderId === first.id).manualPromise).toMatchObject({ promisedOn: addDays(7), note: "Told the buyer on the phone" });
    // Recomputing replaces the computed row and keeps the manual one.
    await post(owner, `/sales-orders/${first.id}/promise`);
    expect((await get(owner, `/sales-orders/${first.id}/reservations`)).body.lines[0].promises).toHaveLength(2);
  });

  it("serves the earlier delivery date first whatever order the orders were made in", async () => {
    const z = await plainItem("Backorder Kurta", "8900000000218", "0");
    await purchaseOrder(z, "10", addDays(4));
    const late = await salesOrder(z, "10", addDays(30));
    const early = await salesOrder(z, "10", addDays(8));
    const lines = (row((await get(owner, "/reports/backorders")).body.items, z) as unknown as { lines: { orderId: string; covered: string }[] }).lines;
    expect(lines.find((l) => l.orderId === early.id)!.covered).toBe("10.0000");
    expect(lines.find((l) => l.orderId === late.id)!.covered).toBe("0.0000");
  });
});

describe("swapping a line for another size or colour (C27)", () => {
  it("moves the line and its hold to the substitute, and says so in the order's history", async () => {
    const o = await salesOrder(id.s, "5");
    await post(owner, `/sales-orders/${o.id}/confirm`);
    const lineId = await lineOf(o.id);
    const r = await post(owner, `/sales-orders/${o.id}/lines/${lineId}/substitute`, { itemId: id.m, reason: "Customer accepts medium" });
    expect(r.status, JSON.stringify(r.body)).toBe(200);
    expect(r.body.lines[0]).toMatchObject({ itemId: id.m, held: "5.0000" });
    expect((await get(owner, `/sales-orders/${o.id}`)).body.lines[0].itemId).toBe(id.m);
    const history = (await get(owner, `/sales-orders/${o.id}/timeline`)).body as { entries: { code: string; reason: string | null }[] };
    expect(history.entries.find((e) => e.code === "substituted")?.reason).toContain("Customer accepts medium");
  });

  it("refuses another style, the same item, an item with no free stock, and a different tax rate", async () => {
    const o = await salesOrder(id.s, "2");
    const lineId = await lineOf(o.id);
    const swap = (itemId: string) => post(owner, `/sales-orders/${o.id}/lines/${lineId}/substitute`, { itemId });
    expect((await swap(id.otherStyle)).body.error).toBe("substitute_other_style");
    expect((await swap(id.s)).body.error).toBe("substitute_same_item");
    expect((await swap(id.l)).status).toBe(409); // no free stock yet: its purchase order has not arrived
    expect((await swap(id.l)).body.error).toBe("substitute_no_stock");
    await t.ownerDb.db.execute(sql`update items set gst_rate = 12 where id = ${id.m}`);
    expect((await swap(id.m)).body.error).toBe("substitute_tax_differs");
    await t.ownerDb.db.execute(sql`update items set gst_rate = 5 where id = ${id.m}`);
  });

  it("refuses once part of the line is delivered, or when the order is closed", async () => {
    const o = await salesOrder(id.s, "6");
    const lineId = await lineOf(o.id);
    const dn = await post(owner, "/delivery-notes", { customerId: id.shop, orderId: o.id, date: today, lines: [{ itemId: id.s, qty: "2", orderLineId: lineId }] });
    expect(dn.status, JSON.stringify(dn.body)).toBe(201);
    const refused = await post(owner, `/sales-orders/${o.id}/lines/${lineId}/substitute`, { itemId: id.m });
    expect(refused.status).toBe(409);
    expect(refused.body.error).toBe("line_already_delivered");
    const o2 = await salesOrder(id.s, "1");
    await post(owner, `/sales-orders/${o2.id}/close`);
    expect((await post(owner, `/sales-orders/${o2.id}/lines/${await lineOf(o2.id)}/substitute`, { itemId: id.m })).body.error).toBe("order_not_open");
  });

  it("needs the edit right, and cannot reach another business's order", async () => {
    const o = await salesOrder(id.s, "1");
    const lineId = await lineOf(o.id);
    const viewer = await person("viewer", ["sales.view"]);
    expect((await post(viewer.cookie, `/sales-orders/${o.id}/lines/${lineId}/substitute`, { itemId: id.m })).status).toBe(403);
    expect((await post(other, `/sales-orders/${o.id}/lines/${lineId}/substitute`, { itemId: id.m })).status).toBe(404);
    expect((await post(other, `/sales-orders/${o.id}/promise`)).status).toBe(404);
  });
});

describe("promise log (C30)", () => {
  it("records what was said, lists it by order, and marks it kept or broken", async () => {
    const o = await salesOrder(id.s, "1");
    const made = await post(owner, "/promises", { customerId: id.shop, orderId: o.id, channel: "whatsapp", promisedOn: addDays(3), text: "Said it would leave on Friday" });
    expect(made.status, JSON.stringify(made.body)).toBe(201);
    const list = (await get(owner, `/promises?orderId=${o.id}`)).body as { id: string; status: string; customer: string; channel: string }[];
    expect(list).toHaveLength(1);
    expect(list[0]).toMatchObject({ status: "open", customer: "Availability Shop", channel: "whatsapp" });
    const done = await t.call(owner, "PATCH", `/promises/${made.body.id}`, { status: "broken" });
    expect(done.status).toBe(200);
    expect((await get(owner, `/promises?customerId=${id.shop}&status=broken`)).body).toHaveLength(1);
    expect((await get(owner, `/promises?customerId=${id.shop}&status=open`)).body.filter((p: { id: string }) => p.id === made.body.id)).toHaveLength(0);
  });

  it("refuses an order that belongs to another customer, a bad channel, and short text", async () => {
    const o = await salesOrder(id.s, "1");
    const stranger = await account(owner, "Someone Else", "sundry_debtors");
    expect((await post(owner, "/promises", { customerId: stranger, orderId: o.id, channel: "phone", text: "Will call back" })).body.error).toBe("order_other_customer");
    expect((await post(owner, "/promises", { customerId: id.shop, channel: "pigeon", text: "Will call back" })).status).toBe(400);
    expect((await post(owner, "/promises", { customerId: id.shop, channel: "phone", text: "ok" })).status).toBe(400);
  });

  it("needs the sales rights, and stays inside the business", async () => {
    const viewer = await person("promiseviewer", ["sales.view"]);
    expect((await post(viewer.cookie, "/promises", { customerId: id.shop, channel: "phone", text: "Will call back" })).status).toBe(403);
    expect((await get(viewer.cookie, "/promises")).status).toBe(200);
    expect((await post(other, "/promises", { customerId: id.shop, channel: "phone", text: "Will call back" })).status).toBe(404);
    const mine = (await post(owner, "/promises", { customerId: id.shop, channel: "visit", text: "Promised a visit" })).body.id;
    expect((await t.call(other, "PATCH", `/promises/${mine}`, { status: "kept" })).status).toBe(404);
    expect((await get(other, "/promises")).body).toEqual([]);
  });
});

describe("lapsed holds release themselves (scheduler)", () => {
  it("lets the hold go once its date has passed, for that business only, and not twice", async () => {
    const o = await salesOrder(id.s, "3");
    expect((await post(owner, `/sales-orders/${o.id}/reserve`, { holdDays: 2 })).status).toBe(200);
    const mine = await salesOrder(id.s, "2");
    await post(owner, `/sales-orders/${mine.id}/reserve`, { holdDays: 2 });
    await t.ownerDb.db.execute(sql`update stock_reservations set hold_until = current_date - 1 where order_line_id in (select id from sales_order_lines where order_id = ${o.id})`);
    const tenant = [...await t.ownerDb.db.execute<{ tenant_id: string }>(sql`select tenant_id from sales_orders where id = ${o.id}`)][0]!.tenant_id;

    expect(await runLapsedHoldSweep(t.appDb.db, new Date(), tenant)).toBe(1);
    expect((await get(owner, `/sales-orders/${o.id}/reservations`)).body.lines[0].held).toBe("0.0000");
    expect((await get(owner, `/sales-orders/${mine.id}/reservations`)).body.lines[0].held).toBe("2.0000"); // not yet due
    const events = ((await get(owner, `/sales-orders/${o.id}/timeline`)).body as { entries: { code: string }[] }).entries;
    expect(events.some((e) => e.code === "hold_lapsed")).toBe(true);
    expect(await runLapsedHoldSweep(t.appDb.db, new Date(), tenant)).toBe(0);
  });
});
