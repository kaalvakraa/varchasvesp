import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { withTenant } from "@varchasv/db";
import { decryptBackup } from "../src/lib/backupcrypt.js";
import type { S3Config } from "../src/lib/s3.js";
import { getBackupSettings, runBackup, saveBackupSettings } from "../src/services/backups.js";
import { verifyBackup } from "../src/services/export.js";
import { testApp } from "./helpers.js";

// CS-007: backups go to an object-locked bucket (SigV4 PutObject, COMPLIANCE lock), sealed with the backup passphrase
// first. Retention per class: daily 35 days, monthly 12 months, yearly 8 years. Once a bucket is configured the emailed
// copy (deprecated) is off. No network: the bucket is a stub fetch.
let t: Awaited<ReturnType<typeof testApp>>;
let c = "", tenantId = "", userId = "";
const PASS = "a long backup passphrase";
const s3: S3Config = { endpoint: "https://s3.example.test", bucket: "books", region: "ap-south-1", accessKeyId: "AKIDEXAMPLE", secretAccessKey: "not-a-real-secret", prefix: "varchasv/" };

type Sent = { url: string; headers: Record<string, string>; body: Uint8Array };
const bucket = (status = 200) => {
  const sent: Sent[] = [];
  const fetch = async (url: string, init: { headers: Record<string, string>; body: Uint8Array }) => { sent.push({ url, headers: init.headers, body: init.body }); return { ok: status < 300, status }; };
  return { sent, fetch };
};

beforeAll(async () => {
  t = await testApp();
  const s = await t.signup("backup-s3");
  c = s.cookie;
  const me = (await t.call(c, "GET", "/auth/me")).body;
  tenantId = me.tenantId; userId = me.user?.id ?? me.userId;
});
afterAll(() => t.close());

describe("backups to an object-locked bucket", () => {
  it("switches on without anyone to email once a bucket is configured, and says where copies go", async () => {
    const actor = { tenantId, userId };
    const input = { enabled: true, frequency: "daily" as const, hour: 2, weekday: 0, recipients: [], passphrase: PASS };
    await expect(withTenant(t.appDb.db, tenantId, (tx) => saveBackupSettings(tx, actor, input, new Date(), { s3: null }))).rejects.toThrow(/recipients_required/);
    await withTenant(t.appDb.db, tenantId, (tx) => saveBackupSettings(tx, actor, input, new Date(), { s3 }));
    expect(await withTenant(t.appDb.db, tenantId, (tx) => getBackupSettings(tx, new Date(), { s3 }))).toMatchObject({ enabled: true, delivery: "s3" });
    expect(await withTenant(t.appDb.db, tenantId, (tx) => getBackupSettings(tx, new Date(), { s3: null }))).toMatchObject({ delivery: "email" });
  });

  it("puts the sealed copy in the bucket under a COMPLIANCE lock, the first of the financial year kept eight years, and emails nothing", async () => {
    const { sent, fetch } = bucket();
    const mails = t.mailer.sent.length;
    const now = new Date("2026-04-02T00:00:00Z");
    const r = await runBackup(t.appDb.db, tenantId, "manual", t.mailer, now, { s3, fetch });
    expect(r).toMatchObject({ ok: true, error: null });
    expect(sent).toHaveLength(1);
    const put = sent[0]!;
    expect(put.url.startsWith(`https://s3.example.test/books/varchasv/${tenantId}/yearly/`)).toBe(true);
    expect(put.url.endsWith(".vbk")).toBe(true);
    expect(put.headers["x-amz-object-lock-mode"]).toBe("COMPLIANCE");
    expect(put.headers["x-amz-object-lock-retain-until-date"]).toBe("2034-04-02T00:00:00.000Z");
    expect(put.headers["content-md5"]).toMatch(/^[A-Za-z0-9+/]{22}==$/);
    expect(put.headers["x-amz-content-sha256"]).toMatch(/^[0-9a-f]{64}$/);
    expect(put.headers.authorization).toMatch(/^AWS4-HMAC-SHA256 Credential=AKIDEXAMPLE\/20260402\/ap-south-1\/s3\/aws4_request/);
    // Encrypted before it leaves: the bytes open only with the passphrase, and the copy is whole.
    const body = Buffer.from(put.body);
    expect(verifyBackup(decryptBackup(body, PASS)).ok).toBe(true);
    expect(() => decryptBackup(body, "the wrong passphrase")).toThrow();
    expect(t.mailer.sent.length).toBe(mails);
    const s = await withTenant(t.appDb.db, tenantId, (tx) => getBackupSettings(tx, now, { s3 }));
    expect(s.runs[0]).toMatchObject({ status: "ok", storage: "s3", retentionClass: "yearly", sentTo: [] });
    expect(s.runs[0]!.objectKey).toBe(decodeURIComponent(put.url.slice("https://s3.example.test/books/".length)));
    expect(new Date(s.runs[0]!.retainUntil!).toISOString()).toBe("2034-04-02T00:00:00.000Z");
  });

  it("keeps the rest of the month's copies 35 days, and the first of the next month twelve months", async () => {
    const { sent, fetch } = bucket();
    await runBackup(t.appDb.db, tenantId, "schedule", t.mailer, new Date("2026-04-03T00:00:00Z"), { s3, fetch });
    await runBackup(t.appDb.db, tenantId, "schedule", t.mailer, new Date("2026-05-01T00:00:00Z"), { s3, fetch });
    await runBackup(t.appDb.db, tenantId, "schedule", t.mailer, new Date("2026-05-02T00:00:00Z"), { s3, fetch });
    expect(sent.map((s) => s.url.split("/")[6])).toEqual(["daily", "monthly", "daily"]);
    expect(sent.map((s) => s.headers["x-amz-object-lock-retain-until-date"])).toEqual(["2026-05-08T00:00:00.000Z", "2027-05-01T00:00:00.000Z", "2026-06-06T00:00:00.000Z"]);
  });

  it("records a failed run when the bucket refuses the copy, and does not fall back to email", async () => {
    const { sent, fetch } = bucket(403);
    const mails = t.mailer.sent.filter((m) => m.attachments?.length).length;
    const r = await runBackup(t.appDb.db, tenantId, "manual", t.mailer, new Date("2026-05-03T00:00:00Z"), { s3, fetch });
    expect(r).toMatchObject({ ok: false, error: "s3_put_failed_403" });
    expect(sent).toHaveLength(1);
    expect(t.mailer.sent.filter((m) => m.attachments?.length).length).toBe(mails);
    const s = await withTenant(t.appDb.db, tenantId, (tx) => getBackupSettings(tx, new Date(), { s3 }));
    expect(s.runs[0]).toMatchObject({ status: "failed", error: "s3_put_failed_403", storage: "s3" });
  });
});
