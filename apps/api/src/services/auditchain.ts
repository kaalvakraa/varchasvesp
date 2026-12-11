import { createHash, createHmac } from "node:crypto";
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { sql } from "drizzle-orm";
import { withTenant, type Db, type Tx } from "@varchasv/db";
import { env } from "../env.js";
import { putObject, retainUntil, s3ConfigFromEnv, type S3Config } from "../lib/s3.js";

const GENESIS = "0".repeat(64);
const BATCH = 2000;

type Row = {
  id: string; tenant_id: string; user_id: string | null; action: string; entity: string; entity_id: string | null;
  before: unknown; after: unknown; ip: string | null; at: string; chain_seq: string | null; prev_hash: string | null; hash: string | null;
};
type ChainRow = Row & { chain_v: number | null; seal_mac: string | null; hash_v2: string | null };

/**
 * Version 1 of an entry's hash: everything it says, in a fixed order, hashed by the app. Entries sealed before migration
 * 0226 carry it (chain_v NULL) and are still verified with it. It is also the content digest the HMAC below covers.
 */
export const entryHash = (prev: string, r: Row) =>
  createHash("sha256").update(JSON.stringify([prev, r.id, r.tenant_id, r.user_id, r.action, r.entity, r.entity_id, r.before, r.after, r.ip, r.at])).digest("hex");

/** Columns are cast to text for hashing, so every ORDER BY below names its table: a bare name would sort the text. */
const COLUMNS = sql`id::text, tenant_id::text, user_id::text, action, entity, entity_id, before, after, ip::text,
  to_char(at at time zone 'utc', 'YYYY-MM-DD"T"HH24:MI:SS.US') as at, chain_seq::text, prev_hash, hash`;

/**
 * CS-017: the audit trail's key. Only the API server has it (AUDIT_HMAC_KEY; env.ts refuses to start without it in
 * production or against a database on another machine). Without one, on a developer's own machine, a key derived from
 * a constant in this repository is used: it proves nothing to anyone who has the repository.
 */
function auditKey() {
  return env.AUDIT_HMAC_KEY ? Buffer.from(env.AUDIT_HMAC_KEY, "base64") : createHash("sha256").update("varchasv-audit-development-only-not-secret").digest();
}

/**
 * The HMAC over one sealed entry: its business, place, chain hash, a digest of its content as the app reads it, and the
 * MAC of the entry before it. Recomputing hashes after rewriting the table does not help without the key, and the content
 * digest means the MAC does not depend on any function the database owner could replace.
 */
const entryMac = (key: Buffer, tenantId: string, r: Row, prevMac: string) =>
  createHmac("sha256", key).update(JSON.stringify(["audit-mac-v1", tenantId, Number(r.chain_seq), r.hash, entryHash(r.prev_hash ?? GENESIS, r), prevMac])).digest("hex");

/**
 * Seal every entry not yet chained (the database does that: seal_audit_chain computes each hash from the entry itself,
 * under a lock per business), then key what this call sealed, in the same transaction. The first time a business is
 * sealed after migration 0226, the entries sealed the old way are keyed too. Nothing else is ever keyed: a sealed entry
 * without its MAC that this call did not seal (an entry slipped in, or a key stripped) stays a break for verifyAudit.
 */
export async function sealAudit(tx: Tx, tenantId: string) {
  const sealed: number[] = [];
  for (;;) {
    const rows = await tx.execute<{ seq: string }>(sql`select seq::text from seal_audit_chain(${BATCH})`);
    for (const r of rows) sealed.push(Number(r.seq));
    if (rows.length < BATCH) break;
  }
  const [state] = await tx.execute<{ keyed: string | null; mac: string | null; legacy: string | null }>(sql`
    select (select max(audit_log.chain_seq)::text from audit_log where seal_mac is not null) as keyed,
           (select seal_mac from audit_log where seal_mac is not null order by audit_log.chain_seq desc limit 1) as mac,
           (select max(audit_log.chain_seq)::text from audit_log where hash is not null and chain_v is null) as legacy`);
  const firstKeying = state?.keyed === null || state?.keyed === undefined;
  const toKey = new Set(sealed);
  if (firstKeying && state?.legacy) for (let s = 1; s <= Number(state.legacy); s++) toKey.add(s);
  if (!toKey.size) return sealed.length;
  const key = auditKey();
  let prevMac = state?.mac ?? GENESIS;
  const from = Math.min(...toKey) - 1, to = Math.max(...toKey);
  for (let lo = from; lo < to; ) {
    const rows = [...(await tx.execute<Row>(sql`select ${COLUMNS} from audit_log where audit_log.chain_seq > ${lo} and audit_log.chain_seq <= ${to} order by audit_log.chain_seq limit ${BATCH}`))];
    if (!rows.length) break;
    const seqs: number[] = [], macs: string[] = [];
    for (const r of rows) {
      if (!toKey.has(Number(r.chain_seq))) continue;
      const mac = entryMac(key, tenantId, r, prevMac);
      seqs.push(Number(r.chain_seq)); macs.push(mac);
      prevMac = mac;
    }
    if (seqs.length) await tx.execute(sql`select set_audit_macs(${`{${seqs.join(",")}}`}::bigint[], ${`{${macs.join(",")}}`}::text[])`);
    lo = Number(rows[rows.length - 1]!.chain_seq);
  }
  return sealed.length;
}

export interface AuditCheck {
  ok: boolean;
  /** Entries in the chain that were walked and recomputed. */
  checked: number;
  /** Entries written since the last sealing: the chain cannot vouch for them until the scheduler seals them. */
  unsealed: number;
  /** Entries sealed before keying existed, waiting for their business's first keying (the next scheduler pass). */
  unkeyed?: number;
  broken?: { seq: number; id: string; reason: "gap" | "link" | "content" | "mac" | "anchor" };
}

/**
 * Walk the whole chain and recompute every hash and every MAC. It never writes: anyone who may see the log may run it,
 * and sealing is the scheduler's job (`sealAllTenants`).
 */
export async function verifyAudit(tx: Tx, tenantId: string, anchor?: { seq: number; hash: string }): Promise<AuditCheck> {
  const [pending] = await tx.execute<{ n: number; keyed: boolean }>(sql`
    select (select count(*)::int from audit_log where hash is null) as n, exists (select 1 from audit_log where seal_mac is not null) as keyed`);
  const unsealed = Number(pending?.n ?? 0);
  const anyKeyed = !!pending?.keyed;
  const key = auditKey();
  let expectedSeq = 1;
  let prev = GENESIS;
  let prevMac = GENESIS;
  let checked = 0;
  let unkeyed = 0;
  for (let from = 0; ; ) {
    const rows = [...(await tx.execute<ChainRow>(sql`select ${COLUMNS}, chain_v, seal_mac, case when chain_v = 2 then audit_entry_hash_v2(prev_hash, audit_log) end as hash_v2
      from audit_log where audit_log.chain_seq > ${from} order by audit_log.chain_seq limit ${BATCH}`))];
    if (!rows.length) break;
    for (const r of rows) {
      const seq = Number(r.chain_seq);
      const broken = (reason: "gap" | "link" | "content" | "mac") => ({ ok: false, checked, unsealed, broken: { seq, id: r.id, reason } }) as AuditCheck;
      if (seq !== expectedSeq) return broken("gap");
      if (r.prev_hash !== prev) return broken("link");
      if (r.hash !== (Number(r.chain_v) === 2 ? r.hash_v2 : entryHash(prev, r))) return broken("content");
      if (r.seal_mac === null) {
        // Only entries sealed the old way, in a business never keyed yet, may lack a MAC; anything else is a break.
        if (anyKeyed || r.chain_v !== null) return broken("mac");
        unkeyed += 1;
      } else {
        if (r.seal_mac !== entryMac(key, tenantId, r, prevMac)) return broken("mac");
        prevMac = r.seal_mac;
      }
      prev = r.hash!;
      expectedSeq += 1;
      checked += 1;
    }
    from = Number(rows[rows.length - 1]!.chain_seq);
  }
  // A saved copy of an earlier latest hash: the chain must still hold it at that position. A deleted tail would not break
  // the chain itself, but it removes the entry the copy points at.
  if (anchor && (anchor.seq > checked || (await entryHashAt(tx, anchor.seq)) !== anchor.hash)) return { ok: false, checked, unsealed, broken: { seq: anchor.seq, id: "", reason: "anchor" } };
  return { ok: true, checked, unsealed, ...(unkeyed ? { unkeyed } : {}) };
}

async function entryHashAt(tx: Tx, seq: number) {
  const [r] = await tx.execute<{ hash: string }>(sql`select hash from audit_log where audit_log.chain_seq = ${seq}`);
  return r?.hash ?? null;
}

/** The newest entry's position, hash and MAC: a value to keep somewhere the business owns, outside the database. */
export async function auditAnchor(tx: Tx, tenantId: string) {
  await sealAudit(tx, tenantId);
  const [r] = await tx.execute<{ seq: string; hash: string; mac: string | null; at: string }>(sql`select chain_seq::text as seq, hash, seal_mac as mac, at::text as at from audit_log where audit_log.chain_seq is not null order by audit_log.chain_seq desc limit 1`);
  return r ? { seq: Number(r.seq), hash: r.hash, mac: r.mac, at: r.at } : null;
}

/**
 * Seal businesses that have new entries (the scheduler calls this once a minute). A pass stops after its time budget,
 * so a backlog is worked through over several passes and never holds the database busy for long.
 */
export async function sealAllTenants(db: Db, budgetMs = 3000) {
  const started = Date.now();
  const tenants = await db.execute<{ tenant_id: string }>(sql`select tenant_id from tenants_with_unsealed_audit()`);
  let sealed = 0;
  for (const { tenant_id: tenantId } of tenants) {
    if (Date.now() - started > budgetMs) break;
    sealed += await withTenant(db, tenantId, (tx) => sealAudit(tx, tenantId));
  }
  return sealed;
}

type Fetch = NonNullable<Parameters<typeof putObject>[3]["fetch"]>;

/**
 * CS-017: the daily anchor, outside the database. Every business's newest position, hash and MAC, as one JSON document per
 * day (dated in Indian time), written to AUDIT_ANCHOR_DIR (never overwritten: a day already written is skipped) and, when
 * the backup bucket is configured (CS-007), to <prefix>audit-anchors/<date>.json there under an eight-year COMPLIANCE lock.
 * A later verifyAudit against any kept anchor shows whether the trail was cut back or rewritten since. Returns the number
 * of businesses anchored (0 when today's anchor was already written, or no place is configured).
 */
export async function runDailyAuditAnchor(db: Db, opts: { now?: Date; dir?: string | null; s3?: S3Config | null; fetch?: Fetch } = {}) {
  const now = opts.now ?? new Date();
  const dir = opts.dir !== undefined ? opts.dir : (process.env.AUDIT_ANCHOR_DIR?.trim() || null);
  const s3 = opts.s3 !== undefined ? opts.s3 : s3ConfigFromEnv();
  if (!dir && !s3) return 0;
  const day = new Date(now.getTime() + 330 * 60_000).toISOString().slice(0, 10);
  const file = dir ? join(dir, `audit-anchor-${day}.json`) : null;
  // Once a day: this process remembers the day it anchored, and a file already written for the day (by any process) counts.
  const mark = `${day}|${dir ?? ""}|${s3 ? `${s3.endpoint}/${s3.bucket}` : ""}`;
  if (anchoredOn.has(mark) || (file && existsSync(file))) return 0;

  // Seal and key what is waiting first (the minute job normally has), then read every business's newest sealed entry
  // in one statement (audit_chain_heads, 0228): entries not yet sealed are covered by the next day's anchor.
  await sealAllTenants(db, 30_000);
  const heads = await db.execute<{ tenant_id: string; seq: string; hash: string; mac: string | null; at: Date | string }>(sql`select tenant_id, seq::text as seq, hash, mac, at from audit_chain_heads()`);
  const anchors = heads.map((h) => ({ tenantId: h.tenant_id, seq: Number(h.seq), hash: h.hash, mac: h.mac, at: new Date(h.at).toISOString() }));
  const body = Buffer.from(`${JSON.stringify({ kind: "varchasv-audit-anchor", day, at: now.toISOString(), tenants: anchors }, null, 1)}\n`);
  // The bucket first: if it fails, nothing is marked done and the next pass tries again.
  if (s3) await putObject(s3, `audit-anchors/${day}.json`, body, { retainUntil: retainUntil("yearly", now), contentType: "application/json", now, ...(opts.fetch ? { fetch: opts.fetch } : {}) });
  if (file) {
    mkdirSync(dir!, { recursive: true });
    try { writeFileSync(file, body, { flag: "wx" }); }
    catch (e) { if ((e as { code?: string }).code !== "EEXIST") throw e; }
  }
  anchoredOn.add(mark);
  return anchors.length;
}
const anchoredOn = new Set<string>();
