import { readFileSync } from "node:fs";
import { join } from "node:path";
import postgres from "postgres";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { SYSTEM_ROLES, businessDate } from "@varchasv/domain";
import { withTenant } from "@varchasv/db";
import { saveFailedRun } from "../src/services/checkruns.js";
import { QUEUE_PROFILES, profileFor, queueKeys, workQueue } from "../src/services/workqueues.js";
import { OWNER_URL, testApp } from "./helpers.js";
// Freeze the business calendar, not session expiry/DB wall time.
vi.mock("@varchasv/domain", async (original) => ({...await original<typeof import("@varchasv/domain")>(), businessDate: () => "2026-11-15"}));

let t: Awaited<ReturnType<typeof testApp>>;
let sql: ReturnType<typeof postgres>;
let owner = "", other = "", tenantA = "";
const who: Record<string, string> = {};
const id: Record<string, string> = {};
const today = businessDate();

const call = (c: string, m: string, u: string, b?: unknown) => t.call(c, m, u, b);
const post = (c: string, u: string, b: unknown = {}) => call(c, "POST", u, b);
const get = (c: string, u: string) => call(c, "GET", u);

interface Item { key: string; count: number; amount: string | null; severity: string; href: string }
const queue = async (c: string, role = "mine") => (await get(c, `/work-queues/${role}`)).body as { profile: string; asOf: string; items: Item[] };
const keys = async (c: string, role = "mine") => (await queue(c, role)).items.map((i) => i.key).sort();
const found = async (c: string, key: string, role = "mine") => (await queue(c, role)).items.find((i) => i.key === key);

async function invite(role: string) {
  const roles = (await get(owner, "/roles")).body as { id: string; key: string }[];
  const row = roles.find((r) => r.key === role);
  expect(row, `role ${role} exists in a new business`).toBeTruthy();
  const inv = await post(owner, "/invitations", { email: `wq-${role}-${t.run}@test.varchasv.in`, roleId: row!.id });
  return (await call("", "POST", "/invitations/accept", { token: inv.body.inviteUrl.split("/invite/")[1], name: `wq ${role}`, password: "ledger-balanced-1" })).cookie as string;
}

beforeAll(async () => {
  t = await testApp();
  sql = postgres(OWNER_URL, { max: 1 });
  owner = (await t.signup("wqueue", { gstin: "27AAPFU0939F1ZV" })).cookie as string;
  other = (await t.signup("wqueueother", { gstin: "27AAPFU0939F1ZV" })).cookie as string;
  tenantA = (await get(owner, "/auth/me")).body.tenantId;
  for (const r of ["counter", "godown", "coordinator", "storekeeper", "accountant", "purchase", "sales", "viewer"]) who[r] = await invite(r);

  const groups: { id: string; key: string }[] = (await get(owner, "/accounts/groups")).body;
  id.shop = (await post(owner, "/accounts", { name: "Queue Shop", groupId: groups.find((g) => g.key === "sundry_debtors")!.id, stateCode: "27" })).body.id;
  id.sup = (await post(owner, "/accounts", { name: "Queue Supplier", groupId: groups.find((g) => g.key === "sundry_creditors")!.id, gstin: "29AAGCB7383J1Z4" })).body.id;
  const setup = (await get(owner, "/inventory/setup")).body;
  id.main = setup.warehouses[0].id;
  const it = await post(owner, "/items", { name: "Queue Shirt", hsn: "6205", gstRate: "5", uomId: setup.uoms.find((u: { code: string }) => u.code === "PCS").id, saleRate: "500", purchaseRate: "300", barcode: "8903000000011" });
  id.shirt = it.body.id;
  await post(owner, "/stock-journals", { kind: "opening", lines: [{ itemId: id.shirt, warehouseId: id.main, qty: "10", rate: "300" }] });
});
afterAll(async () => {
  await sql.end();
  await t.close();
});

const order = async (qty: string) => {
  const o = await post(owner, "/sales-orders", { customerId: id.shop, date: today, lines: [{ itemId: id.shirt, qty, rate: "500" }] });
  expect(o.status, JSON.stringify(o.body)).toBe(201);
  return o.body.id as string;
};

describe("the roles", () => {
  it("makes counter, godown and coordinator part of every new business, with rights no wider than their work", async () => {
    const roles = (await get(owner, "/roles")).body as { key: string; permissions: string[]; system: boolean }[];
    for (const key of ["counter", "godown", "coordinator"] as const) {
      const r = roles.find((x) => x.key === key)!;
      expect(r.system).toBe(true);
      expect([...r.permissions].sort()).toEqual([...SYSTEM_ROLES[key]].sort());
    }
    const perms = (key: keyof typeof SYSTEM_ROLES) => new Set<string>(SYSTEM_ROLES[key]);
    expect(perms("counter").has("sales.approve")).toBe(false);
    expect(perms("counter").has("special.changeSaleRate")).toBe(false);
    expect(perms("godown").has("sales.approve")).toBe(false);
    expect(perms("godown").has("inventory.approve")).toBe(false);
    expect(perms("coordinator").has("sales.approve")).toBe(false);
    expect(perms("coordinator").has("sales.create")).toBe(true);
  });

  it("leaves the rights of the roles that already existed as they were", () => {
    expect(SYSTEM_ROLES.storekeeper).toEqual(["inventory.view", "inventory.create", "inventory.edit", "inventory.submit", "inventory.export", "inventory.print", "sales.view", "purchase.view", "company.view"]);
    expect(SYSTEM_ROLES.sales).toContain("sales.reprint");
    expect(SYSTEM_ROLES.viewer).toContain("sales.view");
  });

  it("gives a role with no queue of its own the owner's, and every queue name a role", () => {
    expect(profileFor("godown")).toBe("godown");
    expect(profileFor("admin")).toBe("owner");
    expect(profileFor("hr")).toBe("owner");
    expect(profileFor(null)).toBe("owner");
    expect(QUEUE_PROFILES).toContain("coordinator");
    expect(new Set(queueKeys).size).toBe(queueKeys.length);
  });

  it("words every queue item in plain English", () => {
    const en = JSON.parse(readFileSync(join(__dirname, "..", "..", "..", "packages", "i18n", "messages", "en.json"), "utf8")) as { workQueue: { items: Record<string, string> } };
    expect(queueKeys.filter((k) => !en.workQueue.items[k])).toEqual([]);
  });
});

describe("a business with nothing waiting", () => {
  it("shows an empty queue to everyone", async () => {
    expect(await keys(owner)).toEqual([]);
    expect(await keys(who.godown!)).toEqual([]);
    expect((await queue(who.counter!)).profile).toBe("counter");
    expect((await queue(who.godown!)).profile).toBe("godown");
    expect((await queue(owner)).profile).toBe("owner");
  });
});

describe("orders, picking and packing", () => {
  it("puts an order with stock set aside in front of the people who pick it, and a short one in front of the people who sort it out", async () => {
    id.a = await order("4");
    id.b = await order("50");
    id.c = await order("1");
    await post(owner, `/sales-orders/${id.a}/reserve`);
    await post(owner, `/sales-orders/${id.b}/reserve`);
    await sql`update sales_orders set credit_hold = true where id = ${id.c}::uuid`;

    expect(await found(who.godown!, "ordersToPick")).toMatchObject({ count: 2, severity: "info", href: "/inventory/pick-lists" });
    expect(await found(who.storekeeper!, "ordersToPick")).toMatchObject({ count: 2 });
    expect(await found(who.coordinator!, "ordersToPick")).toMatchObject({ count: 2 });
    expect(await found(who.counter!, "ordersToPick")).toBeUndefined();
    expect(await found(who.accountant!, "ordersToPick")).toBeUndefined();

    expect(await found(who.coordinator!, "ordersShort")).toMatchObject({ count: 1, severity: "warn", href: "/sales/backorders" });
    expect(await found(who.sales!, "ordersShort")).toMatchObject({ count: 1 });
    expect(await found(who.godown!, "ordersShort")).toBeUndefined();
  });

  it("shows a credit-held order only to someone who may clear the hold", async () => {
    expect(await found(owner, "creditHeldOrders")).toMatchObject({ count: 1, severity: "warn", href: "/sales/orders" });
    expect(await found(who.accountant!, "creditHeldOrders")).toBeUndefined(); // clearing a hold needs the approve right, which only owners and administrators hold
    expect(await found(who.coordinator!, "creditHeldOrders")).toBeUndefined();
    expect(await found(who.godown!, "creditHeldOrders")).toBeUndefined();
    // Asking for the accountant's queue does not show a godown person what they have no right to open.
    expect(await found(who.godown!, "creditHeldOrders", "accountant")).toBeUndefined();
    expect((await keys(who.godown!, "accountant")).includes("checkFailures")).toBe(false);
  });

  it("moves an order from to-pick to being picked, and then to picked and not packed", async () => {
    const list = await post(owner, "/pick-lists", { orderId: id.a, warehouseId: id.main });
    expect(list.status, JSON.stringify(list.body)).toBe(201);
    expect(await found(who.godown!, "ordersToPick")).toMatchObject({ count: 1 });
    expect(await found(who.godown!, "openPickLists")).toMatchObject({ count: 1 });
    expect(await found(who.godown!, "pickedNotPacked")).toBeUndefined();
    await post(owner, `/pick-lists/${list.body.id}/scan`, { code: "8903000000011", qty: 4 });
    expect((await post(owner, `/pick-lists/${list.body.id}/complete`)).status).toBe(200);
    expect(await found(who.godown!, "openPickLists")).toBeUndefined();
    expect(await found(who.godown!, "pickedNotPacked")).toMatchObject({ count: 1, severity: "warn" });
    const box = (await post(owner, "/packing-boxes", {})).body.id as string;
    await post(owner, `/pick-lists/${list.body.id}/pack-scan`, { boxId: box, code: "8903000000011", qty: 4 });
    expect(await found(who.godown!, "pickedNotPacked")).toBeUndefined();
  });

  it("lists a challan that went out without proof of delivery once a few days have passed, and a late claim as an error", async () => {
    const note = await post(owner, "/delivery-notes", { customerId: id.shop, date: "2026-10-01", warehouseId: id.main, lines: [{ itemId: id.shirt, qty: "1" }] });
    expect(note.status, JSON.stringify(note.body)).toBe(201);
    expect(await found(who.godown!, "challansNoProof")).toMatchObject({ count: 1, severity: "info", href: "/sales/delivery-proofs" });
    expect(await found(who.counter!, "challansNoProof")).toBeUndefined();
    const noteLine = (await get(owner, `/delivery-notes/${note.body.id}`)).body.lines[0].id as string;
    const proof = await post(owner, `/delivery-notes/${note.body.id}/proof`, { receivedOn: "2026-10-03", receivedBy: "Gita", lines: [{ noteLineId: noteLine, damaged: "1" }] });
    expect(proof.status, JSON.stringify(proof.body)).toBe(201);
    expect(await found(who.godown!, "challansNoProof")).toBeUndefined();
    expect(await found(who.coordinator!, "claimsDue")).toMatchObject({ count: 1, severity: "error" });
    expect(await found(who.godown!, "claimsDue")).toBeUndefined();
  });
});

describe("buying and paying", () => {
  it("lists a late order, an open supplier claim and a held bill for the buyer and the accountant, with the money", async () => {
    const po = await post(owner, "/purchase-orders", { supplierId: id.sup, date: "2026-09-01", expectedOn: "2026-09-10", lines: [{ itemId: id.shirt, qty: "100", rate: "300" }] });
    expect(po.status, JSON.stringify(po.body)).toBe(201);
    const poLine = (await get(owner, `/purchase-orders/${po.body.id}`)).body.lines[0].id as string;
    expect(await found(who.purchase!, "latePurchaseOrders")).toMatchObject({ count: 1, severity: "warn", href: "/purchase/late-orders" });
    expect(await found(who.storekeeper!, "latePurchaseOrders")).toMatchObject({ count: 1 });
    expect(await found(who.godown!, "latePurchaseOrders")).toBeUndefined();

    const grn = await post(owner, "/goods-receipts", { supplierId: id.sup, orderId: po.body.id, date: "2026-09-12", lines: [{ itemId: id.shirt, qty: "90", short: "10", orderLineId: poLine }] });
    expect(grn.status, JSON.stringify(grn.body)).toBe(201);
    const claim = await found(who.purchase!, "supplierClaimsOpen");
    expect(claim).toMatchObject({ count: 1, severity: "error", href: "/purchase/claims" });
    expect(Number(claim!.amount)).toBeGreaterThan(0);
    expect(await found(who.accountant!, "supplierClaimsOpen")).toMatchObject({ count: 1 });
    expect(await found(who.sales!, "supplierClaimsOpen")).toBeUndefined();

    const receiptLine = (await get(owner, `/goods-receipts/${grn.body.id}`)).body.lines[0].id as string;
    const bill = await post(owner, "/purchase-bills", { supplierId: id.sup, date: "2026-09-15", supplierInvoiceNo: "WQ/1", supplierInvoiceDate: "2026-09-14", lines: [{ itemId: id.shirt, qty: "90", rate: "330", orderLineId: poLine, receiptLineId: receiptLine }] });
    expect(bill.body).toMatchObject({ paymentHold: true });
    const held = await found(who.accountant!, "billsOnHold");
    expect(held).toMatchObject({ count: 1, severity: "warn", href: "/purchase/match-exceptions" });
    expect(Number(held!.amount)).toBeGreaterThan(0);
  });

  it("lists customers who owe past the due date, with the amount", async () => {
    const inv = await post(owner, "/sales-invoices", { customerId: id.shop, date: "2026-08-01", dueOn: "2026-08-15", lines: [{ itemId: id.shirt, qty: "1", rate: "500" }] });
    expect(inv.status, JSON.stringify(inv.body)).toBe(201);
    const over = await found(who.accountant!, "receivablesOverdue");
    expect(over).toMatchObject({ count: 1, severity: "warn", href: "/reports/receivables" });
    expect(Number(over!.amount)).toBeGreaterThan(0);
    expect(await found(who.sales!, "receivablesOverdue")).toBeUndefined(); // the sales role cannot open accounts
    expect(await found(who.counter!, "receivablesOverdue")).toBeUndefined();
  });
});

describe("the books", () => {
  it("shows the failures of the last record-check run to the accountant, as an error when one is an error", async () => {
    expect(await found(who.accountant!, "checkFailures")).toBeUndefined();
    const run = await post(owner, "/reports/checks/run");
    expect(run.status).toBe(200);
    const f = await found(who.accountant!, "checkFailures");
    expect(f).toMatchObject({ count: run.body.failing, href: "/reports/checks" });
    expect(f!.severity).toBe(run.body.errors > 0 ? "error" : "warn");
    expect(await found(who.godown!, "checkFailures")).toBeUndefined();
  });

  it("keeps a run that could not be made as a failed run, so the owner sees it", async () => {
    await withTenant(t.appDb.db, tenantA, (tx) => saveFailedRun(tx, tenantA, today));
    const f = await found(who.accountant!, "checkFailures");
    expect(f!.severity).toBe("error");
    const runs = (await get(owner, "/reports/checks/runs")).body as { checks: number; failing: number }[];
    expect(runs[0]).toMatchObject({ checks: 0, failing: 1 });
  });

  it("says a GSTR-3B is not recorded as filed only after the due date, and not once it is", async () => {
    const perms = new Set<string>(SYSTEM_ROLES.accountant);
    const keysAt = async (day: string) => (await withTenant(t.appDb.db, tenantA, (tx) => workQueue(tx, "accountant", perms, day))).items.map((i) => i.key);
    expect(await keysAt("2026-11-18")).not.toContain("gstNotFiled");
    expect(await keysAt("2026-11-25")).toContain("gstNotFiled");
    const period = "102026";
    await sql`insert into gst_workpapers (tenant_id, company_id, return_type, period, status) select ${tenantA}::uuid, id, 'GSTR3B', ${period}, 'filed' from companies where tenant_id = ${tenantA}::uuid limit 1`;
    expect(await keysAt("2026-11-25")).not.toContain("gstNotFiled");
  });
});

describe("who may ask, and whose work they see", () => {
  it("shows another business only its own work", async () => {
    expect(await keys(other)).toEqual([]);
    expect(await keys(other, "godown")).toEqual([]);
  });

  it("refuses an unknown queue and an anonymous caller", async () => {
    expect((await get(owner, "/work-queues/janitor")).status).toBe(400);
    expect((await call("", "GET", "/work-queues/mine")).status).toBe(401);
    expect((await call("", "GET", "/work-queues/godown")).status).toBe(401);
  });

  it("gives someone who can only view the items they may open, and a counter an empty queue", async () => {
    const viewer = await keys(who.viewer!);
    expect(viewer).not.toContain("creditHeldOrders");
    expect(viewer).toContain("ordersShort");
    expect(await keys(who.counter!)).toEqual([]);
  });

  it("sorts the worst first", async () => {
    const rank = { error: 0, warn: 1, info: 2 } as Record<string, number>;
    const items = (await queue(owner)).items;
    expect(items.length).toBeGreaterThan(3);
    expect(items.map((i) => rank[i.severity])).toEqual([...items.map((i) => rank[i.severity])].sort((a, b) => a - b));
  });
});
