import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { sql } from "drizzle-orm";
import { businessDate } from "@varchasv/domain";
import { testApp } from "./helpers.js";

let t: Awaited<ReturnType<typeof testApp>>;
let owner: string;
const id: Record<string, string> = {};
const today = businessDate();
const get = (cookie: string, url: string) => t.call(cookie, "GET", url);
const post = (cookie: string, url: string, body: unknown = {}) => t.call(cookie, "POST", url, body);

/** Makes a person with exactly these permissions and returns their session. */
async function person(name: string, permissions: string[]) {
  const role = await post(owner, "/roles", { name: `Role ${name}`, permissions });
  expect(role.status).toBe(201);
  const inv = await post(owner, "/invitations", { email: `${name}-${t.run}@test.varchasv.in`, roleId: role.body.id });
  const ok = await t.call("", "POST", "/invitations/accept", { token: inv.body.inviteUrl.split("/invite/")[1], name, password: "ledger-balanced-1" });
  return ok.cookie as string;
}

const debtor = async (name: string, extra: Record<string, unknown> = {}) => {
  const groups: { id: string; key: string }[] = (await get(owner, "/accounts/groups")).body;
  const r = await post(owner, "/accounts", { name, groupId: groups.find((g) => g.key === "sundry_debtors")!.id, stateCode: "27", ...extra });
  expect(r.status, JSON.stringify(r.body)).toBe(201);
  return r.body.id as string;
};
const order = async (customerId: string, itemId: string, qty: string, extra: Record<string, unknown> = {}) =>
  post(owner, "/sales-orders", { customerId, date: today, lines: [{ itemId, qty, rate: "500" }], ...extra });
const newItem = async (name: string, barcode: string, stock: string) => {
  const setup = (await get(owner, "/inventory/setup")).body;
  const uomId = setup.uoms.find((u: { code: string }) => u.code === "PCS").id;
  const item = (await post(owner, "/items", { name, hsn: "6205", gstRate: "5", uomId, saleRate: "500", barcode })).body.id as string;
  if (stock !== "0") await post(owner, "/stock-journals", { kind: "opening", lines: [{ itemId: item, warehouseId: id.main, qty: stock, rate: "300" }] });
  return item;
};

beforeAll(async () => {
  t = await testApp();
  owner = (await t.signup("ordercontrol", { gstin: "27AAPFU0939F1ZV" })).cookie as string;
  id.main = (await get(owner, "/inventory/setup")).body.warehouses[0].id;
  id.plenty = await newItem("Plenty Shirt", "8900000000101", "500");
  id.scarce = await newItem("Scarce Shirt", "8900000000118", "10");
  id.pick = await newItem("Pick Shirt", "8900000000125", "20");
});
afterAll(() => t.close());

describe("credit exposure inside the order (C28)", () => {
  it("counts orders not yet invoiced against the limit, and shows the headroom", async () => {
    const shop = await debtor("Exposure Shop", { creditLimit: "10000", creditControl: "block" });
    const first = await order(shop, id.plenty, "10"); // 5,000 + 5% GST = 5,250
    expect(first.status, JSON.stringify(first.body)).toBe(201);
    const credit = (await get(owner, `/customers/${shop}/credit`)).body;
    expect(credit).toMatchObject({ limit: "10000.00", owed: "0.00", pendingOrders: "5250.00", exposure: "5250.00", headroom: "4750.00", over: false });
    // The ledger is still empty, so the old balance-only check would have let this through.
    const second = await order(shop, id.plenty, "10");
    expect(second.status).toBe(409);
    expect(second.body.error).toBe("credit_blocked");
  });

  it("lets only an approver override a block, needs a reason, and keeps the reason on the order", async () => {
    const shop = await debtor("Override Shop", { creditLimit: "1000", creditControl: "block" });
    const clerk = await person("clerk", ["sales.view", "sales.create"]);
    const refused = await post(clerk, "/sales-orders", { customerId: shop, date: today, lines: [{ itemId: id.plenty, qty: "10", rate: "500" }], overrideCredit: true, overrideReason: "Phone approval" });
    expect(refused.status).toBe(403);
    expect(refused.body.error).toBe("override_not_allowed");
    expect((await order(shop, id.plenty, "10", { overrideCredit: true })).body.error).toBe("override_reason_required");
    const ok = await order(shop, id.plenty, "10", { overrideCredit: true, overrideReason: "Owner approved by phone" });
    expect(ok.status, JSON.stringify(ok.body)).toBe(201);
    const saved = (await get(owner, `/sales-orders/${ok.body.id}`)).body;
    expect(saved).toMatchObject({ creditOverrideReason: "Owner approved by phone", creditHold: false });
    expect(saved.creditOverrideBy).toBeTruthy();
  });

  it("refuses a customer with a bill overdue too long", async () => {
    const shop = await debtor("Overdue Shop", { blockOverdueDays: 30, creditControl: "block" });
    const old = await post(owner, "/sales-invoices", { customerId: shop, date: "2026-06-01", dueOn: "2026-06-15", lines: [{ itemId: id.plenty, qty: "1", rate: "500" }] });
    expect(old.status, JSON.stringify(old.body)).toBe(201);
    const blocked = await order(shop, id.plenty, "1");
    expect(blocked.status).toBe(409);
    expect(blocked.body.error).toBe("overdue_blocked");
  });

  it("puts a warn-only breach on credit hold, which stops stock being set aside until an approver clears it", async () => {
    const shop = await debtor("Warn Shop", { creditLimit: "1000", creditControl: "warn" });
    const o = await order(shop, id.plenty, "10");
    expect(o.status).toBe(201);
    expect(o.body.warnings.map((w: { code: string }) => w.code)).toEqual(["credit_limit_exceeded"]);
    expect((await get(owner, `/sales-orders/${o.body.id}`)).body.creditHold).toBe(true);
    const held = await post(owner, `/sales-orders/${o.body.id}/reserve`);
    expect(held.status).toBe(409);
    expect(held.body.error).toBe("credit_hold");
    const clerk = await person("holdclerk", ["sales.view", "sales.create", "sales.edit"]);
    expect((await post(clerk, `/sales-orders/${o.body.id}/credit-hold`, { hold: false, reason: "Cheque received" })).status).toBe(403);
    expect((await post(owner, `/sales-orders/${o.body.id}/credit-hold`, { hold: false })).status).toBe(400);
    const cleared = await post(owner, `/sales-orders/${o.body.id}/credit-hold`, { hold: false, reason: "Cheque received" });
    expect(cleared.body).toMatchObject({ creditHold: false });
    expect((await post(owner, `/sales-orders/${o.body.id}/reserve`)).status).toBe(200);
  });
});

describe("reservation control (C26)", () => {
  it("never lets two orders reserve the same last pieces at once", async () => {
    const [a, b] = [await debtor("Race A"), await debtor("Race B")];
    const oa = (await order(a, id.scarce, "10")).body.id as string;
    const ob = (await order(b, id.scarce, "10")).body.id as string;
    const [ra, rb] = await Promise.all([post(owner, `/sales-orders/${oa}/reserve`), post(owner, `/sales-orders/${ob}/reserve`)]);
    expect(ra.status).toBe(200);
    expect(rb.status).toBe(200);
    const held = [ra.body.lines[0].held, rb.body.lines[0].held].sort();
    expect(held).toEqual(["0.0000", "10.0000"]);
    const stock = (await get(owner, `/reports/stock-summary?asOf=${today}&includeCommitments=true`)).body.rows.find((r: { itemId: string }) => r.itemId === id.scarce);
    expect(Number(stock.reservedQty)).toBe(10);
  });

  it("releases with a reason, writes it to the order history, and refuses once the order is closed", async () => {
    const shop = await debtor("Release Shop");
    const o = (await order(shop, id.plenty, "5")).body.id as string;
    expect((await post(owner, `/sales-orders/${o}/reserve`)).body.lines[0].held).toBe("5.0000");
    const clerk = await person("releaser", ["sales.view", "sales.create"]);
    expect((await post(clerk, `/sales-orders/${o}/release`, { reason: "Customer asked" })).status).toBe(403);
    const released = await post(owner, `/sales-orders/${o}/release`, { reason: "Customer asked to wait" });
    expect(released.status).toBe(200);
    expect(released.body.lines[0].held).toBe("0.0000");
    const tl = (await get(owner, `/sales-orders/${o}/timeline`)).body;
    expect(tl.entries.find((e: { code: string }) => e.code === "released")).toMatchObject({ reason: "Customer asked to wait", qty: "5.0000" });
    expect((await post(owner, `/sales-orders/${o}/close`)).status).toBe(200);
    const late = await post(owner, `/sales-orders/${o}/release`, {});
    expect(late.status).toBe(409);
    expect(late.body.error).toBe("order_not_open");
  });

  it("confirms an order, and lets a hold lapse on its date", async () => {
    const shop = await debtor("Hold Shop");
    const o = (await order(shop, id.plenty, "4")).body.id as string;
    const confirmed = await post(owner, `/sales-orders/${o}/confirm`, { holdDays: 1 });
    expect(confirmed.status, JSON.stringify(confirmed.body)).toBe(200);
    expect(confirmed.body.lines[0].held).toBe("4.0000");
    // Not due yet today; run the sweep as if two days had passed.
    const swept = await post(owner, "/sales-orders/release-expired");
    expect(swept.body).toMatchObject({ lapsed: 0 });
    await t.ownerDb.db.execute(sql`update stock_reservations set hold_until = current_date - 1 where order_line_id in (select id from sales_order_lines where order_id = ${o})`);
    const after = await post(owner, "/sales-orders/release-expired");
    expect(after.body.lapsed).toBeGreaterThanOrEqual(1);
    expect((await get(owner, `/sales-orders/${o}/reservations`)).body.lines[0].held).toBe("0.0000");
    const tl = (await get(owner, `/sales-orders/${o}/timeline`)).body;
    expect(tl.entries.map((e: { code: string }) => e.code)).toEqual(expect.arrayContaining(["confirmed", "reserved", "hold_lapsed"]));
  });

  it("takes a short pick off the reservation and records it", async () => {
    const shop = await debtor("Pick Shop");
    const o = (await order(shop, id.pick, "10")).body.id as string;
    expect((await post(owner, `/sales-orders/${o}/reserve`)).body.lines[0].held).toBe("10.0000");
    const list = await post(owner, "/pick-lists", { orderId: o, warehouseId: id.main });
    expect(list.status, JSON.stringify(list.body)).toBe(201);
    expect((await post(owner, `/pick-lists/${list.body.id}/scan`, { code: "8900000000125", qty: 7 })).body.result).toBe("ok");
    expect((await post(owner, `/pick-lists/${list.body.id}/complete`, {})).body.error).toBe("lines_missing");
    expect((await post(owner, `/pick-lists/${list.body.id}/complete`, { acceptShort: true })).status).toBe(200);
    const after = (await get(owner, `/sales-orders/${o}/reservations`)).body;
    expect(after.lines[0]).toMatchObject({ held: "7.0000", toGet: "3.0000" });
    const tl = (await get(owner, `/sales-orders/${o}/timeline`)).body;
    expect(tl.entries.find((e: { code: string }) => e.code === "short_pick")).toMatchObject({ qty: "3.0000" });
    expect(tl.entries.find((e: { code: string }) => e.code === "picked")).toMatchObject({ qty: "7.0000" });
  });

  it("will not cancel an order once goods have gone out on it", async () => {
    const shop = await debtor("Dispatch Shop");
    const o = (await order(shop, id.plenty, "6")).body;
    const line = (await get(owner, `/sales-orders/${o.id}`)).body.lines[0];
    const dc = await post(owner, "/delivery-notes", { customerId: shop, orderId: o.id, date: today, lines: [{ itemId: id.plenty, qty: "2", orderLineId: line.id }] });
    expect(dc.status, JSON.stringify(dc.body)).toBe(201);
    const cancel = await post(owner, `/sales-orders/${o.id}/cancel`);
    expect(cancel.status).toBe(409);
    expect(cancel.body.error).toBe("order_has_deliveries");
  });

  it("answers 404 for another business's order", async () => {
    const other = (await t.signup("ordercontrol-other")).cookie as string;
    const shop = await debtor("Private Shop");
    const o = (await order(shop, id.plenty, "1")).body.id as string;
    for (const [m, url] of [["POST", `/sales-orders/${o}/reserve`], ["POST", `/sales-orders/${o}/release`], ["POST", `/sales-orders/${o}/confirm`], ["GET", `/sales-orders/${o}/timeline`], ["GET", `/customers/${shop}/credit`]] as const) {
      expect((await t.call(other, m, url, m === "POST" ? {} : undefined)).status, url).toBe(404);
    }
  });
});

describe("order timeline (C29)", () => {
  it("lists what happened to the order, oldest first, with the people who did it", async () => {
    const shop = await debtor("Timeline Shop");
    const o = (await order(shop, id.plenty, "3")).body.id as string;
    await post(owner, `/sales-orders/${o}/reserve`);
    const line = (await get(owner, `/sales-orders/${o}`)).body.lines[0];
    expect((await post(owner, "/delivery-notes", { customerId: shop, orderId: o, date: today, lines: [{ itemId: id.plenty, qty: "3", orderLineId: line.id }] })).status).toBe(201);
    const tl = (await get(owner, `/sales-orders/${o}/timeline`)).body;
    const codes = tl.entries.map((e: { code: string }) => e.code);
    expect(codes[0]).toBe("order_created");
    expect(codes).toEqual(expect.arrayContaining(["reserved", "challan_posted"]));
    const times = tl.entries.map((e: { at: string }) => e.at);
    expect([...times].sort()).toEqual(times);
    expect(tl.entries[0].by).toBeTruthy();
  });

  it("is private to the business", async () => {
    const other = (await t.signup("timeline-other")).cookie as string;
    const shop = await debtor("Timeline Private");
    const o = (await order(shop, id.plenty, "1")).body.id as string;
    expect((await t.call(other, "GET", `/sales-orders/${o}/timeline`)).status).toBe(404);
  });
});
