import { readFileSync } from "node:fs";
import postgres from "postgres";
import { afterAll, beforeAll, expect, it } from "vitest";
import { OWNER_URL, testApp } from "./helpers.js";

// CS-001, owner decision of 8 Dec 2026: the bank-change hold is turned on for businesses that already existed with it
// off, not only for new ones. Each business whose hold is switched on gets an entry in its own activity log saying so
// (there is no in-app notice board; the activity log is where the business sees what changed and why).
//
// The migration has already run on this database, so its SQL is run again here, inside a transaction that is rolled
// back: it must flip a business that has the hold off, write that business one entry, and leave a business whose
// hold is already on untouched.
const MIGRATION = new URL("../../../packages/db/migrations/0225_bank_change_hold_existing.sql", import.meta.url);

let t: Awaited<ReturnType<typeof testApp>>;
let owner: ReturnType<typeof postgres>;
let off: { tenantId: string; companyId: string }, on: { tenantId: string; companyId: string };

beforeAll(async () => {
  t = await testApp();
  owner = postgres(OWNER_URL, { max: 1 });
  const ids = async (tag: string) => {
    const s = await t.signup(tag);
    return { tenantId: s.body.tenantId as string, companyId: s.body.companyId as string };
  };
  off = await ids("hold-was-off");
  on = await ids("hold-was-on");
});
afterAll(async () => {
  await owner.end();
  await t.close();
});

it("turns the hold on for an existing business that had it off, with one activity-log entry, and leaves the rest alone", async () => {
  const statements = readFileSync(MIGRATION, "utf8").split("--> statement-breakpoint").filter((s) => s.replace(/--[^\n]*/g, "").trim());
  await owner.begin(async (sql) => {
    await sql`update companies set bank_change_approval = false where id = ${off.companyId}`;
    for (const s of statements) await sql.unsafe(s);
    const [a] = await sql`select bank_change_approval from companies where id = ${off.companyId}`;
    const [b] = await sql`select bank_change_approval from companies where id = ${on.companyId}`;
    expect(a!.bank_change_approval).toBe(true);
    expect(b!.bank_change_approval).toBe(true);
    const notes = await sql`select tenant_id, user_id, action, entity, entity_id, before, after, hash from audit_log where entity = 'approval_settings' and entity_id = ${off.companyId}`;
    expect(notes).toHaveLength(1);
    expect(notes[0]).toMatchObject({ tenant_id: off.tenantId, user_id: null, action: "update", before: { bankChange: false }, after: { bankChange: true }, hash: null });
    expect(String((notes[0]!.after as { reason?: string }).reason)).toMatch(/bank/i);
    expect(await sql`select 1 from audit_log where entity = 'approval_settings' and entity_id = ${on.companyId}`).toHaveLength(0);
    // Run twice, changes nothing more: nothing is off any longer.
    for (const s of statements) await sql.unsafe(s);
    expect(await sql`select 1 from audit_log where entity = 'approval_settings' and entity_id = ${off.companyId}`).toHaveLength(1);
    throw new Error("rollback");
  }).catch((e) => { if ((e as Error).message !== "rollback") throw e; });
});
