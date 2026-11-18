import { and, asc, eq, inArray, sql } from "drizzle-orm";
import { tables, type Tx } from "@varchasv/db";
import {
  businessDate, classifyDifferences, defineCheck, dec, money, openDays, proposeCorrections, rowsOutcome, toCsv,
  type Check, type DiffItem, type Proposal,
} from "@varchasv/domain";
import { audit } from "../lib/audit.js";
import { badRequest, conflict, notFound } from "../lib/errors.js";
import { resolveCompany } from "./accounting.js";
import type { CheckCtx } from "./checks.js";

/**
 * Supplier statement reconciliation, past what the workbench (recon.ts) does. The workbench pairs a supplier's statement with our ledger and keeps each
 * leftover with an owner and a reason; this file sorts the leftovers into the three kinds a buyer works through (missing from our books, missing from
 * their statement, same document with a different amount), drafts the entry each calls for, keeps the history per supplier, exports the whole run, and
 * tells the work queue and the checks about what is still open. A draft is a suggestion: nothing here posts a voucher.
 */
interface Actor { tenantId: string; userId: string; ip?: string | undefined }

async function loadRun(tx: Tx, runId: string) {
  const [r] = await tx.select({ r: tables.reconRuns, party: tables.accounts.name }).from(tables.reconRuns)
    .leftJoin(tables.accounts, eq(tables.accounts.id, tables.reconRuns.partyId)).where(eq(tables.reconRuns.id, runId));
  if (!r) throw notFound();
  return { ...r.r, party: r.party ?? "" };
}

const asDiff = (i: typeof tables.reconItems.$inferSelect): DiffItem => ({ id: i.id, side: i.side as "ours" | "theirs", ref: i.ref, date: i.date, amount: i.amount, description: i.description });
const sumAbs = (xs: { amount: string }[]) => money(xs.reduce((s, x) => s.plus(dec(x.amount).abs()), dec(0)));

async function unmatched(tx: Tx, runId: string) {
  return tx.select().from(tables.reconItems).where(and(eq(tables.reconItems.runId, runId), eq(tables.reconItems.status, "unmatched"))).orderBy(asc(tables.reconItems.date));
}

/** The open differences of a run sorted into their three kinds, with the drafts already made for them. */
export async function differences(tx: Tx, runId: string, today = businessDate()) {
  const run = await loadRun(tx, runId);
  const items = await unmatched(tx, runId);
  const byId = new Map(items.map((i) => [i.id, i]));
  const d = classifyDifferences(items.map(asDiff));
  const proposals = await tx.select().from(tables.reconProposals).where(eq(tables.reconProposals.runId, runId)).orderBy(asc(tables.reconProposals.createdAt));
  const row = (i: DiffItem) => { const src = byId.get(i.id)!; return { ...i, ageDays: openDays(i.date, today), ownerId: src.ownerId, reasonCode: src.reasonCode, note: src.note }; };
  return {
    runId, kind: run.kind, party: run.party, partyId: run.partyId, from: run.fromDate, to: run.toDate, status: run.status,
    missingInOurBooks: d.missingInOurBooks.map(row),
    missingInTheirStatement: d.missingInTheirStatement.map(row),
    amountDifferences: d.amountDifferences.map((a) => ({ ...a, date: byId.get(a.theirsId)?.date ?? "", ageDays: openDays(byId.get(a.theirsId)?.date ?? today, today) })),
    totals: {
      missingInOurBooks: sumAbs(d.missingInOurBooks), missingInTheirStatement: sumAbs(d.missingInTheirStatement),
      amountDifferences: money(d.amountDifferences.reduce((s, a) => s.plus(dec(a.difference).abs()), dec(0))),
    },
    proposals: proposals.map((p) => ({
      id: p.id, itemId: p.itemId, kind: p.kind, voucherType: p.voucherType, date: p.date, amount: p.amount, reference: p.reference, narration: p.narration,
      status: p.status, filedAs: p.filedAs, reason: p.reason, decidedAt: p.decidedAt?.toISOString() ?? null,
    })),
  };
}

/**
 * Drafts an entry for every open difference that has none. Safe to run again: a difference that already has a draft keeps it, and a draft
 * that has not been acted on is dropped once its difference has been matched or has changed kind. Drafts a person has accepted or dismissed are kept.
 */
export async function generateReconProposals(tx: Tx, actor: Actor, runId: string) {
  const run = await loadRun(tx, runId);
  if (run.kind !== "supplier_statement") throw badRequest("supplier_runs_only");
  if (run.status !== "open") throw conflict("run_closed");
  const company = await resolveCompany(tx);
  const items = await unmatched(tx, runId);
  const dates = new Map(items.map((i) => [i.id, i.date]));
  const drafts: Proposal[] = proposeCorrections(classifyDifferences(items.map(asDiff)), run.party, (id) => dates.get(id) ?? "");
  const existing = await tx.select().from(tables.reconProposals).where(eq(tables.reconProposals.runId, runId));
  const wanted = new Set(drafts.map((p) => `${p.itemId}:${p.kind}`));
  const stale = existing.filter((p) => p.status === "draft" && !wanted.has(`${p.itemId}:${p.kind}`));
  if (stale.length) await tx.delete(tables.reconProposals).where(inArray(tables.reconProposals.id, stale.map((p) => p.id)));
  const have = new Set(existing.map((p) => `${p.itemId}:${p.kind}`));
  const fresh = drafts.filter((p) => !have.has(`${p.itemId}:${p.kind}`) && p.date);
  if (fresh.length) {
    await tx.insert(tables.reconProposals).values(fresh.map((p) => ({
      tenantId: actor.tenantId, companyId: company.id, runId, itemId: p.itemId, kind: p.kind, voucherType: p.voucherType, date: p.date, amount: p.amount,
      reference: p.reference.slice(0, 60), narration: p.narration.slice(0, 300), createdBy: actor.userId,
    })));
  }
  await tx.insert(tables.reconEvents).values({ tenantId: actor.tenantId, runId, itemId: null, action: "proposals", detail: { created: fresh.length, removed: stale.length }, by: actor.userId });
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "create", entity: "recon_proposals", entityId: runId, after: { created: fresh.length, removed: stale.length }, ip: actor.ip });
  return { created: fresh.length, removed: stale.length };
}

/**
 * Records what a person did about a draft. Accepting says it was done and how (the number of the voucher entered, or a note that the supplier was asked);
 * dismissing needs a reason. Either can be undone by putting the draft back. The system never posts the entry itself.
 */
export async function decideReconProposal(tx: Tx, actor: Actor, id: string, input: { status: "draft" | "accepted" | "dismissed"; filedAs?: string | undefined; reason?: string | undefined }) {
  const [p] = await tx.select().from(tables.reconProposals).where(eq(tables.reconProposals.id, id)).for("update");
  if (!p) throw notFound();
  const run = await loadRun(tx, p.runId);
  if (run.status !== "open") throw conflict("run_closed");
  const set: Partial<typeof tables.reconProposals.$inferInsert> = { status: input.status };
  if (input.status === "accepted") {
    if (!input.filedAs?.trim()) throw badRequest("done_note_required");
    Object.assign(set, { filedAs: input.filedAs.trim().slice(0, 60), reason: null, decidedBy: actor.userId, decidedAt: new Date() });
  } else if (input.status === "dismissed") {
    if (!input.reason?.trim()) throw badRequest("reason_required");
    Object.assign(set, { reason: input.reason.trim().slice(0, 300), filedAs: null, decidedBy: actor.userId, decidedAt: new Date() });
  } else Object.assign(set, { filedAs: null, reason: null, decidedBy: null, decidedAt: null });
  await tx.update(tables.reconProposals).set(set).where(eq(tables.reconProposals.id, id));
  await tx.insert(tables.reconEvents).values({ tenantId: actor.tenantId, runId: p.runId, itemId: p.itemId, action: "proposal_" + input.status, detail: { kind: p.kind, filedAs: input.filedAs ?? null, reason: input.reason ?? null }, by: actor.userId });
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "recon_proposal", entityId: id, before: { status: p.status }, after: { status: input.status, filedAs: input.filedAs ?? null }, ip: actor.ip });
}

/** The whole run as one spreadsheet: matched pairs, the three kinds of difference, and the drafts, with the balances that frame them. */
export async function runCsv(tx: Tx, runId: string, today = businessDate()) {
  const d = await differences(tx, runId, today);
  const items = await tx.select().from(tables.reconItems).where(eq(tables.reconItems.runId, runId)).orderBy(asc(tables.reconItems.date));
  const rows: (string | number | null)[][] = [
    ["Supplier statement reconciliation"], ["Supplier", d.party], ["Period", `${d.from} to ${d.to}`], ["Status", d.status], [],
  ];
  const groups = new Map<string, typeof items>();
  for (const i of items.filter((x) => x.status === "matched" && x.groupId)) groups.set(i.groupId!, [...(groups.get(i.groupId!) ?? []), i]);
  rows.push(["Matched", "Rule", "Our records", "Our amount", "Their records", "Their amount", "Difference"]);
  for (const g of groups.values()) {
    const ours = g.filter((i) => i.side === "ours"), theirs = g.filter((i) => i.side === "theirs");
    const o = ours.reduce((s, i) => s.plus(i.amount), dec(0)), t = theirs.reduce((s, i) => s.plus(i.amount), dec(0));
    rows.push(["", g[0]!.rule, ours.map((i) => i.ref).join(" + "), money(o), theirs.map((i) => i.ref).join(" + "), money(t), money(o.minus(t))]);
  }
  rows.push([], ["Missing in our books", "Date", "Reference", "Amount", "Days open"]);
  for (const i of d.missingInOurBooks) rows.push(["", i.date, i.ref, i.amount, i.ageDays]);
  rows.push([], ["Missing in their statement", "Date", "Reference", "Amount", "Days open"]);
  for (const i of d.missingInTheirStatement) rows.push(["", i.date, i.ref, i.amount, i.ageDays]);
  rows.push([], ["Amount differences", "Date", "Reference", "Our amount", "Their amount", "Difference"]);
  for (const a of d.amountDifferences) rows.push(["", a.date, a.ref, a.oursAmount, a.theirsAmount, a.difference]);
  rows.push([], ["Proposed entries", "Kind", "Date", "Reference", "Amount", "Status", "Done as or reason", "What to do"]);
  for (const p of d.proposals) rows.push(["", p.kind, p.date, p.reference, p.amount, p.status, p.filedAs ?? p.reason ?? "", p.narration]);
  return toCsv(rows);
}

/** Every reconciliation of suppliers (or of one), newest first, and for each supplier when it was last signed off and what is still open. */
export async function reconHistory(tx: Tx, filter: { partyId?: string | undefined } = {}, today = businessDate()) {
  const company = await resolveCompany(tx);
  const runs = await tx.execute<{
    id: string; party_id: string; party: string; from_date: string; to_date: string; status: string; created_at: string; closed_at: string | null;
    prepared_by: string | null; reviewed_by: string | null; matched_items: number; proposals_draft: number;
  }>(sql`
    select r.id, r.party_id, a.name as party, r.from_date::text, r.to_date::text, r.status, r.created_at::text, r.closed_at::text,
      (select u.name from recon_events e join users u on u.id = e.by where e.run_id = r.id and e.action = 'started' order by e.id limit 1) as prepared_by,
      (select u.name from recon_events e join users u on u.id = e.by where e.run_id = r.id and e.action = 'closed' order by e.id desc limit 1) as reviewed_by,
      (select count(*)::int from recon_items i where i.run_id = r.id and i.status = 'matched') as matched_items,
      (select count(*)::int from recon_proposals p where p.run_id = r.id and p.status = 'draft') as proposals_draft
    from recon_runs r join accounts a on a.id = r.party_id
    where r.company_id = ${company.id} and r.kind = 'supplier_statement' ${filter.partyId ? sql`and r.party_id = ${filter.partyId}::uuid` : sql``}
    order by r.created_at desc limit 300`);
  const open = new Map((await openSupplierDifferences(tx, company.id, today)).map((o) => [o.runId, o]));
  const list = [...runs].map((r) => ({
    id: r.id, partyId: r.party_id, party: r.party, from: r.from_date, to: r.to_date, status: r.status, createdAt: r.created_at, closedAt: r.closed_at,
    preparedBy: r.prepared_by, reviewedBy: r.reviewed_by, openItems: open.get(r.id)?.count ?? 0, openAmount: open.get(r.id)?.amount ?? "0.00", matchedItems: r.matched_items,
    draftProposals: r.proposals_draft, oldestOpenDays: open.get(r.id)?.oldestDays ?? null,
  }));
  const suppliers = new Map<string, { partyId: string; party: string; lastSignedOffTo: string | null; lastSignedOffAt: string | null; openRuns: number; openDifferences: number }>();
  for (const r of list) {
    const s = suppliers.get(r.partyId) ?? { partyId: r.partyId, party: r.party, lastSignedOffTo: null, lastSignedOffAt: null, openRuns: 0, openDifferences: 0 };
    if (r.status === "closed" && (!s.lastSignedOffTo || r.to > s.lastSignedOffTo)) { s.lastSignedOffTo = r.to; s.lastSignedOffAt = r.closedAt; }
    if (r.status === "open") { s.openRuns += 1; s.openDifferences += r.openItems; }
    suppliers.set(r.partyId, s);
  }
  return { runs: list, suppliers: [...suppliers.values()].sort((a, b) => b.openDifferences - a.openDifferences || a.party.localeCompare(b.party)) };
}

/**
 * Differences still open on supplier reconciliations that have not been signed off, counted the way the differences panel counts them: a document
 * on both sides for different amounts is one difference, not two records. `olderThanDays` keeps only differences open at least that long.
 */
export async function openSupplierDifferences(tx: Tx, companyId: string, today: string, olderThanDays = 0) {
  const rows = await tx.execute<{ run_id: string; party_id: string; party: string; id: string; side: "ours" | "theirs"; ref: string; date: string; amount: string; description: string | null }>(sql`
    select r.id as run_id, r.party_id, a.name as party, i.id, i.side, i.ref, i.date::text as date, i.amount::text as amount, i.description
    from recon_runs r join accounts a on a.id = r.party_id join recon_items i on i.run_id = r.id and i.status = 'unmatched'
    where r.company_id = ${companyId} and r.kind = 'supplier_statement' and r.status = 'open' order by i.date`);
  const byRun = new Map<string, { partyId: string; party: string; items: DiffItem[] }>();
  for (const r of rows) {
    const g = byRun.get(r.run_id) ?? { partyId: r.party_id, party: r.party, items: [] };
    g.items.push({ id: r.id, side: r.side, ref: r.ref, date: r.date, amount: r.amount, description: r.description });
    byRun.set(r.run_id, g);
  }
  const out: { runId: string; partyId: string; party: string; count: number; amount: string; oldestDays: number }[] = [];
  for (const [runId, g] of byRun) {
    const d = classifyDifferences(g.items);
    const dateOf = new Map(g.items.map((i) => [i.id, i.date]));
    const found = [
      ...d.missingInOurBooks.map((i) => ({ age: openDays(i.date, today), amount: dec(i.amount).abs() })),
      ...d.missingInTheirStatement.map((i) => ({ age: openDays(i.date, today), amount: dec(i.amount).abs() })),
      ...d.amountDifferences.map((a) => ({ age: openDays(dateOf.get(a.theirsId) ?? today, today), amount: dec(a.difference).abs() })),
    ].filter((x) => x.age >= olderThanDays);
    if (!found.length) continue;
    out.push({ runId, partyId: g.partyId, party: g.party, count: found.length, amount: money(found.reduce((s, x) => s.plus(x.amount), dec(0))), oldestDays: Math.max(...found.map((x) => x.age)) });
  }
  return out.sort((a, b) => b.oldestDays - a.oldestDays || a.party.localeCompare(b.party));
}

/** A supplier reconciliation that has sat with unresolved differences for over 30 days. A prompt to chase them, not a finding of error. */
const supplierDifferencesOpen = defineCheck<CheckCtx>("supplierDifferencesOpen", "warn", "reconcile", async (c) => {
  const rows = await openSupplierDifferences(c.tx, c.companyId, c.asOf, 30);
  return rowsOutcome(rows.map((r) => ({ ref: r.party, detail: `${r.count} open ${r.count === 1 ? "difference" : "differences"}, the oldest ${r.oldestDays} days`, amount: r.amount })));
});

export const RECON_CHECKS: readonly Check<CheckCtx>[] = [supplierDifferencesOpen];
