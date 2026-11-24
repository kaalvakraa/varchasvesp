import { and, desc, eq, inArray, sql } from "drizzle-orm";
import { tables, type Tx } from "@varchasv/db";
import {
  AGE_BUCKETS, BANK_REASON_CODES, ageBucket, applyRules, brsCsvRows, businessDate, dec, exceptionCsvRows, lineAgeDays, proposeFromHistory, queueTotals, toCsv,
  type AgeBucket, type PostedLine,
} from "@varchasv/domain";
import { audit } from "../lib/audit.js";
import { badRequest, conflict, forbidden, notFound } from "../lib/errors.js";
import { resolveCompany } from "./accounting.js";
import { createFromLine, reconciliation } from "./banking.js";

interface Actor { tenantId: string; userId: string; ip?: string | undefined }

/**
 * The bank exception queue and proposed vouchers. Both sit on top of the existing statement lines and the
 * existing "post from a line" path: the queue says who is chasing an unmatched line and why, and a proposal
 * is a voucher someone (or a rule, or history) suggests for a line, which posts only when it is approved.
 */
export interface QueueFilter { accountId?: string | undefined; ownerId?: string | undefined; bucket?: string | undefined }

type QueueRow = {
  id: string; account_id: string; account: string; date: string; description: string; reference: string | null; debit: string; credit: string;
  reason_code: string | null; owner_id: string | null; owner: string | null; note: string | null; due_on: string | null;
  proposal_id: string | null; proposal_account_id: string | null; proposal_account: string | null; proposal_basis: string | null; proposal_detail: string | null; proposal_by: string | null;
};

export async function exceptionQueue(tx: Tx, filter: QueueFilter = {}, today = businessDate()) {
  const company = await resolveCompany(tx);
  if (filter.bucket && !(AGE_BUCKETS as readonly string[]).includes(filter.bucket)) throw badRequest("invalid_bucket");
  const rows = await tx.execute<QueueRow>(sql`
    select l.id, l.account_id, a.name as account, l.date::text, l.description, l.reference, l.debit::text, l.credit::text,
      r.reason_code, r.owner_id, u.name as owner, r.note, r.due_on::text,
      p.id as proposal_id, p.counter_account_id as proposal_account_id, pa.name as proposal_account, p.basis as proposal_basis, p.basis_detail as proposal_detail, p.proposed_by as proposal_by
    from bank_lines l
    join accounts a on a.id = l.account_id
    left join bank_line_reviews r on r.bank_line_id = l.id
    left join users u on u.id = r.owner_id
    left join bank_proposals p on p.bank_line_id = l.id and p.status = 'proposed'
    left join accounts pa on pa.id = p.counter_account_id
    where l.company_id = ${company.id} and l.status = 'unmatched'
      ${filter.accountId ? sql`and l.account_id = ${filter.accountId}` : sql``}
    order by l.date, l.seq`);
  const all = [...rows].map((r) => {
    const ageDays = lineAgeDays(r.date, today);
    return {
      lineId: r.id, accountId: r.account_id, account: r.account, date: r.date, description: r.description, reference: r.reference, debit: r.debit, credit: r.credit,
      ageDays, bucket: ageBucket(ageDays), reasonCode: r.reason_code, ownerId: r.owner_id, owner: r.owner, note: r.note, dueOn: r.due_on,
      overdue: !!r.due_on && r.due_on < today,
      proposal: r.proposal_id ? { id: r.proposal_id, accountId: r.proposal_account_id!, account: r.proposal_account ?? "", basis: r.proposal_basis!, detail: r.proposal_detail, proposedBy: r.proposal_by } : null,
    };
  });
  const lines = all.filter((l) =>
    (!filter.ownerId || (filter.ownerId === "none" ? !l.ownerId : l.ownerId === filter.ownerId)) && (!filter.bucket || l.bucket === (filter.bucket as AgeBucket)));
  return { asOf: today, totals: queueTotals(all), lines };
}

async function activeMember(tx: Tx, userId: string) {
  const [member] = await tx.select({ id: tables.memberships.id }).from(tables.memberships).where(and(eq(tables.memberships.userId, userId), eq(tables.memberships.status, "active")));
  if (!member) throw badRequest("invalid_owner");
}

async function openLine(tx: Tx, lineId: string) {
  const [line] = await tx.select().from(tables.bankLines).where(eq(tables.bankLines.id, lineId)).for("update");
  if (!line) throw notFound();
  if (line.status !== "unmatched") throw conflict("line_already_matched");
  return line;
}

export interface ReviewInput { reasonCode?: string | null | undefined; ownerId?: string | null | undefined; note?: string | null | undefined; dueOn?: string | null | undefined }

/** Says why an unmatched line is open, who is chasing it and by when. Fields left out are kept as they were. */
export async function reviewLine(tx: Tx, actor: Actor, lineId: string, input: ReviewInput) {
  const line = await openLine(tx, lineId);
  if (input.reasonCode && !(BANK_REASON_CODES as readonly string[]).includes(input.reasonCode)) throw badRequest("invalid_reason");
  if (input.ownerId) await activeMember(tx, input.ownerId);
  const [before] = await tx.select().from(tables.bankLineReviews).where(eq(tables.bankLineReviews.bankLineId, lineId));
  const values = {
    reasonCode: input.reasonCode !== undefined ? input.reasonCode : before?.reasonCode ?? null,
    ownerId: input.ownerId !== undefined ? input.ownerId : before?.ownerId ?? null,
    note: input.note !== undefined ? input.note?.trim() || null : before?.note ?? null,
    dueOn: input.dueOn !== undefined ? input.dueOn : before?.dueOn ?? null,
    updatedBy: actor.userId, updatedAt: new Date(),
  };
  await tx.insert(tables.bankLineReviews).values({ tenantId: actor.tenantId, companyId: line.companyId, bankLineId: lineId, ...values })
    .onConflictDoUpdate({ target: tables.bankLineReviews.bankLineId, set: values });
  await audit(tx, {
    tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "bank_line_review", entityId: lineId,
    before: before ? { reasonCode: before.reasonCode, ownerId: before.ownerId, dueOn: before.dueOn } : null,
    after: { reasonCode: values.reasonCode, ownerId: values.ownerId, dueOn: values.dueOn }, ip: actor.ip,
  });
}

/** Gives the same reason and owner to many open lines at once. Lines that were matched meanwhile are skipped, not failed. */
export async function assignLines(tx: Tx, actor: Actor, lineIds: string[], input: { reasonCode: string; ownerId: string }) {
  if (!lineIds.length) throw badRequest("nothing_selected");
  if (!(BANK_REASON_CODES as readonly string[]).includes(input.reasonCode)) throw badRequest("invalid_reason");
  await activeMember(tx, input.ownerId);
  const lines = await tx.select({ id: tables.bankLines.id, companyId: tables.bankLines.companyId }).from(tables.bankLines)
    .where(and(inArray(tables.bankLines.id, [...new Set(lineIds)]), eq(tables.bankLines.status, "unmatched"))).for("update");
  const set = { reasonCode: input.reasonCode, ownerId: input.ownerId, updatedBy: actor.userId, updatedAt: new Date() };
  for (const l of lines) {
    await tx.insert(tables.bankLineReviews).values({ tenantId: actor.tenantId, companyId: l.companyId, bankLineId: l.id, ...set })
      .onConflictDoUpdate({ target: tables.bankLineReviews.bankLineId, set });
  }
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "bank_line_review", entityId: null, after: { action: "bulk_assigned", ...input, count: lines.length }, ip: actor.ip });
  return { updated: lines.length, skipped: new Set(lineIds).size - lines.length };
}

// ---- proposed vouchers ------------------------------------------------------------------------------------

/** Proposals whose line was matched some other way are no longer open. */
async function supersedeStale(tx: Tx, companyId: string) {
  await tx.execute(sql`update bank_proposals p set status = 'superseded', decided_at = now()
    where p.company_id = ${companyId} and p.status = 'proposed' and exists (select 1 from bank_lines l where l.id = p.bank_line_id and l.status <> 'unmatched')`);
}

/**
 * Suggests a voucher for every unmatched line of one bank account that has none yet: first from the bank rules,
 * then from how similar lines were posted before. Nothing is posted; each suggestion waits for approval.
 */
export async function generateProposals(tx: Tx, actor: Actor, accountId: string) {
  const company = await resolveCompany(tx);
  await supersedeStale(tx, company.id);
  const lines = await tx.execute<{ id: string; description: string; debit: string; credit: string }>(sql`
    select l.id, l.description, l.debit::text, l.credit::text from bank_lines l
    where l.company_id = ${company.id} and l.account_id = ${accountId} and l.status = 'unmatched'
      and not exists (select 1 from bank_proposals p where p.bank_line_id = l.id and p.status = 'proposed')
    order by l.date, l.seq for update of l`);
  const rules = (await tx.select().from(tables.bankRules).where(and(eq(tables.bankRules.companyId, company.id), eq(tables.bankRules.archived, false))))
    .map((r) => ({ ...r, direction: r.direction as "in" | "out" | "any" }));
  const past = await tx.execute<{ description: string; credit: string; counter: string | null }>(sql`
    select l.description, l.credit::text,
      (select vl.account_id from voucher_lines vl join accounts ca on ca.id = vl.account_id and not ca.archived
       where vl.voucher_id = m.voucher_id and vl.account_id <> l.account_id order by greatest(vl.debit, vl.credit) desc limit 1) as counter
    from bank_lines l join bank_matches m on m.bank_line_id = l.id
    where l.company_id = ${company.id} and l.matched_by in ('created', 'rule') order by l.date desc limit 500`);
  const history: PostedLine[] = [...past].filter((p) => p.counter).map((p) => ({ description: p.description, direction: dec(p.credit).gt(0) ? "in" : "out", accountId: p.counter! }));
  let byRule = 0, byHistory = 0;
  for (const l of lines) {
    const rule = applyRules(l, rules);
    const fromHistory = rule ? null : proposeFromHistory({ description: l.description, direction: dec(l.credit).gt(0) ? "in" : "out" }, history);
    const counter = rule?.accountId ?? fromHistory?.accountId;
    if (!counter || counter === accountId) continue;
    let proposedBy = actor.userId;
    if (rule) {
      const [maker] = await tx.select({userId: tables.auditLog.userId}).from(tables.auditLog)
        .where(and(eq(tables.auditLog.entity, "bank_rule"), eq(tables.auditLog.entityId, rule.id), inArray(tables.auditLog.action, ["create", "update"])))
        .orderBy(desc(tables.auditLog.id)).limit(1);
      if (!maker?.userId) throw conflict("bank_rule_review_required");
      proposedBy = maker.userId;
    }
    await tx.insert(tables.bankProposals).values({
      tenantId: actor.tenantId, companyId: company.id, bankLineId: l.id, accountId, counterAccountId: counter,
      narration: rule ? rules.find((r) => r.id === rule.id)?.narration ?? null : null,
      basis: rule ? "rule" : "history", basisDetail: rule ? rules.find((r) => r.id === rule.id)?.contains ?? null : `${fromHistory!.similar} similar, ${fromHistory!.score}`,
      proposedBy,
    }).onConflictDoNothing();
    if (rule) byRule++; else byHistory++;
  }
  if (byRule + byHistory) await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "create", entity: "bank_proposal", entityId: accountId, after: { byRule, byHistory }, ip: actor.ip });
  return { proposed: byRule + byHistory, byRule, byHistory, considered: lines.length };
}

/** A person suggests the ledger for a line. It replaces any open suggestion on the same line. */
export async function proposeForLine(tx: Tx, actor: Actor, lineId: string, input: { accountId: string; narration?: string | undefined }) {
  const line = await openLine(tx, lineId);
  if (input.accountId === line.accountId) throw badRequest("same_account");
  const [acct] = await tx.select({ id: tables.accounts.id, companyId: tables.accounts.companyId, archived: tables.accounts.archived }).from(tables.accounts).where(eq(tables.accounts.id, input.accountId));
  if (!acct || acct.companyId !== line.companyId || acct.archived) throw badRequest("unknown_account");
  await tx.update(tables.bankProposals).set({ status: "superseded", decidedAt: new Date(), decidedBy: actor.userId })
    .where(and(eq(tables.bankProposals.bankLineId, lineId), eq(tables.bankProposals.status, "proposed")));
  const [row] = await tx.insert(tables.bankProposals).values({
    tenantId: actor.tenantId, companyId: line.companyId, bankLineId: lineId, accountId: line.accountId, counterAccountId: input.accountId,
    narration: input.narration?.trim().slice(0, 200) || null, basis: "manual", proposedBy: actor.userId,
  }).returning();
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "create", entity: "bank_proposal", entityId: row!.id, after: { lineId, accountId: input.accountId }, ip: actor.ip });
  return row!;
}

export async function listProposals(tx: Tx, status = "proposed") {
  const company = await resolveCompany(tx);
  if (!["proposed", "posted", "rejected", "superseded"].includes(status)) throw badRequest("invalid_status");
  const rows = await tx.execute<{
    id: string; bank_line_id: string; date: string; description: string; debit: string; credit: string; bank: string; counter: string; narration: string | null; basis: string;
    basis_detail: string | null; status: string; proposer: string | null; proposed_by: string | null; proposed_at: string; decider: string | null; decision_note: string | null; voucher_id: string | null; voucher: string | null;
  }>(sql`
    select p.id, p.bank_line_id, l.date::text, l.description, l.debit::text, l.credit::text, ba.name as bank, ca.name as counter, p.narration, p.basis, p.basis_detail, p.status,
      pu.name as proposer, p.proposed_by, p.proposed_at::text, du.name as decider, p.decision_note, p.voucher_id, v.number as voucher
    from bank_proposals p
    join bank_lines l on l.id = p.bank_line_id join accounts ba on ba.id = p.account_id join accounts ca on ca.id = p.counter_account_id
    left join users pu on pu.id = p.proposed_by left join users du on du.id = p.decided_by left join vouchers v on v.id = p.voucher_id
    where p.company_id = ${company.id} and p.status = ${status} ${status === "proposed" ? sql`and l.status = 'unmatched'` : sql``}
    order by l.date, p.proposed_at limit 500`);
  return [...rows].map((r) => ({
    id: r.id, lineId: r.bank_line_id, date: r.date, description: r.description, debit: r.debit, credit: r.credit, bank: r.bank, counter: r.counter, narration: r.narration,
    basis: r.basis, basisDetail: r.basis_detail, status: r.status, proposer: r.proposer, proposedBy: r.proposed_by, proposedAt: r.proposed_at, decider: r.decider, decisionNote: r.decision_note,
    voucherId: r.voucher_id, voucher: r.voucher,
  }));
}

/**
 * Approving posts the voucher through the same path as "post from this line" and clears the line with it.
 * A person cannot approve a suggestion they made themselves; rejecting needs a note.
 */
export async function decideProposal(tx: Tx, actor: Actor, id: string, decision: "approve" | "reject", note?: string | null) {
  const [p] = await tx.select().from(tables.bankProposals).where(eq(tables.bankProposals.id, id)).for("update");
  if (!p) throw notFound();
  if (p.status !== "proposed") throw conflict("proposal_decided");
  const decided = { decidedBy: actor.userId, decidedAt: new Date(), decisionNote: note?.trim() || null };
  if (decision === "reject") {
    if (!note?.trim()) throw badRequest("note_required");
    await tx.update(tables.bankProposals).set({ status: "rejected", ...decided }).where(eq(tables.bankProposals.id, id));
    await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "bank_proposal", entityId: id, after: { status: "rejected", note: note.trim() }, ip: actor.ip });
    return { status: "rejected" as const, voucherId: null };
  }
  if (p.proposedBy === actor.userId) throw forbidden("own_proposal");
  const [line] = await tx.select({ status: tables.bankLines.status }).from(tables.bankLines).where(eq(tables.bankLines.id, p.bankLineId)).for("update");
  if (!line || line.status !== "unmatched") {
    await tx.update(tables.bankProposals).set({ status: "superseded", ...decided }).where(eq(tables.bankProposals.id, id));
    return { status: "superseded" as const, voucherId: null };
  }
  const voucher = await createFromLine(tx, actor, p.bankLineId, { accountId: p.counterAccountId, narration: p.narration ?? undefined }, "approved");
  await tx.update(tables.bankProposals).set({ status: "posted", voucherId: voucher.id, ...decided }).where(eq(tables.bankProposals.id, id));
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "bank_proposal", entityId: id, after: { status: "posted", voucher: voucher.number, basis: p.basis }, ip: actor.ip });
  return { status: "posted" as const, voucherId: voucher.id };
}

// ---- exports ---------------------------------------------------------------------------------------------

export async function reconciliationCsv(tx: Tx, accountId: string, asOf: string) {
  const r = await reconciliation(tx, accountId, asOf);
  return toCsv(brsCsvRows({
    ...r, bankDebits: { total: r.bankDebits.total, rows: r.bankDebits.rows }, bankCredits: { total: r.bankCredits.total, rows: r.bankCredits.rows },
    statement: r.statement ? { date: r.statement.date, balance: r.statement.balance, difference: r.statement.difference } : null,
  }));
}

export async function exceptionQueueCsv(tx: Tx, filter: QueueFilter = {}, today = businessDate()) {
  const q = await exceptionQueue(tx, filter, today);
  return toCsv(exceptionCsvRows(q.lines.map((l) => ({ ...l, proposal: l.proposal?.account ?? null }))));
}
