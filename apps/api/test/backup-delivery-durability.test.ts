import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { sql } from "drizzle-orm";
import { withTenant } from "@varchasv/db";
import type { Mail, Mailer } from "../src/lib/mailer.js";
import { runBackup } from "../src/services/backups.js";
import { testApp } from "./helpers.js";

// C03: a backup email accepted by the provider must not be re-sent if the surrounding transaction rolls back, and an unknown outcome must not be blindly resent.
let t: Awaited<ReturnType<typeof testApp>>;
let c: string;
let tenantId: string;
const PASS = "a long backup passphrase";

/** A fake mailer that counts sends and can be told to fail the next send permanently or uncertainly. */
class CountingMailer implements Mailer {
  sent: Mail[] = [];
  failNext: "permanent" | "uncertain" | null = null;
  /** Only the backup emails carry the attachment; failure-notice emails are separate and are not counted here. */
  get backups() { return this.sent.filter((m) => m.attachments?.length).length; }
  async send(mail: Mail) {
    // Only the attachment-bearing backup delivery can be made to fail; a failure notice always goes through.
    if (this.failNext && mail.attachments?.length) {
      const mode = this.failNext; this.failNext = null;
      throw mode === "permanent" ? Object.assign(new Error("mailbox_unavailable"), { permanent: true }) : new Error("smtp_timeout");
    }
    this.sent.push(mail);
  }
}

const get = async () => (await t.call(c, "GET", "/backups")).body as { nextRunAt: string; runs: { status: string; error: string | null }[] };
const setSlot = (iso: string) => withTenant(t.appDb.db, tenantId, (tx) => tx.execute(sql`update backup_settings set next_run_at = ${iso}::timestamptz where tenant_id = ${tenantId}::uuid`));
const dropRuns = () => withTenant(t.appDb.db, tenantId, (tx) => tx.execute(sql`delete from backup_runs where tenant_id = ${tenantId}::uuid`));

beforeAll(async () => {
  t = await testApp();
  const s = await t.signup("backupdurable");
  c = s.cookie as string;
  tenantId = (await t.call(c, "GET", "/auth/me")).body.tenantId;
  const groups = (await t.call(c, "GET", "/accounts/groups")).body as { id: string; key: string }[];
  const cash = ((await t.call(c, "GET", "/accounts")).body as { id: string; key: string | null }[]).find((a) => a.key === "cash")!.id;
  const shop = (await t.call(c, "POST", "/accounts", { name: "Durable Shop", groupId: groups.find((g) => g.key === "sundry_debtors")!.id, stateCode: "27" })).body.id;
  await t.call(c, "POST", "/vouchers", { type: "receipt", date: "2026-11-03", lines: [{ accountId: cash, debit: "500" }, { accountId: shop, credit: "500" }] });
  expect((await t.call(c, "PUT", "/backups", { enabled: true, frequency: "daily", hour: 2, weekday: 0, recipients: ["owner@example.in", "accountant@example.in"], passphrase: PASS })).status).toBe(200);
});
afterAll(() => t.close());

describe("backup delivery survives rollback (C03)", () => {
  it("does not re-send to a recipient whose first delivery was accepted, after the run rolled back", async () => {
    const mailer = new CountingMailer();
    const slot = (await get()).nextRunAt;
    const r1 = await runBackup(t.appDb.db, tenantId, "schedule", mailer, new Date(slot));
    expect(r1.ok, JSON.stringify(r1)).toBe(true);
    expect(mailer.backups).toBe(2); // both recipients, once each
    // Simulate the fault the probe injects: the transaction rolled back, so the run row is gone and the slot was never advanced; the sent emails are already out.
    await dropRuns();
    await setSlot(slot);
    const r2 = await runBackup(t.appDb.db, tenantId, "schedule", mailer, new Date(slot));
    expect(r2.ok, JSON.stringify(r2)).toBe(true);
    expect(mailer.backups, "the accepted deliveries are replayed, not re-sent").toBe(2);
    expect((await get()).runs[0]).toMatchObject({ status: "ok" }); // a run is recorded on the retry
  });

  it("blocks a blind re-send while an outcome is unknown, and records the run as failed", async () => {
    const mailer = new CountingMailer();
    const slot = new Date(Date.parse((await get()).nextRunAt) + 86_400_000).toISOString();
    await setSlot(slot);
    mailer.failNext = "uncertain";
    const r1 = await runBackup(t.appDb.db, tenantId, "schedule", mailer, new Date(slot));
    expect(r1.ok).toBe(false);
    await dropRuns(); await setSlot(slot);
    const r2 = await runBackup(t.appDb.db, tenantId, "schedule", mailer, new Date(slot));
    expect([r2.ok, r2.error]).toEqual([false, "provider_outcome_uncertain"]); // not resent blindly
    expect(mailer.backups).toBe(0);
  });

  it("allows a retry after a permanent rejection, delivering once it can", async () => {
    const mailer = new CountingMailer();
    const slot = new Date(Date.parse((await get()).nextRunAt) + 2 * 86_400_000).toISOString();
    await setSlot(slot);
    mailer.failNext = "permanent"; // first recipient rejected
    const r1 = await runBackup(t.appDb.db, tenantId, "schedule", mailer, new Date(slot));
    expect(r1.ok).toBe(false);
    await dropRuns(); await setSlot(slot);
    const r2 = await runBackup(t.appDb.db, tenantId, "schedule", mailer, new Date(slot));
    expect(r2.ok, JSON.stringify(r2)).toBe(true); // the rejected recipient is retried and both deliver
    expect(mailer.backups).toBe(2);
  });
});
