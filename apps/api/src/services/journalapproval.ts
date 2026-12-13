import { randomUUID } from "node:crypto";
import { and, desc, eq, inArray, sql } from "drizzle-orm";
import { tables, type Tx } from "@varchasv/db";
import { money, sum } from "@varchasv/domain";
import { audit } from "../lib/audit.js";
import { conflict, forbidden, notFound } from "../lib/errors.js";
import { assertManualEntry, postVoucher, resolveCompany } from "./accounting.js";
import { assertPaymentNotHeld, supplierDebits } from "./paymenthold.js";
import { readPrefs } from "./prefsread.js";

interface Actor { tenantId: string; userId: string; ip?: string | undefined }

/**
 * SEC-7 (CS-003): an approval step for manual journals.
 *
 * With the setting "txn.journalApproval" on, a journal keyed by someone without the right to approve accounts is not posted.
 * It is held, with every line, in the same queue that holds bank-detail changes (change_requests, kind "manual_journal"),
 * and posted only when a second person with accounts.approve approves it. The person who keyed it cannot approve it. The
 * journal is posted under the name of the person who keyed it, with its date, and the approval is written to the audit trail.
 * Payments, receipts and contra entries are not held: each one moves cash or bank, which the bank reconciliation checks.
 */
export const KIND = "manual_journal";

export interface HeldJournal {
  companyId: string; date: string; narration?: string | undefined; reference?: string | undefined; clientId?: string | undefined;
  lines: { accountId: string; debit?: string | undefined; credit?: string | undefined; narration?: string | undefined }[];
}

export async function journalApprovalOn(tx: Tx, companyId: string) {
  return (await readPrefs(tx, companyId))["txn.journalApproval"] === true;
}

/** Holds a journal for approval after the same checks posting would make. A retry with the same clientId returns the held journal. */
export async function holdJournal(tx: Tx, actor: Actor, input: HeldJournal) {
  if (input.clientId) {
    await tx.execute(sql`select pg_advisory_xact_lock(hashtextextended(${`${actor.tenantId}:held-journal:${input.clientId}`}, 0))`);
    const [dup] = await tx.select().from(tables.changeRequests)
      .where(and(eq(tables.changeRequests.kind, KIND), eq(tables.changeRequests.requestedBy, actor.userId), sql`${tables.changeRequests.after}->>'clientId' = ${input.clientId}`));
    if (dup) return dup;
  }
  await assertManualEntry(tx, input.companyId, "journal", input.lines, input.date);
  const total = money(sum(input.lines.map((l) => l.debit ?? 0)));
  const [row] = await tx.insert(tables.changeRequests).values({
    tenantId: actor.tenantId, kind: KIND, entityId: randomUUID(), entityName: input.narration?.trim() || `Journal of ${input.date}`,
    before: null, after: { ...input, total }, requestedBy: actor.userId,
  }).returning();
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "create", entity: "held_journal", entityId: row!.id, after: { date: input.date, total, lines: input.lines.length }, ip: actor.ip });
  return row!;
}

/** Journals waiting for approval (or decided ones, by status), newest first, with the account names on each line. */
export async function listHeldJournals(tx: Tx, status = "pending") {
  const company = await resolveCompany(tx);
  const rows = await tx.select({ r: tables.changeRequests, requestedByName: tables.users.name }).from(tables.changeRequests)
    .leftJoin(tables.users, eq(tables.users.id, tables.changeRequests.requestedBy))
    .where(and(eq(tables.changeRequests.kind, KIND), eq(tables.changeRequests.status, status)))
    .orderBy(desc(tables.changeRequests.createdAt)).limit(200);
  const mine = rows.filter((x) => (x.r.after as HeldJournal | null)?.companyId === company.id);
  const ids = [...new Set(mine.flatMap((x) => (x.r.after as HeldJournal).lines.map((l) => l.accountId)))];
  const names = ids.length ? await tx.select({ id: tables.accounts.id, name: tables.accounts.name }).from(tables.accounts).where(inArray(tables.accounts.id, ids)) : [];
  const name = new Map(names.map((n) => [n.id, n.name]));
  return mine.map(({ r, requestedByName }) => {
    const j = r.after as HeldJournal & { total: string };
    return {
      id: r.id, voucherId: r.entityId, status: r.status, date: j.date, narration: j.narration ?? null, reference: j.reference ?? null, total: j.total,
      lines: j.lines.map((l) => ({ ...l, accountName: name.get(l.accountId) ?? null })),
      requestedBy: r.requestedBy, requestedByName, createdAt: r.createdAt, decidedAt: r.decidedAt, decisionNote: r.decisionNote,
    };
  });
}

/** Approve (posting the journal as it was keyed) or reject. The person who keyed it cannot decide it. */
export async function decideHeldJournal(tx: Tx, actor: Actor, id: string, input: { decision: "approve" | "reject"; note?: string | undefined }) {
  const [r] = await tx.select().from(tables.changeRequests).where(and(eq(tables.changeRequests.id, id), eq(tables.changeRequests.kind, KIND))).for("update");
  if (!r) throw notFound();
  if (r.status !== "pending") throw conflict("request_already_decided");
  if (r.requestedBy === actor.userId) throw forbidden("cannot_approve_own_journal");
  const j = r.after as HeldJournal & { total: string };
  let voucherId: string | null = null;
  if (input.decision === "approve") {
    if (!r.requestedBy) throw conflict("journal_author_removed");
    await assertManualEntry(tx, j.companyId, "journal", j.lines, j.date);
    // A supplier debited by the journal may have a bill put on hold since it was keyed.
    for (const d of await supplierDebits(tx, j.companyId, j.lines)) {
      await assertPaymentNotHeld(tx, actor, { partyId: d.partyId, amount: d.amount, date: j.date, doc: j.reference ?? `Held journal of ${j.date}` });
    }
    const { voucher } = await postVoucher(tx, { tenantId: actor.tenantId, userId: r.requestedBy, ip: actor.ip }, {
      id: r.entityId, companyId: j.companyId, type: "journal", date: j.date, narration: j.narration, reference: j.reference, lines: j.lines,
    });
    voucherId = voucher.id;
    await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "approve", entity: "voucher", entityId: voucher.id, after: { number: voucher.number, heldJournal: id, keyedBy: r.requestedBy, total: j.total }, ip: actor.ip });
  }
  const [row] = await tx.update(tables.changeRequests).set({ status: input.decision === "approve" ? "approved" : "rejected", decidedBy: actor.userId, decidedAt: new Date(), decisionNote: input.note ?? null })
    .where(eq(tables.changeRequests.id, id)).returning();
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "held_journal", entityId: id, after: { decision: input.decision, note: input.note ?? null }, ip: actor.ip });
  return { ...row!, voucherId };
}

/** How many journals wait, so the setting cannot be switched off with journals stranded behind it. */
export async function pendingHeldJournals(tx: Tx) {
  const [row] = await tx.select({ n: sql<number>`count(*)::int` }).from(tables.changeRequests).where(and(eq(tables.changeRequests.kind, KIND), eq(tables.changeRequests.status, "pending")));
  return row?.n ?? 0;
}
