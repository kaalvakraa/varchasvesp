import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { sql } from "drizzle-orm";
import { withTenant } from "@varchasv/db";
import { testApp } from "./helpers.js";

// Every tenant-owned table carries row-level security, but `users`, `sessions` and `password_resets` carried
// none, because signing in has to find the account before any tenant is known. The effect was that once a
// request *was* inside a tenant, a query against those three tables still saw the whole installation: every
// password hash, every live session token, every outstanding reset link. One forgotten WHERE clause, or one
// injection reaching the application role, read all of them.
//
// The policies added here keep the signed-out paths exactly as they were — with no tenant set, visibility is
// unchanged — and limit what a request inside a tenant can see to the people who belong to that tenant.

let t: Awaited<ReturnType<typeof testApp>>;
const one: { tenant: string; user: string; email: string } = { tenant: "", user: "", email: "" };
const two: { tenant: string; user: string; email: string } = { tenant: "", user: "", email: "" };

const inTenant = <T>(tenantId: string, q: (tx: Parameters<Parameters<typeof withTenant>[2]>[0]) => Promise<T>) =>
  withTenant(t.appDb.db, tenantId, q) as Promise<T>;

beforeAll(async () => {
  t = await testApp();
  for (const [tag, slot] of [["rlsauth-one", one], ["rlsauth-two", two]] as const) {
    const s = await t.signup(tag);
    expect(s.status, JSON.stringify(s.body)).toBe(201);
    slot.tenant = s.body.tenantId;
    slot.email = s.email;
    // A reset link so there is something of each tenant's in password_resets.
    expect((await t.call("", "POST", "/auth/password/forgot", { email: s.email })).status).toBe(200);
    const [row] = await t.ownerDb.db.execute<{ id: string }>(sql`select id from users where lower(email) = lower(${s.email})`);
    slot.user = row!.id;
  }
});
afterAll(() => t?.close());

describe("a request inside one tenant cannot read another tenant's accounts", () => {
  it("shows only the tenant's own members in users", async () => {
    const rows = await inTenant(one.tenant, (tx) => tx.execute<{ id: string }>(sql`select id from users where id in (${one.user}::uuid, ${two.user}::uuid)`));
    expect(rows.map((r) => r.id)).toEqual([one.user]);
  });

  it("shows only the tenant's own sessions", async () => {
    const rows = await inTenant(one.tenant, (tx) => tx.execute<{ user_id: string }>(sql`select user_id from sessions where user_id in (${one.user}::uuid, ${two.user}::uuid)`));
    expect(rows.map((r) => r.user_id)).toEqual([one.user]);
  });

  // A reset link belongs to no business, and every path that touches the table runs signed out, so inside a
  // tenant the table holds nothing at all — not even the tenant's own members' links.
  it("hides every outstanding reset link, its own members' included", async () => {
    const rows = await inTenant(one.tenant, (tx) => tx.execute<{ user_id: string }>(sql`select user_id from password_resets where user_id in (${one.user}::uuid, ${two.user}::uuid)`));
    expect(rows).toEqual([]);
    // The rows are still there: it is the tenant's view of them that is empty.
    const [all] = await t.ownerDb.db.execute<{ n: string }>(sql`select count(*)::text as n from password_resets where user_id in (${one.user}::uuid, ${two.user}::uuid)`);
    expect(all!.n).toBe("2");
  });

  it("cannot change another tenant's account", async () => {
    await inTenant(one.tenant, (tx) => tx.execute(sql`update users set name = 'Taken over' where id = ${two.user}::uuid`));
    const [row] = await t.ownerDb.db.execute<{ name: string }>(sql`select name from users where id = ${two.user}::uuid`);
    expect(row!.name).not.toBe("Taken over");
  });

  it("cannot revoke another tenant's sessions", async () => {
    await inTenant(one.tenant, (tx) => tx.execute(sql`delete from sessions where user_id = ${two.user}::uuid`));
    const [row] = await t.ownerDb.db.execute<{ n: string }>(sql`select count(*)::text as n from sessions where user_id = ${two.user}::uuid`);
    expect(row!.n).not.toBe("0");
  });
});

describe("the signed-out paths are unchanged", () => {
  it("still signs in, which reads users and sessions with no tenant set", async () => {
    const r = await t.call("", "POST", "/auth/login", { email: two.email, password: "correct horse battery" });
    expect(r.status, JSON.stringify(r.body)).toBe(200);
    expect(r.cookie).toMatch(/^vsid=/);
  });

  it("still reads the signed-in person's own account through the session", async () => {
    const r = await t.call("", "POST", "/auth/login", { email: one.email, password: "correct horse battery" });
    const me = await t.call(r.cookie, "GET", "/auth/me");
    expect(me.status, JSON.stringify(me.body)).toBe(200);
    expect(me.body.user.email.toLowerCase()).toBe(one.email.toLowerCase());
  });
});
