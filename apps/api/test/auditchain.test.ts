import postgres from "postgres";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { OWNER_URL, testApp } from "./helpers.js";

let t: Awaited<ReturnType<typeof testApp>>;
let c: string;
let owner: ReturnType<typeof postgres>;

const verify = async (cookie = c) => (await t.call(cookie, "POST", "/audit-log/verify")).body as { ok: boolean; checked: number; unsealed: number; broken?: { reason: string } };
/** Sealing belongs to the scheduler, not to the verify call: the anchor route reads the newest hash and seals first. */
const seal = (cookie = c) => t.call(cookie, "GET", "/audit-log/anchor");

beforeAll(async () => {
  t = await testApp();
  c = (await t.signup("chain")).cookie;
  owner = postgres(OWNER_URL, { max: 1 });
});
afterAll(async () => {
  await owner.end();
  await t.close();
});

describe("tamper-evident audit trail", () => {
  it("seals new entries into a chain and verifies it", async () => {
    await seal();
    const first = await verify();
    expect(first.ok).toBe(true);
    // Verify itself never writes: the scheduler seals, and the check reports what is waiting for it.
    expect(first.unsealed).toBe(0);
    expect(first.checked).toBeGreaterThan(0);

    const groups: { id: string; key: string }[] = (await t.call(c, "GET", "/accounts/groups")).body;
    const debtors = groups.find((g) => g.key === "sundry_debtors")!.id;
    await t.call(c, "POST", "/accounts", { name: "Chain Probe Account", groupId: debtors, stateCode: "27" });
    // More than ten entries, so a sort on the number as text (1, 10, 11, 2...) would show up.
    for (let i = 0; i < 14; i++) await t.call(c, "POST", "/accounts", { name: `Chain Filler ${i}`, groupId: debtors, stateCode: "27" });
    const waiting = await verify();
    expect(waiting.ok).toBe(true);
    expect(waiting.unsealed).toBeGreaterThan(0);
    await seal();
    const second = await verify();
    expect(second).toMatchObject({ ok: true, unsealed: 0 });
    expect(second.checked).toBeGreaterThan(first.checked);
    expect((await verify()).checked).toBe(second.checked);
  });

  it("does not let the app change an entry once written", async () => {
    const app = postgres(process.env.DATABASE_URL ?? "postgres://varchasv_app:varchasv_app_dev@localhost:5433/varchasv", { max: 1 });
    await expect(app`update audit_log set action = 'forged' where entity = 'account'`).rejects.toThrow();
    await app.end();
  });

  // Q43: the audit trail is append-only and cannot be disabled or erased by any role through the app, and an edit
  // to a book-master records the before/after values (Companies (Accounts) Rules, proviso to 3(1)).
  it("does not let the app delete or truncate the audit log", async () => {
    const app = postgres(process.env.DATABASE_URL ?? "postgres://varchasv_app:varchasv_app_dev@localhost:5433/varchasv", { max: 1 });
    await expect(app`delete from audit_log where entity = 'account'`).rejects.toThrow();
    await expect(app`truncate audit_log`).rejects.toThrow();
    await app.end();
  });

  it("records before/after when a book-master is edited", async () => {
    const groups: { id: string; key: string }[] = (await t.call(c, "GET", "/accounts/groups")).body;
    const debtors = groups.find((g) => g.key === "sundry_debtors")!.id;
    const acc = (await t.call(c, "POST", "/accounts", { name: "Edit Probe", groupId: debtors, stateCode: "27" })).body;
    await t.call(c, "PATCH", `/accounts/${acc.id}`, { name: "Edit Probe Renamed" });
    const log = (await t.call(c, "GET", "/audit-log?limit=200")).body as { action: string; entity: string; entityId: string; before: Record<string, unknown> | null; after: Record<string, unknown> | null }[];
    const entry = log.find((r) => r.entity === "account" && r.entityId === acc.id && r.action === "update");
    expect(entry, "an update entry for the renamed account").toBeTruthy();
    expect(entry!.before).toMatchObject({ name: "Edit Probe" });
    expect(entry!.after).toMatchObject({ name: "Edit Probe Renamed" });
  });

  const asOwner = async (fn: (sql: postgres.TransactionSql) => Promise<unknown>) => {
    // Only the database owner can do this, and only by switching the guard off: exactly what the chain is for.
    await owner.begin(async (sql) => {
      await sql`alter table audit_log disable trigger audit_log_no_change`;
      await fn(sql);
      await sql`alter table audit_log enable trigger audit_log_no_change`;
    });
  };

  it("catches an edited entry", async () => {
    await asOwner(async (sql) => { await sql`update audit_log set after = '{"name":"Someone Else"}'::jsonb where entity = 'account' and after::text like '%Chain Probe Account%'`; });
    const edited = await verify();
    expect(edited.ok).toBe(false);
    expect(edited.broken?.reason).toBe("content");
  });

  it("catches a removed entry", async () => {
    const two = await t.signup("chain-two");
    const groups: { id: string; key: string }[] = (await t.call(two.cookie, "GET", "/accounts/groups")).body;
    for (const name of ["Entry One", "Entry Two", "Entry Three"]) await t.call(two.cookie, "POST", "/accounts", { name, groupId: groups.find((g) => g.key === "sundry_debtors")!.id, stateCode: "27" });
    await seal(two.cookie);
    const sealed = await verify(two.cookie);
    expect(sealed.ok).toBe(true);
    expect(sealed.checked).toBeGreaterThan(3);
    const [m] = await owner`select m.tenant_id from memberships m join users u on u.id = m.user_id where u.email = ${two.email}`;
    await asOwner(async (sql) => { await sql`delete from audit_log where tenant_id = ${m!.tenant_id} and chain_seq = 2`; });
    const result = await verify(two.cookie);
    expect(result.ok).toBe(false);
    expect(result.broken?.reason).toBe("gap");
  });
});
