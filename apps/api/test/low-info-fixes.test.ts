import { readFileSync } from "node:fs";
import { join } from "node:path";
import { sql } from "drizzle-orm";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { withTenant } from "@varchasv/db";
import { requestLeave } from "../src/services/hr.js";
import { form24qCsv } from "../src/services/statutory.js";
import { form26qCsv } from "../src/services/tds.js";
import { form27eqCsv } from "../src/services/tcs.js";
import { testApp } from "./helpers.js";

/** Regression tests for the Low and Info findings of the 2026-12-07 review. Each test names its finding. */

let t: Awaited<ReturnType<typeof testApp>>;
let c = "";
let tenantId = "";
const id: Record<string, string> = {};
let setup: { uoms: { id: string; code: string }[]; warehouses: { id: string; name: string }[] };

const get = async (cookie: string, url: string) => (await t.call(cookie, "GET", url)).body;
const post = (cookie: string, url: string, body: unknown) => t.call(cookie, "POST", url, body);

/** A person with exactly the given permissions: a custom role, an invitation, and their own session. */
async function person(tag: string, permissions: string[]) {
  const role = (await post(c, "/roles", { name: `Role ${tag}`, permissions })).body;
  const inv = await post(c, "/invitations", { email: `${tag}-${t.run}@test.varchasv.in`, roleId: role.id });
  const token = inv.body.inviteUrl.split("/invite/")[1];
  return (await t.call("", "POST", "/invitations/accept", { token, name: `Person ${tag}`, password: "ledger-balanced-1" })).cookie as string;
}

beforeAll(async () => {
  t = await testApp();
  const s = await t.signup("lowinfo", { gstin: "27AAPFU0939F1ZV" });
  c = s.cookie;
  tenantId = s.body.tenantId;
  setup = await get(c, "/inventory/setup");
  const groups: { id: string; key: string }[] = await get(c, "/accounts/groups");
  id.creditor = (await post(c, "/accounts", { name: "Low Info Supplier", groupId: groups.find((g) => g.key === "sundry_creditors")!.id, stateCode: "27" })).body.id;
  id.item = (await post(c, "/items", { name: "Low Info Shirt", hsn: "6205", gstRate: "5", uomId: setup.uoms.find((u) => u.code === "PCS")!.id, purchaseRate: "100", saleRate: "150" })).body.id;
  id.emp1 = (await post(c, "/employees", { name: "Low Info One", gender: "male", joinedOn: "2026-04-01", workState: "27" })).body.id;
  id.emp2 = (await post(c, "/employees", { name: "Low Info Two", gender: "female", joinedOn: "2026-04-01", workState: "27" })).body.id;
});
afterAll(() => t.close());

describe("DEV-017: a negative quantity is refused by name at /tools/gst", () => {
  it("answers invalid_quantity instead of a discount error", async () => {
    const r = await t.call("", "POST", "/tools/gst", {
      ctx: { supplierState: "27", placeOfSupply: "27" },
      lines: [{ qty: -1, rate: "100", gstRate: "5" }],
    });
    expect(r.status).toBe(400);
    expect((r.body as { error: string }).error).toBe("validation");
    expect((r.body as { issues: { path: string; message: string }[] }).issues[0]).toMatchObject({ path: "lines.0.qty", message: "invalid_quantity" });
    const negativeText = await t.call("", "POST", "/tools/gst", {
      ctx: { supplierState: "27", placeOfSupply: "27" },
      lines: [{ qty: "-2", rate: "100", gstRate: "5" }],
    });
    expect((negativeText.body as { issues: { message: string }[] }).issues[0]!.message).toBe("invalid_quantity");
  });
});

describe("DEV-022: sync push does not demand accounts.view from a sales-only user", () => {
  it("accepts a batch from a user whose own ops name their permissions", async () => {
    const deviceId = (await post(c, "/devices", { name: "Low Info Device", platform: "windows" })).body.id;
    const seller = await person("syncseller", ["sales.view", "sales.create", "inventory.view"]);
    const r = await post(seller, "/sync/push", { deviceId, ops: [] });
    expect(r.status).toBe(200);
    expect(r.body.results).toEqual([]);
    // The device and the ops still hold the line: an unknown device is refused for the same user.
    expect((await post(seller, "/sync/push", { deviceId: crypto.randomUUID(), ops: [] })).status).toBe(404);
  });
});

describe("CS-016: verifying the audit chain reads and does not seal", () => {
  it("reports the unsealed entries instead of sealing them under settings.view", async () => {
    const groups: { id: string; key: string }[] = await get(c, "/accounts/groups");
    await post(c, "/accounts", { name: "Low Info Audit Probe", groupId: groups.find((g) => g.key === "sundry_debtors")!.id, stateCode: "27" });
    const first = (await post(c, "/audit-log/verify", {})).body as { ok: boolean; unsealed: number; checked: number; sealedNow?: number };
    expect(first.ok).toBe(true);
    expect(first).not.toHaveProperty("sealedNow");
    expect(first.unsealed).toBeGreaterThan(0);
    const second = (await post(c, "/audit-log/verify", {})).body as { unsealed: number };
    expect(second.unsealed).toBe(first.unsealed);
  });
});

describe("QA-B-007: a purchase order's delivery date cannot precede the order", () => {
  const order = (expectedOn?: string) => post(c, "/purchase-orders", {
    supplierId: id.creditor, date: "2026-12-07", ...(expectedOn ? { expectedOn } : {}),
    lines: [{ itemId: id.item, qty: "1", rate: "100" }],
  });

  it("refuses expectedOn before the order date and keeps a valid one", async () => {
    const early = await order("2020-01-01");
    expect(early.status).toBe(400);
    expect(early.body.error).toBe("expected_before_order_date");
    const same = await order("2026-12-07");
    expect(same.status).toBe(201);
    const later = await order("2026-12-31");
    expect(later.status).toBe(201);
  });
});

describe("QA-B-013: a GET does not seed master data", () => {
  it("leaves the units and warehouses of a brand-new company to the signup, not to GET /items", async () => {
    const fresh = await t.signup("lowinfo-fresh");
    const count = async () => {
      const [row] = (await t.ownerDb.db.execute<{ n: number }>(sql`select count(*)::int as n from uoms where company_id = ${fresh.body.companyId}`)) as unknown as [{ n: number }];
      const [wh] = (await t.ownerDb.db.execute<{ n: number }>(sql`select count(*)::int as n from warehouses where company_id = ${fresh.body.companyId}`)) as unknown as [{ n: number }];
      return { uoms: Number(row?.n ?? 0), warehouses: Number(wh?.n ?? 0) };
    };
    const before = await count();
    // The units and the default store exist because the business was created, not because somebody read a page.
    expect(before.uoms).toBeGreaterThan(0);
    expect(before.warehouses).toBe(1);
    expect((await t.call(fresh.cookie, "GET", "/items")).status).toBe(200);
    await t.call(fresh.cookie, "GET", "/inventory/setup");
    expect(await count()).toEqual(before);
  });
});

describe("QA-D-019: an idempotent leave request only returns the caller's own row", () => {
  it("returns the same request for its own employee and refuses another employee's id", async () => {
    const types: { id: string; code: string }[] = await get(c, "/leave-types");
    const lop = types.find((x) => x.code === "LOP")!.id;
    const me = (await get(c, "/auth/me")).user.id as string;
    const actor = { tenantId, userId: me };
    const input = { id: crypto.randomUUID(), employeeId: id.emp1!, leaveTypeId: lop, fromDate: "2026-12-07", toDate: "2026-12-07" };
    const first = await withTenant(t.appDb.db, tenantId, (tx) => requestLeave(tx, actor, input));
    expect(first.id).toBe(input.id);
    const replay = await withTenant(t.appDb.db, tenantId, (tx) => requestLeave(tx, actor, input));
    expect(replay.id).toBe(input.id);
    await expect(withTenant(t.appDb.db, tenantId, (tx) => requestLeave(tx, actor, { ...input, employeeId: id.emp2! }))).rejects.toMatchObject({ code: "id_in_use" });
  });
});

describe("QA-D-021: a spreadsheet cell that looks like a formula is neutralised", () => {
  it("prefixes a name that Excel would run, and leaves numbers alone", () => {
    const out = form24qCsv({
      fy: "2026-27", quarter: 1,
      deductees: [{ employeeCode: "E0001", name: "=1+1", pan: "ABCPK1234F", section: "192", period: "2026-05", paidOn: "2026-05-31", amountPaid: "1000.00", tds: "0.00", bsrCode: "", challanSerial: "", depositedOn: "" }],
      annexureII: [],
    } as unknown as Parameters<typeof form24qCsv>[0]);
    expect(out.annexureI.content.split("\n")[1]).toContain("'=1+1");
    expect(out.annexureI.content.split("\n")[1]).not.toContain(",=1+1,");
  });

  it("does the same in the 26Q and 27EQ exports", () => {
    const payee = {
      pan: "ABCPK1234F", name: "=1+1", section: "194C", newRef: null, paymentCode: null, date: "2026-05-31",
      amountPaid: "1000.00", amount: "1000.00", taxableBase: "1000.00", rate: "1", tds: "10.00", tcs: "10.00",
      bsrCode: "", challanSerial: "", depositedOn: "", depositedAmount: "10.00", challanAllocations: [],
    };
    const q = form26qCsv({ fy: "2026-27", quarter: 1, deductees: [payee], challans: [] } as unknown as Parameters<typeof form26qCsv>[0]);
    expect(q.deductees.content).toContain("'=1+1");
    const e = form27eqCsv({ fy: "2026-27", quarter: 1, collectees: [payee], challans: [] } as unknown as Parameters<typeof form27eqCsv>[0]);
    expect(e.collectees.content).toContain("'=1+1");
  });
});

describe("QA-D-023: the scheduled-change route guard matches its handler", () => {
  it("needs one of the four edit rights, not settings.view", () => {
    const route = t.app.routeTable.find((r) => r.method === "POST" && r.url === "/config/changes");
    expect(route).toBeTruthy();
    expect([...route!.permissions].sort()).toEqual(["accounts.edit", "inventory.edit", "settings.edit", "users.edit"]);
    const cancel = t.app.routeTable.find((r) => r.method === "POST" && r.url === "/config/changes/:id/cancel");
    expect(cancel).toBeTruthy();
    expect([...cancel!.permissions].sort()).toEqual(["accounts.edit", "inventory.edit", "settings.edit", "users.edit"]);
  });
});

describe("DEV-014 (rest): the migration connection has no compiled-in credential", () => {
  it("requires DATABASE_OWNER_URL instead of falling back to a development owner", () => {
    const src = readFileSync(join(__dirname, "../../../packages/db/src/migrate.ts"), "utf8");
    expect(src).not.toContain("varchasv_owner_dev");
    expect(src).not.toContain("5433");
    expect(src).toContain("DATABASE_OWNER_URL is required");
  });
});
