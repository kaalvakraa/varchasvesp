import { createHash } from "node:crypto";
import { and, asc, desc, eq, sql } from "drizzle-orm";
import { tables, type Tx } from "@varchasv/db";
import { dec, money, runChecks } from "@varchasv/domain";
import { audit } from "../lib/audit.js";
import { badRequest, conflict, forbidden, notFound } from "../lib/errors.js";
import { balanceSheet, monthCloseLockKey, profitAndLoss, resolveCompany, trialBalance } from "./accounting.js";
import { CLOSE_CHECKS, checkContext } from "./checks.js";
import { cockpitBlockers } from "./closecockpit.js";
import { closeSourceEvidence } from "./close-evidence.js";
import { isCalendarDate } from "../lib/validation.js";

interface Actor { tenantId: string; userId: string; ip?: string | undefined }

const PERIOD = /^\d{4}-\d{2}$/;
const bounds = (period: string) => {
  if (!PERIOD.test(period)) throw badRequest("invalid_period");
  const [y, m] = [Number(period.slice(0, 4)), Number(period.slice(5, 7))];
  return { start: `${period}-01`, end: new Date(Date.UTC(y, m, 0)).toISOString().slice(0, 10) };
};

export interface CloseItem {
  key: string;
  /** error: blocks closing until fixed or signed off with a note; warn: signed off when understood. */
  severity: "error" | "warn";
  group: "documents" | "reconcile" | "cutoff" | "books";
  count: number;
  amount: string | null;
  items: { ref: string; detail: string }[];
  signed: { by: string | null; at: string; note: string | null } | null;
  /** A sign-off that was given for different findings than the ones there now: it no longer counts, and the finding needs a new review. */
  staleSignoff: { by: string | null; at: string; note: string | null } | null;
  /** True when nothing is outstanding, or a person has signed it off. */
  clear: boolean;
}

const LIST = 8;
/** What a sign-off is bound to: the check, how many findings, their total and each one. Enough items are read that a change beyond the first few is seen too. */
const FINGERPRINT_ITEMS = Number.MAX_SAFE_INTEGER;
const fingerprintOf = (r: { key: string; count: number; amount: string | null; difference: string | null; items: { ref: string; detail: string; amount?: string }[] }, sources: string) =>
  createHash("sha256").update(JSON.stringify(["close-evidence-v2", r.key, r.count, r.amount, r.difference, r.items.map(i => [i.ref, i.detail, i.amount ?? null]).sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b))), r.key === "suspense" ? (JSON.parse(sources) as [string,string][]).filter(([source]) => source.startsWith("suspense_")) : sources])).digest("hex");

/**
 * The month-end checklist: what is still half-done, what has not reached the ledger, and what is in transit across the cut-off date.
 * Each line is worked out from the books and can be signed off with a note when the owner has looked and accepts it.
 */
export async function closeChecklist(tx: Tx, period: string) {
  const { start, end } = bounds(period);
  const ctx = await checkContext(tx, end, { from: start, to: end });
  const cid = ctx.companyId;
  const signed = new Map((await tx.select({ s: tables.closeSignoffs, name: tables.users.name }).from(tables.closeSignoffs)
    .leftJoin(tables.users, eq(tables.users.id, tables.closeSignoffs.signedBy)).where(and(eq(tables.closeSignoffs.companyId, cid), eq(tables.closeSignoffs.period, period))))
    .map((r) => [r.s.key, { by: r.name, at: r.s.signedAt.toISOString(), note: r.s.note, fingerprint: r.s.fingerprint }]));
  const results = await runChecks(CLOSE_CHECKS, ctx, { limit: LIST });
  // A sign-off is valid only for the findings it was given for: the same check with other findings (a different one, a changed amount, one more) needs a new review.
  const sources = signed.size ? await closeSourceEvidence(tx, cid) : "";
  const now = signed.size ? new Map((await runChecks(CLOSE_CHECKS, ctx, { limit: FINGERPRINT_ITEMS })).map((r) => [r.key, fingerprintOf(r, sources)])) : new Map<string, string>();
  const items: CloseItem[] = results.map((r) => {
    const s = signed.get(r.key) ?? null;
    const valid = !!s && s.fingerprint !== null && s.fingerprint === now.get(r.key);
    const shown = s ? { by: s.by, at: s.at, note: s.note } : null;
    return {
      key: r.key, severity: r.severity, group: r.group as CloseItem["group"], count: r.count, amount: r.amount, items: r.items.map((i) => ({ ref: i.ref, detail: i.detail })),
      signed: valid ? shown : null, staleSignoff: s && !valid && r.count > 0 ? shown : null, clear: r.count === 0 || valid,
    };
  });

  const [closed] = await tx.select().from(tables.monthCloses).where(and(eq(tables.monthCloses.companyId, cid), eq(tables.monthCloses.period, period)));
  return {
    period, from: start, to: end, items,
    ready: items.every((i) => i.clear),
    open: items.filter((i) => !i.clear).length,
    closed: closed && !closed.reopenedAt ? { at: closed.closedAt.toISOString(), reopened: false } : closed ? { at: closed.closedAt.toISOString(), reopened: true } : null,
  };
}

export async function signOff(tx: Tx, actor: Actor, period: string, key: string, note?: string | null) {
  bounds(period);
  const company = await resolveCompany(tx);
  const list = await closeChecklist(tx, period);
  const item = list.items.find((i) => i.key === key);
  if (!item) throw badRequest("unknown_check");
  if (item.count === 0) throw badRequest("nothing_to_sign");
  if (!note?.trim()) throw badRequest("note_required");
  // Bound to what is there now, so it holds only until the findings change.
  const { start, end } = bounds(period);
  const ctx = await checkContext(tx, end, { from: start, to: end });
  const reviewed = (await runChecks(CLOSE_CHECKS, ctx, { limit: FINGERPRINT_ITEMS })).find((r) => r.key === key);
  if (!reviewed) throw badRequest("unknown_check");
  const fingerprint = fingerprintOf(reviewed, await closeSourceEvidence(tx, company.id));
  const [prior] = await tx.select().from(tables.closeSignoffs).where(and(eq(tables.closeSignoffs.companyId, company.id), eq(tables.closeSignoffs.period, period), eq(tables.closeSignoffs.key, key)));
  await tx.insert(tables.closeSignoffs).values({ tenantId: actor.tenantId, companyId: company.id, period, key, note: note.trim(), fingerprint, signedBy: actor.userId })
    .onConflictDoUpdate({ target: [tables.closeSignoffs.companyId, tables.closeSignoffs.period, tables.closeSignoffs.key], set: { note: note.trim(), fingerprint, signedBy: actor.userId, signedAt: new Date() } });
  // Each review is its own audit entry, and a renewed one keeps what the earlier one said, so the history of reviews is never overwritten.
  await audit(tx, {
    tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "close_signoff", entityId: null,
    ...(prior ? { before: { period, key, note: prior.note, fingerprint: prior.fingerprint, signedAt: prior.signedAt.toISOString() } } : {}),
    after: { period, key, count: item.count, amount: item.amount, note: note.trim(), fingerprint, renewed: Boolean(prior) }, ip: actor.ip,
  });
}

export async function removeSignOff(tx: Tx, actor: Actor, period: string, key: string) {
  bounds(period);
  const company = await resolveCompany(tx);
  const gone = await tx.delete(tables.closeSignoffs).where(and(eq(tables.closeSignoffs.companyId, company.id), eq(tables.closeSignoffs.period, period), eq(tables.closeSignoffs.key, key))).returning();
  if (!gone.length) throw notFound();
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "delete", entity: "close_signoff", entityId: null, before: { period, key }, ip: actor.ip });
}

const KINDS = ["trial_balance", "profit_loss", "balance_sheet"] as const;

/** Saves the month's main reports as they stand now. The next one for the same month is version 2: a restatement, kept beside the first. */
export async function takeSnapshots(tx: Tx, actor: Actor, period: string) {
  const company = await resolveCompany(tx);
  const { start, end } = bounds(period);
  const data = {
    trial_balance: await trialBalance(tx, company.id, end),
    profit_loss: await profitAndLoss(tx, company.id, start, end),
    balance_sheet: await balanceSheet(tx, company.id, company.booksBeginOn, end),
  };
  const made: { kind: string; version: number }[] = [];
  for (const kind of KINDS) {
    const [last] = await tx.select({ v: tables.reportSnapshots.version }).from(tables.reportSnapshots)
      .where(and(eq(tables.reportSnapshots.companyId, company.id), eq(tables.reportSnapshots.period, period), eq(tables.reportSnapshots.kind, kind))).orderBy(desc(tables.reportSnapshots.version)).limit(1);
    const version = (last?.v ?? 0) + 1;
    await tx.insert(tables.reportSnapshots).values({ tenantId: actor.tenantId, companyId: company.id, period, kind, version, filters: { from: start, to: end }, data: data[kind] as never, takenBy: actor.userId });
    made.push({ kind, version });
  }
  return made;
}

/** Closes the month: every line clear or signed off, then the reports are saved. Needs the approve right. */
export async function closeMonth(tx: Tx, actor: Actor, period: string) {
  const company = await resolveCompany(tx);
  // The exclusive side of the month lock: a posting under way finishes first, one that starts later waits and then finds the month closed, so nothing is
  // posted between the checks, the saved reports and the close itself (the database trigger takes the shared side).
  bounds(period);
  await tx.execute(sql`select pg_advisory_xact_lock(hashtextextended(${`${company.id}:accounting-boundary`}, 0))`);
  await tx.execute(sql`select pg_advisory_xact_lock(hashtextextended(${monthCloseLockKey(company.id, period)}, 0))`);
  const list = await closeChecklist(tx, period);
  if (list.closed && !list.closed.reopened) throw conflict("already_closed");
  if (!list.ready) throw conflict("checklist_open");
  // Steps and papers the business marked required in the close cockpit; none set up means nothing extra to wait for.
  if (!(await cockpitBlockers(tx, period)).ready) throw conflict("cockpit_open");
  const snapshots = await takeSnapshots(tx, actor, period);
  await tx.insert(tables.monthCloses).values({ tenantId: actor.tenantId, companyId: company.id, period, closedBy: actor.userId })
    .onConflictDoUpdate({ target: [tables.monthCloses.companyId, tables.monthCloses.period], set: { closedBy: actor.userId, closedAt: new Date(), reopenedAt: null, reopenReason: null } });
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "month_close", entityId: null, after: { period, snapshots }, ip: actor.ip });
  return { period, snapshots };
}

/** A closed month can be opened again, with a reason. What was saved at the close stays; saving again makes a restatement. */
export async function reopenMonth(tx: Tx, actor: Actor, period: string, reason: string) {
  const company = await resolveCompany(tx);
  if (!reason.trim()) throw badRequest("note_required");
  const [c] = await tx.update(tables.monthCloses).set({ reopenedAt: new Date(), reopenReason: reason.trim() })
    .where(and(eq(tables.monthCloses.companyId, company.id), eq(tables.monthCloses.period, period), sql`${tables.monthCloses.reopenedAt} is null`)).returning();
  if (!c) throw conflict("not_closed");
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "month_close", entityId: c.id, after: { period, reopened: reason.trim() }, ip: actor.ip });
}

/** The versions saved for a month, with what changed between the first and the latest on the headline figures. */
export async function snapshotsFor(tx: Tx, period: string) {
  const company = await resolveCompany(tx);
  bounds(period);
  const rows = await tx.select({ s: tables.reportSnapshots, by: tables.users.name }).from(tables.reportSnapshots).leftJoin(tables.users, eq(tables.users.id, tables.reportSnapshots.takenBy))
    .where(and(eq(tables.reportSnapshots.companyId, company.id), eq(tables.reportSnapshots.period, period))).orderBy(asc(tables.reportSnapshots.kind), asc(tables.reportSnapshots.version));
  const head = (kind: string, data: Record<string, unknown>) => (kind === "profit_loss" ? { netProfit: data.netProfit, grossProfit: data.grossProfit } : kind === "balance_sheet" ? { totalAssets: data.totalAssets, totalLiabilities: data.totalLiabilities } : { totalDebit: data.totalDebit, totalCredit: data.totalCredit });
  const list = rows.map((r) => ({ id: r.s.id, kind: r.s.kind, version: r.s.version, takenAt: r.s.takenAt.toISOString(), takenBy: r.by, filters: r.s.filters, headline: head(r.s.kind, r.s.data as Record<string, unknown>) }));
  const restated = KINDS.flatMap((kind) => {
    const mine = list.filter((x) => x.kind === kind);
    if (mine.length < 2) return [];
    const [first, latest] = [mine[0]!, mine[mine.length - 1]!];
    const changed = Object.entries(latest.headline).filter(([k, v]) => String(v) !== String((first.headline as Record<string, unknown>)[k]));
    return changed.length ? [{ kind, from: first.version, to: latest.version, changes: changed.map(([k, v]) => ({ field: k, was: String((first.headline as Record<string, unknown>)[k]), now: String(v) })) }] : [];
  });
  return { snapshots: list, restatements: restated };
}

export async function getSnapshot(tx: Tx, id: string) {
  const [s] = await tx.select().from(tables.reportSnapshots).where(eq(tables.reportSnapshots.id, id));
  if (!s) throw notFound();
  return s;
}

// ---- daily point-of-sale close --------------------------------------------------------------------------

/** The day's shifts with their cash difference and who signed it off. */
export async function dayClose(tx: Tx, date: string) {
  if (!isCalendarDate(date)) throw badRequest("invalid_date");
  const company = await resolveCompany(tx);
  const rows = await tx.select({ s: tables.posSessions, code: tables.posTerminals.code, name: tables.posTerminals.name, closer: tables.users.name }).from(tables.posSessions)
    .innerJoin(tables.posTerminals, eq(tables.posTerminals.id, tables.posSessions.terminalId)).leftJoin(tables.users, eq(tables.users.id, tables.posSessions.closedBy))
    .where(and(eq(tables.posTerminals.companyId, company.id), sql`(${tables.posSessions.openedAt} at time zone 'Asia/Kolkata')::date = ${date}::date`)).orderBy(asc(tables.posTerminals.code), asc(tables.posSessions.openedAt));
  const sessions = rows.map((r) => ({
    id: r.s.id, terminal: `${r.code} ${r.name}`, status: r.s.status, openedAt: r.s.openedAt.toISOString(), closedAt: r.s.closedAt?.toISOString() ?? null, closedBy: r.closer,
    expectedCash: r.s.expectedCash, countedCash: r.s.countedCash, difference: r.s.difference, totals: r.s.totals,
    needsSignOff: r.s.status === "closed" && !!r.s.difference && !dec(r.s.difference).isZero() && !r.s.varianceSignedBy, signedAt: r.s.varianceSignedAt?.toISOString() ?? null, signNote: r.s.varianceNote,
  }));
  return {
    date, sessions,
    open: sessions.filter((s) => s.status === "open").length, needSignOff: sessions.filter((s) => s.needsSignOff).length,
    totalDifference: money(sessions.reduce((t, s) => t.plus(s.difference ?? 0), dec(0))),
  };
}

/** Someone with the approve right accepts a shift's cash difference, with a note. They cannot sign off a shift they closed themselves. */
export async function signVariance(tx: Tx, actor: Actor, sessionId: string, note: string) {
  const [s] = await tx.select().from(tables.posSessions).where(eq(tables.posSessions.id, sessionId)).for("update");
  if (!s) throw notFound();
  if (s.status !== "closed") throw conflict("session_open");
  if (!s.difference || dec(s.difference).isZero()) throw badRequest("no_variance");
  if (s.varianceSignedBy) throw conflict("already_signed");
  if (s.closedBy === actor.userId) throw forbidden("cannot_sign_own_shift");
  if (!note.trim()) throw badRequest("note_required");
  await tx.update(tables.posSessions).set({ varianceSignedBy: actor.userId, varianceSignedAt: new Date(), varianceNote: note.trim() }).where(eq(tables.posSessions.id, sessionId));
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "pos_session", entityId: sessionId, after: { varianceSignedOff: true, difference: s.difference, note: note.trim() }, ip: actor.ip });
}

