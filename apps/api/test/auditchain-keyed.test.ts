import { mkdtempSync, readdirSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import postgres from "postgres";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { createDb } from "@varchasv/db";
import { entryHash, runDailyAuditAnchor } from "../src/services/auditchain.js";
import { APP_URL, OWNER_URL, testApp } from "./helpers.js";

// CS-017, owner decision of 8 Dec 2026:
//  - the chain hash is computed by the database's own sealing function from what each entry says, so the app role can
//    no longer insert an entry that already carries chain fields, nor seal one with a hash it made up;
//  - each sealed entry also carries an HMAC made with a server secret (AUDIT_HMAC_KEY), so someone who can rewrite the
//    table and recompute every hash still cannot make the entries verify;
//  - a daily anchor (the latest position, hash and MAC of every business) is written outside the database.
let t: Awaited<ReturnType<typeof testApp>>;
let c = "", tenantId = "";
let owner: ReturnType<typeof postgres>;

type Check = { ok: boolean; checked: number; unsealed: number; broken?: { reason: string; seq: number } };
const verify = async (cookie = c) => (await t.call(cookie, "POST", "/audit-log/verify")).body as Check;
const seal = (cookie = c) => t.call(cookie, "GET", "/audit-log/anchor");
const touch = (cookie = c, name = `Keyed ${Math.random().toString(36).slice(2, 8)}`) => t.call(cookie, "POST", "/warehouses", { name });
const asOwner = (fn: (sql: postgres.TransactionSql) => Promise<unknown>) => owner.begin(async (sql) => {
  await sql`alter table audit_log disable trigger audit_log_no_change`;
  await fn(sql);
  await sql`alter table audit_log enable trigger audit_log_no_change`;
});

beforeAll(async () => {
  t = await testApp();
  const s = await t.signup("keyed-chain");
  c = s.cookie; tenantId = s.body.tenantId;
  owner = postgres(OWNER_URL, { max: 1 });
});
afterAll(async () => {
  await owner.end();
  await t.close();
});

describe("sealing belongs to the database, keying to the server", () => {
  it("refuses an entry the app role writes with chain fields already filled in", async () => {
    const app = postgres(APP_URL, { max: 1 });
    try {
      await expect(app.begin(async (sql) => {
        await sql`select set_config('app.tenant_id', ${tenantId}, true)`;
        await sql`insert into audit_log (tenant_id, action, entity, chain_seq, prev_hash, hash) values (${tenantId}, 'probe', 'probe', 999999, ${"0".repeat(64)}, ${"1".repeat(64)})`;
      })).rejects.toThrow(/unsealed/);
      await expect(app.begin(async (sql) => {
        await sql`select set_config('app.tenant_id', ${tenantId}, true)`;
        await sql`insert into audit_log (tenant_id, action, entity, seal_mac) values (${tenantId}, 'probe', 'probe', ${"2".repeat(64)})`;
      })).rejects.toThrow(/unsealed/);
      // The old entry point took hashes from the caller; it is gone.
      await expect(app.begin(async (sql) => {
        await sql`select set_config('app.tenant_id', ${tenantId}, true)`;
        await sql`select seal_audit_entries(array[1]::bigint[], array[1]::bigint[], array['x']::text[], array['y']::text[])`;
      })).rejects.toThrow();
    } finally { await app.end(); }
  });

  it("seals with the database's hash and keys every sealed entry", async () => {
    await touch();
    await seal();
    const check = await verify();
    expect(check).toMatchObject({ ok: true, unsealed: 0 });
    const rows = await owner`select chain_v, seal_mac from audit_log where tenant_id = ${tenantId} order by chain_seq`;
    expect(rows.length).toBeGreaterThan(1);
    for (const r of rows) {
      expect(r.chain_v).toBe(2);
      expect(r.seal_mac).toMatch(/^[0-9a-f]{64}$/);
    }
  });

  it("catches an appended entry whose hash and link are right but which the server never keyed", async () => {
    await touch();
    await seal();
    await owner.begin(async (sql) => {
      // As the table owner (who can bypass the insert guard): a forged entry, chained correctly with the database's own hash.
      const [last] = await sql`select chain_seq, hash from audit_log where tenant_id = ${tenantId} order by chain_seq desc limit 1`;
      const [row] = await sql`insert into audit_log (tenant_id, action, entity, entity_id, after) values (${tenantId}, 'create', 'voucher', 'forged', '{"amount":"1000000"}'::jsonb) returning id`;
      await sql`alter table audit_log disable trigger audit_log_no_change`;
      await sql`update audit_log a set chain_seq = ${Number(last!.chain_seq) + 1}, prev_hash = ${last!.hash}, chain_v = 2, hash = audit_entry_hash_v2(${last!.hash}, a), seal_mac = ${"ab".repeat(32)} where a.id = ${row!.id}`;
      await sql`alter table audit_log enable trigger audit_log_no_change`;
    });
    const check = await verify();
    expect(check.ok).toBe(false);
    expect(check.broken?.reason).toBe("mac");
  });

  it("catches an edited entry even when every hash after it is recomputed", async () => {
    const s = await t.signup("keyed-chain-edit");
    const tid = s.body.tenantId as string;
    for (let i = 0; i < 3; i++) await touch(s.cookie);
    await seal(s.cookie);
    expect(await verify(s.cookie)).toMatchObject({ ok: true });
    await asOwner(async (sql) => {
      await sql`update audit_log set after = '{"name":"Rewritten"}'::jsonb where tenant_id = ${tid} and chain_seq = 2`;
      // Recompute the whole chain from the edited entry on, with the database's own function: only the MAC is left to catch it.
      const rows = await sql`select id, chain_seq from audit_log where tenant_id = ${tid} and chain_seq >= 2 order by chain_seq`;
      for (const r of rows) {
        const [prev] = await sql`select hash from audit_log where tenant_id = ${tid} and chain_seq = ${Number(r.chain_seq) - 1}`;
        await sql`update audit_log a set prev_hash = ${prev!.hash}, hash = audit_entry_hash_v2(${prev!.hash}, a) where a.id = ${r.id}`;
      }
    });
    const check = await verify(s.cookie);
    expect(check.ok).toBe(false);
    expect(check.broken).toMatchObject({ reason: "mac", seq: 2 });
  });

  it("catches a key removed from an entry in the middle", async () => {
    const s = await t.signup("keyed-chain-strip");
    const tid = s.body.tenantId as string;
    for (let i = 0; i < 3; i++) await touch(s.cookie);
    await seal(s.cookie);
    await asOwner(async (sql) => { await sql`update audit_log set seal_mac = null where tenant_id = ${tid} and chain_seq = 2`; });
    expect((await verify(s.cookie)).broken?.reason).toBe("mac");
    // And the next sealing pass does not quietly key it again: only the tail after the last keyed entry is keyed.
    await seal(s.cookie);
    expect((await verify(s.cookie)).broken?.reason).toBe("mac");
  });

  it("keeps verifying entries sealed the old way (by the app, before the database sealed), and keys them", async () => {
    const s = await t.signup("keyed-chain-legacy");
    const tid = s.body.tenantId as string;
    await touch(s.cookie);
    // Seal this business the way it was done before: hashes computed by the app, no version, no key.
    await asOwner(async (sql) => {
      const rows = await sql`select id::text, tenant_id::text, user_id::text, action, entity, entity_id, before, after, ip::text,
        to_char(at at time zone 'utc', 'YYYY-MM-DD"T"HH24:MI:SS.US') as at from audit_log where tenant_id = ${tid} and hash is null order by id`;
      let prev = "0".repeat(64);
      let seq = 0;
      for (const r of rows) {
        const hash = entryHash(prev, r as never);
        await sql`update audit_log set chain_seq = ${++seq}, prev_hash = ${prev}, hash = ${hash} where id = ${r.id}`;
        prev = hash;
      }
    });
    expect(await owner`select 1 from audit_log where tenant_id = ${tid} and seal_mac is not null`).toHaveLength(0);
    await touch(s.cookie);
    await seal(s.cookie);
    expect(await verify(s.cookie)).toMatchObject({ ok: true, unsealed: 0 });
    const kinds = await owner`select chain_v, count(*)::int as n, count(seal_mac)::int as keyed from audit_log where tenant_id = ${tid} group by chain_v order by chain_v`;
    expect(kinds).toEqual([{ chain_v: 2, n: expect.any(Number), keyed: expect.any(Number) }, { chain_v: null, n: expect.any(Number), keyed: expect.any(Number) }]);
    for (const k of kinds) expect(k.keyed).toBe(k.n);
  });
});

describe("daily anchor outside the database", () => {
  it("writes every business's latest position, hash and MAC to the configured folder, once a day", async () => {
    const dir = mkdtempSync(join(tmpdir(), "anchor-"));
    const job = createDb(APP_URL, { max: 1 });
    try {
      await touch();
      await seal();
      const now = new Date("2026-12-08T21:00:00Z");
      const written = await runDailyAuditAnchor(job.db, { dir, now, fetch: (() => { throw new Error("no network"); }) as never, s3: null });
      expect(written).toBeGreaterThan(0);
      const files = readdirSync(dir);
      expect(files).toEqual(["audit-anchor-2026-12-09.json"]);
      const anchor = JSON.parse(readFileSync(join(dir, files[0]!), "utf8")) as { at: string; tenants: { tenantId: string; seq: number; hash: string; mac: string }[] };
      const mine = anchor.tenants.find((x) => x.tenantId === tenantId)!;
      expect(mine.hash).toMatch(/^[0-9a-f]{64}$/);
      expect(mine.mac).toMatch(/^[0-9a-f]{64}$/);
      // The kept anchor is one the chain still holds.
      const check = (await t.call(c, "POST", "/audit-log/verify", { anchor: { seq: mine.seq, hash: mine.hash } })).body as Check;
      expect(check.broken?.reason).not.toBe("anchor");
      // The same day again writes nothing new and never overwrites.
      expect(await runDailyAuditAnchor(job.db, { dir, now, s3: null })).toBe(0);
      expect(readdirSync(dir)).toHaveLength(1);
    } finally { await job.close(); }
  }, 120_000);

  it("also puts the anchor in the object-locked bucket when one is configured", async () => {
    const dir = mkdtempSync(join(tmpdir(), "anchor-"));
    const job = createDb(APP_URL, { max: 1 });
    const sent: { url: string; headers: Record<string, string> }[] = [];
    const fetch = (async (url: string, init: { headers: Record<string, string> }) => { sent.push({ url, headers: init.headers }); return new Response("", { status: 200 }); }) as never;
    try {
      const now = new Date("2026-12-10T21:00:00Z");
      await runDailyAuditAnchor(job.db, { dir, now, fetch, s3: { endpoint: "https://s3.example.test", bucket: "books", region: "ap-south-1", accessKeyId: "AKIDEXAMPLE", secretAccessKey: "secret", prefix: "varchasv/" } });
      expect(sent).toHaveLength(1);
      expect(sent[0]!.url).toBe("https://s3.example.test/books/varchasv/audit-anchors/2026-12-11.json");
      expect(sent[0]!.headers["x-amz-object-lock-mode"]).toBe("COMPLIANCE");
      // Kept as long as the books: eight years.
      expect(sent[0]!.headers["x-amz-object-lock-retain-until-date"]).toBe("2034-12-10T21:00:00.000Z");
    } finally { await job.close(); }
  }, 120_000);
});
