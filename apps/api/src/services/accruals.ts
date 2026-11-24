import { createHash } from "node:crypto";
import { and, asc, desc, eq, lte, sql } from "drizzle-orm";
import { tables, type Tx } from "@varchasv/db";
import { businessDate, dec, money, plannedPostings, postingLegs, sumPostings, type AccrualKind, type PostingRole } from "@varchasv/domain";
import { audit } from "../lib/audit.js";
import { badRequest, conflict, notFound } from "../lib/errors.js";
import { postVoucher, resolveCompany } from "./accounting.js";
import { assertPaymentNotHeld, supplierDebits } from "./paymenthold.js";

interface Actor { tenantId: string; userId: string; ip?: string | undefined }

/** One voucher per posting however often "post due" is pressed or a request is retried. */
const postingVoucherId = (postingId: string) => {
  const h = createHash("sha256").update(`accrual|${postingId}`).digest("hex");
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-5${h.slice(13, 16)}-a${h.slice(17, 20)}-${h.slice(20, 32)}`;
};

async function checkAccounts(tx: Tx, companyId: string, ids: string[]) {
  const rows = await tx.select({ id: tables.accounts.id, archived: tables.accounts.archived, companyId: tables.accounts.companyId }).from(tables.accounts);
  for (const id of ids) {
    const a = rows.find((r) => r.id === id);
    if (!a || a.companyId !== companyId || a.archived) throw badRequest("unknown_account");
  }
}

export interface ScheduleInput { kind: AccrualKind; name: string; expenseAccountId: string; balanceAccountId: string; total: string; startDate: string; months?: number | undefined; reverses?: boolean | undefined; narration?: string | undefined }

export async function createSchedule(tx: Tx, actor: Actor, input: ScheduleInput) {
  const company = await resolveCompany(tx);
  if (input.expenseAccountId === input.balanceAccountId) throw badRequest("same_account");
  if (!dec(input.total).gt(0)) throw badRequest("amount_required");
  const months = input.kind === "prepaid" ? input.months ?? 0 : 1;
  if (!Number.isInteger(months) || months < 1 || months > 120) throw badRequest("invalid_months");
  await checkAccounts(tx, company.id, [input.expenseAccountId, input.balanceAccountId]);
  const [dup] = await tx.select({ id: tables.accrualSchedules.id }).from(tables.accrualSchedules)
    .where(and(eq(tables.accrualSchedules.companyId, company.id), sql`lower(${tables.accrualSchedules.name}) = lower(${input.name.trim()})`, sql`${tables.accrualSchedules.status} = 'active'`));
  if (dup) throw conflict("name_taken");
  const reverses = input.kind === "accrual" ? input.reverses ?? true : false;
  const plan = plannedPostings(input.kind, { total: input.total, startDate: input.startDate, months, reverses });
  const [row] = await tx.insert(tables.accrualSchedules).values({
    tenantId: actor.tenantId, companyId: company.id, kind: input.kind, name: input.name.trim(), expenseAccountId: input.expenseAccountId, balanceAccountId: input.balanceAccountId,
    total: money(input.total), startDate: input.startDate, months, reverses, narration: input.narration?.trim() || null, createdBy: actor.userId,
  }).returning();
  await tx.insert(tables.accrualPostings).values(plan.map((p) => ({ tenantId: actor.tenantId, companyId: company.id, scheduleId: row!.id, seq: p.seq, role: p.role, postOn: p.postOn, amount: p.amount })));
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "create", entity: "accrual_schedule", entityId: row!.id, after: { name: row!.name, kind: input.kind, total: row!.total, postings: plan.length }, ip: actor.ip });
  return row!;
}

export async function listSchedules(tx: Tx, today = businessDate()) {
  const company = await resolveCompany(tx);
  const schedules = await tx.select({ s: tables.accrualSchedules, expense: sql<string>`(select name from accounts where id = ${tables.accrualSchedules.expenseAccountId})`, balance: sql<string>`(select name from accounts where id = ${tables.accrualSchedules.balanceAccountId})` })
    .from(tables.accrualSchedules).where(eq(tables.accrualSchedules.companyId, company.id)).orderBy(desc(tables.accrualSchedules.createdAt));
  const postings = await tx.select().from(tables.accrualPostings).where(eq(tables.accrualPostings.companyId, company.id)).orderBy(asc(tables.accrualPostings.seq));
  return schedules.map(({ s, expense, balance }) => {
    const mine = postings.filter((p) => p.scheduleId === s.id);
    const posted = mine.filter((p) => p.status === "posted");
    return {
      id: s.id, kind: s.kind, name: s.name, expense, balance, total: s.total, startDate: s.startDate, months: s.months, reverses: s.reverses, status: s.status, narration: s.narration,
      postedAmount: money(sumPostings(posted.filter((p) => p.role !== "reverse"))), remaining: s.kind === "prepaid" ? money(dec(s.total).minus(sumPostings(posted))) : null,
      due: mine.filter((p) => p.status === "scheduled" && p.postOn <= today).length,
      postings: mine.map((p) => ({ id: p.id, seq: p.seq, role: p.role, postOn: p.postOn, amount: p.amount, status: p.status, voucherId: p.voucherId })),
    };
  });
}

/** Stops what is left. Postings already made stay, with their vouchers. */
export async function cancelSchedule(tx: Tx, actor: Actor, id: string) {
  const [s] = await tx.select().from(tables.accrualSchedules).where(eq(tables.accrualSchedules.id, id)).for("update");
  if (!s) throw notFound();
  if (s.status !== "active") throw conflict("not_active");
  const stopped = await tx.update(tables.accrualPostings).set({ status: "cancelled" }).where(and(eq(tables.accrualPostings.scheduleId, id), eq(tables.accrualPostings.status, "scheduled"))).returning({ id: tables.accrualPostings.id });
  await tx.update(tables.accrualSchedules).set({ status: "cancelled" }).where(eq(tables.accrualSchedules.id, id));
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "accrual_schedule", entityId: id, after: { status: "cancelled", stopped: stopped.length }, ip: actor.ip });
}

/**
 * Posts every scheduled posting that has fallen due, oldest first. A posting that cannot be made (period locked, ledger archived) is
 * reported and left scheduled, and later postings of the same schedule wait behind it so a reversal never runs before its accrual.
 */
export async function postDue(tx: Tx, actor: Actor, today = businessDate()) {
  const company = await resolveCompany(tx);
  const due = await tx.select({ p: tables.accrualPostings, s: tables.accrualSchedules }).from(tables.accrualPostings)
    .innerJoin(tables.accrualSchedules, eq(tables.accrualSchedules.id, tables.accrualPostings.scheduleId))
    .where(and(eq(tables.accrualPostings.companyId, company.id), eq(tables.accrualPostings.status, "scheduled"), lte(tables.accrualPostings.postOn, today), eq(tables.accrualSchedules.status, "active")))
    .orderBy(asc(tables.accrualPostings.postOn), asc(tables.accrualPostings.seq)).for("update", { of: tables.accrualPostings });
  const posted: { name: string; role: string; date: string; voucherId: string }[] = [];
  const failed: { name: string; role: string; date: string; error: string }[] = [];
  const blocked = new Set<string>();
  for (const { p, s } of due) {
    if (blocked.has(s.id)) continue;
    try {
      const v = await tx.transaction(async (sp) => postVoucher(sp, actor, {
        companyId: company.id, type: "journal", date: p.postOn, clientId: postingVoucherId(p.id),
        narration: s.narration ?? `${s.kind === "accrual" ? (p.role === "reverse" ? "Reversal of accrual" : "Accrual") : "Prepaid expense"}: ${s.name}`,
        reference: `${s.kind === "accrual" ? "Accrual" : "Prepaid"}: ${s.name}`,
        lines: postingLegs(p.role as PostingRole, s.expenseAccountId, s.balanceAccountId, p.amount),
      }));
      await tx.update(tables.accrualPostings).set({ status: "posted", voucherId: v.voucher.id, postedAt: new Date() }).where(eq(tables.accrualPostings.id, p.id));
      posted.push({ name: s.name, role: p.role, date: p.postOn, voucherId: v.voucher.id });
    } catch (e) {
      failed.push({ name: s.name, role: p.role, date: p.postOn, error: e instanceof Error ? e.message : "failed" });
      blocked.add(s.id);
    }
  }
  // A schedule with nothing left to post is finished.
  await tx.execute(sql`update accrual_schedules s set status = 'finished' where s.company_id = ${company.id} and s.status = 'active'
    and not exists (select 1 from accrual_postings p where p.schedule_id = s.id and p.status = 'scheduled')`);
  if (posted.length) await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "create", entity: "accrual_run", entityId: company.id, after: { posted: posted.length, failed: failed.length, today }, ip: actor.ip });
  return { posted, failed };
}

// ---- voucher templates -----------------------------------------------------------------------------------------

export interface TemplateLine { accountId: string; debit?: string | undefined; credit?: string | undefined }
const cleanLines = (lines: TemplateLine[]) => lines.map((l) => ({ accountId: l.accountId, ...(l.debit && dec(l.debit).gt(0) ? { debit: money(l.debit) } : {}), ...(l.credit && dec(l.credit).gt(0) ? { credit: money(l.credit) } : {}) }));

export async function listTemplates(tx: Tx) {
  const company = await resolveCompany(tx);
  return tx.select().from(tables.voucherTemplates).where(eq(tables.voucherTemplates.companyId, company.id)).orderBy(asc(tables.voucherTemplates.name));
}

export async function createTemplate(tx: Tx, actor: Actor, input: { name: string; type: "journal" | "payment" | "receipt" | "contra"; narration?: string | undefined; lines: TemplateLine[] }) {
  const company = await resolveCompany(tx);
  if (input.lines.length < 2) throw badRequest("at_least_two_lines");
  const lines = cleanLines(input.lines);
  await checkAccounts(tx, company.id, lines.map((l) => l.accountId));
  const dr = lines.reduce((s, l) => s.plus(l.debit ?? 0), dec(0)), cr = lines.reduce((s, l) => s.plus(l.credit ?? 0), dec(0));
  if (!dr.eq(cr)) throw badRequest("voucher_not_balanced");
  const [dup] = await tx.select({ id: tables.voucherTemplates.id }).from(tables.voucherTemplates).where(and(eq(tables.voucherTemplates.companyId, company.id), sql`lower(${tables.voucherTemplates.name}) = lower(${input.name.trim()})`));
  if (dup) throw conflict("name_taken");
  const [row] = await tx.insert(tables.voucherTemplates).values({ tenantId: actor.tenantId, companyId: company.id, name: input.name.trim(), type: input.type, narration: input.narration?.trim() || null, lines, createdBy: actor.userId }).returning();
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "create", entity: "voucher_template", entityId: row!.id, after: { name: row!.name, type: row!.type }, ip: actor.ip });
  return row!;
}

/** Makes a template from a voucher already posted. */
export async function templateFromVoucher(tx: Tx, actor: Actor, voucherId: string, name: string) {
  const [v] = await tx.select().from(tables.vouchers).where(eq(tables.vouchers.id, voucherId));
  if (!v) throw notFound();
  if (!["journal", "payment", "receipt", "contra"].includes(v.type)) throw badRequest("type_not_supported");
  const lines = await tx.select().from(tables.voucherLines).where(eq(tables.voucherLines.voucherId, voucherId)).orderBy(asc(tables.voucherLines.id));
  return createTemplate(tx, actor, { name, type: v.type as "journal", narration: v.narration ?? undefined, lines: lines.map((l) => ({ accountId: l.accountId, debit: l.debit, credit: l.credit })) });
}

export async function deleteTemplate(tx: Tx, actor: Actor, id: string) {
  const gone = await tx.delete(tables.voucherTemplates).where(eq(tables.voucherTemplates.id, id)).returning({ name: tables.voucherTemplates.name });
  if (!gone.length) throw notFound();
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "delete", entity: "voucher_template", entityId: id, before: { name: gone[0]!.name }, ip: actor.ip });
}

/**
 * Posts a voucher from a template on a date. A template with fixed amounts posts them; with `amount` given, every debit and credit
 * is scaled to that amount (a template of two lines is "this ledger to that one"). The result is an ordinary voucher.
 */
export async function postFromTemplate(tx: Tx, actor: Actor, id: string, input: { date: string; amount?: string | undefined; narration?: string | undefined }) {
  const [t] = await tx.select().from(tables.voucherTemplates).where(eq(tables.voucherTemplates.id, id));
  if (!t) throw notFound();
  let lines = t.lines as TemplateLine[];
  if (input.amount !== undefined) {
    if (!dec(input.amount).gt(0)) throw badRequest("amount_required");
    const total = lines.reduce((s, l) => s.plus(l.debit ?? 0), dec(0));
    if (!total.gt(0)) throw badRequest("amount_required");
    if (lines.length !== 2) throw badRequest("amount_needs_two_lines");
    lines = lines.map((l) => ({ accountId: l.accountId, ...(l.debit ? { debit: money(input.amount!) } : {}), ...(l.credit ? { credit: money(input.amount!) } : {}) }));
  }
  const company = await resolveCompany(tx, t.companyId);
  if (t.type === "payment" || t.type === "journal") {
    for (const d of await supplierDebits(tx, company.id, lines)) await assertPaymentNotHeld(tx, actor, {partyId: d.partyId, amount: d.amount, date: input.date, doc: `Template: ${t.name}`});
  }
  const { voucher } = await postVoucher(tx, actor, { companyId: company.id, type: t.type as "journal", date: input.date, narration: input.narration ?? t.narration ?? t.name, reference: `Template: ${t.name}`, lines });
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "create", entity: "voucher_template_use", entityId: id, after: { voucher: voucher.number, date: input.date }, ip: actor.ip });
  return voucher;
}
