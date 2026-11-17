import { and, asc, eq, sql } from "drizzle-orm";
import { tables, type Tx } from "@varchasv/db";
import { CUSTOM_TASK_PREFIX, STANDARD_CLOSE_TASKS, canReview, cockpitProgress, missingStandardTasks } from "@varchasv/domain";
import { audit } from "../lib/audit.js";
import { badRequest, conflict, forbidden, notFound } from "../lib/errors.js";
import { resolveCompany } from "./accounting.js";

interface Actor { tenantId: string; userId: string; ip?: string | undefined }

const PERIOD = /^\d{4}-\d{2}$/;
const bounds = (period: string) => {
  if (!PERIOD.test(period)) throw badRequest("invalid_period");
  const [y, m] = [Number(period.slice(0, 4)), Number(period.slice(5, 7))];
  if (m < 1 || m > 12) throw badRequest("invalid_period");
  return { start: `${period}-01`, end: new Date(Date.UTC(y, m, 0)).toISOString().slice(0, 10) };
};

async function activeMember(tx: Tx, userId: string) {
  const [member] = await tx.select({ id: tables.memberships.id }).from(tables.memberships).where(and(eq(tables.memberships.userId, userId), eq(tables.memberships.status, "active")));
  if (!member) throw badRequest("invalid_owner");
}

/** Sets up the standard steps for a month. Steps already there (done or not) are left alone, so this can be pressed again safely. */
export async function seedTasks(tx: Tx, actor: Actor, period: string) {
  bounds(period);
  const company = await resolveCompany(tx);
  const existing = await tx.select({ key: tables.closeTasks.key }).from(tables.closeTasks).where(and(eq(tables.closeTasks.companyId, company.id), eq(tables.closeTasks.period, period)));
  const missing = missingStandardTasks(existing.map((e) => e.key));
  for (const t of missing) {
    await tx.insert(tables.closeTasks).values({ tenantId: actor.tenantId, companyId: company.id, period, key: t.key, title: t.title, createdBy: actor.userId }).onConflictDoNothing();
  }
  if (missing.length) await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "create", entity: "close_task", entityId: null, after: { period, added: missing.map((m) => m.key) }, ip: actor.ip });
  return { added: missing.length };
}

export interface TaskInput { title?: string | undefined; required?: boolean | undefined; ownerId?: string | null | undefined; dueOn?: string | null | undefined; note?: string | null | undefined; status?: "open" | "done" | "skipped" | undefined }

export async function addTask(tx: Tx, actor: Actor, period: string, input: { title: string; required?: boolean | undefined; ownerId?: string | null | undefined; dueOn?: string | null | undefined }) {
  bounds(period);
  const company = await resolveCompany(tx);
  if (!input.title.trim()) throw badRequest("title_required");
  if (input.ownerId) await activeMember(tx, input.ownerId);
  const [row] = await tx.insert(tables.closeTasks).values({
    tenantId: actor.tenantId, companyId: company.id, period, key: `${CUSTOM_TASK_PREFIX}${crypto.randomUUID()}`, title: input.title.trim().slice(0, 120),
    required: input.required ?? true, ownerId: input.ownerId ?? null, dueOn: input.dueOn ?? null, createdBy: actor.userId,
  }).returning();
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "create", entity: "close_task", entityId: row!.id, after: { period, title: row!.title }, ip: actor.ip });
  return row!;
}

async function lockedTask(tx: Tx, id: string) {
  const [task] = await tx.select().from(tables.closeTasks).where(eq(tables.closeTasks.id, id)).for("update");
  if (!task) throw notFound();
  await assertOpenPeriod(tx, task.companyId, task.period);
  return task;
}

/** A closed month is changed only by reopening it first. */
async function assertOpenPeriod(tx: Tx, companyId: string, period: string) {
  const [closed] = await tx.select({ id: tables.monthCloses.id }).from(tables.monthCloses)
    .where(and(eq(tables.monthCloses.companyId, companyId), eq(tables.monthCloses.period, period), sql`${tables.monthCloses.reopenedAt} is null`));
  if (closed) throw conflict("period_closed");
}

export async function updateTask(tx: Tx, actor: Actor, id: string, input: TaskInput) {
  const task = await lockedTask(tx, id);
  if (input.ownerId) await activeMember(tx, input.ownerId);
  if (input.title !== undefined && !task.key.startsWith(CUSTOM_TASK_PREFIX)) throw badRequest("standard_title_fixed");
  if (input.title !== undefined && !input.title.trim()) throw badRequest("title_required");
  const set: Partial<typeof tables.closeTasks.$inferInsert> = {};
  if (input.title !== undefined) set.title = input.title.trim().slice(0, 120);
  if (input.required !== undefined) set.required = input.required;
  if (input.ownerId !== undefined) set.ownerId = input.ownerId;
  if (input.dueOn !== undefined) set.dueOn = input.dueOn;
  if (input.note !== undefined) set.note = input.note?.trim() || null;
  if (input.status !== undefined && input.status !== task.status) {
    if (input.status === "skipped" && !(input.note ?? task.note)?.trim()) throw badRequest("note_required");
    set.status = input.status;
    set.completedBy = input.status === "open" ? null : actor.userId;
    set.completedAt = input.status === "open" ? null : new Date();
  }
  await tx.update(tables.closeTasks).set(set).where(eq(tables.closeTasks.id, id));
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "close_task", entityId: id, before: { status: task.status, ownerId: task.ownerId }, after: { ...input }, ip: actor.ip });
}

/** Only a step the business added itself can be removed; the standard ones are switched off by making them not required or skipping them. */
export async function deleteTask(tx: Tx, actor: Actor, id: string) {
  const task = await lockedTask(tx, id);
  if (!task.key.startsWith(CUSTOM_TASK_PREFIX)) throw badRequest("standard_task_fixed");
  await tx.delete(tables.closeTasks).where(eq(tables.closeTasks.id, id));
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "delete", entity: "close_task", entityId: id, before: { title: task.title, period: task.period }, ip: actor.ip });
}

// ---- working papers --------------------------------------------------------------------------------------------

async function checkFile(tx: Tx, companyId: string, fileId: string) {
  const [file] = await tx.select({ id: tables.files.id }).from(tables.files).where(and(eq(tables.files.id, fileId), eq(tables.files.companyId, companyId)));
  if (!file) throw badRequest("unknown_file");
}

export async function addWorkpaper(tx: Tx, actor: Actor, period: string, input: { title: string; reference?: string | null | undefined; fileId?: string | null | undefined; taskId?: string | null | undefined; required?: boolean | undefined }) {
  bounds(period);
  const company = await resolveCompany(tx);
  await assertOpenPeriod(tx, company.id, period);
  if (!input.title.trim()) throw badRequest("title_required");
  if (!input.fileId && !input.reference?.trim()) throw badRequest("file_or_reference");
  if (input.fileId) await checkFile(tx, company.id, input.fileId);
  if (input.taskId) {
    const [t] = await tx.select({ period: tables.closeTasks.period }).from(tables.closeTasks).where(eq(tables.closeTasks.id, input.taskId));
    if (!t || t.period !== period) throw badRequest("unknown_task");
  }
  const [row] = await tx.insert(tables.closeWorkpapers).values({
    tenantId: actor.tenantId, companyId: company.id, period, title: input.title.trim().slice(0, 120), reference: input.reference?.trim().slice(0, 200) || null,
    fileId: input.fileId ?? null, taskId: input.taskId ?? null, required: input.required ?? true, preparedBy: actor.userId,
  }).returning();
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "create", entity: "close_workpaper", entityId: row!.id, after: { period, title: row!.title }, ip: actor.ip });
  return row!;
}

async function lockedPaper(tx: Tx, id: string) {
  const [paper] = await tx.select().from(tables.closeWorkpapers).where(eq(tables.closeWorkpapers.id, id)).for("update");
  if (!paper) throw notFound();
  await assertOpenPeriod(tx, paper.companyId, paper.period);
  return paper;
}

/** Changing the file or reference of a reviewed paper sends it back to prepared: the reviewer saw something else. */
export async function updateWorkpaper(tx: Tx, actor: Actor, id: string, input: { title?: string | undefined; reference?: string | null | undefined; fileId?: string | null | undefined; required?: boolean | undefined }) {
  const paper = await lockedPaper(tx, id);
  if (input.fileId) await checkFile(tx, paper.companyId, input.fileId);
  const set: Partial<typeof tables.closeWorkpapers.$inferInsert> = {};
  if (input.title !== undefined) { if (!input.title.trim()) throw badRequest("title_required"); set.title = input.title.trim().slice(0, 120); }
  if (input.required !== undefined) set.required = input.required;
  const content = input.reference !== undefined || input.fileId !== undefined;
  if (input.reference !== undefined) set.reference = input.reference?.trim().slice(0, 200) || null;
  if (input.fileId !== undefined) set.fileId = input.fileId;
  if (content && paper.status === "reviewed") Object.assign(set, { status: "prepared", preparedBy: actor.userId, preparedAt: new Date(), reviewedBy: null, reviewedAt: null, reviewNote: null });
  await tx.update(tables.closeWorkpapers).set(set).where(eq(tables.closeWorkpapers.id, id));
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "close_workpaper", entityId: id, before: { status: paper.status }, after: { ...input, sentBack: content && paper.status === "reviewed" }, ip: actor.ip });
}

export async function reviewWorkpaper(tx: Tx, actor: Actor, id: string, decision: "review" | "unreview", note?: string | null) {
  const paper = await lockedPaper(tx, id);
  if (decision === "unreview") {
    if (paper.status !== "reviewed") throw conflict("not_reviewed");
    if (!note?.trim()) throw badRequest("note_required");
    await tx.update(tables.closeWorkpapers).set({ status: "prepared", reviewedBy: null, reviewedAt: null, reviewNote: note.trim() }).where(eq(tables.closeWorkpapers.id, id));
  } else {
    if (paper.status === "reviewed") throw conflict("already_reviewed");
    if (!canReview(paper.preparedBy, actor.userId)) throw forbidden("own_workpaper");
    await tx.update(tables.closeWorkpapers).set({ status: "reviewed", reviewedBy: actor.userId, reviewedAt: new Date(), reviewNote: note?.trim() || null }).where(eq(tables.closeWorkpapers.id, id));
  }
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "close_workpaper", entityId: id, after: { decision, note: note?.trim() ?? null }, ip: actor.ip });
}

export async function deleteWorkpaper(tx: Tx, actor: Actor, id: string) {
  const paper = await lockedPaper(tx, id);
  if (paper.status === "reviewed") throw conflict("reviewed_paper_kept");
  await tx.delete(tables.closeWorkpapers).where(eq(tables.closeWorkpapers.id, id));
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "delete", entity: "close_workpaper", entityId: id, before: { title: paper.title, period: paper.period }, ip: actor.ip });
}

// ---- the cockpit -----------------------------------------------------------------------------------------------

/** What the books say is still waiting at the month end, read-only, with where to go and fix it. */
async function waiting(tx: Tx, companyId: string, start: string, end: string) {
  const [bank] = await tx.execute<{ lines: number; accounts: number }>(sql`
    select count(*)::int as lines, count(distinct account_id)::int as accounts from bank_lines where company_id = ${companyId} and status = 'unmatched' and date <= ${end}::date`);
  const [proposals] = await tx.execute<{ n: number }>(sql`select count(*)::int as n from bank_proposals where company_id = ${companyId} and status = 'proposed'`);
  const [recurring] = await tx.execute<{ n: number }>(sql`select count(*)::int as n from recurring_vouchers where company_id = ${companyId} and active and next_on <= ${end}::date`);
  const [recon] = await tx.execute<{ n: number }>(sql`select count(*)::int as n from recon_runs where company_id = ${companyId} and status = 'open' and from_date >= ${start}::date and from_date <= ${end}::date`);
  return [
    { key: "bankLines", count: bank!.lines, href: "/banking/exceptions" },
    { key: "proposals", count: proposals!.n, href: "/banking/exceptions" },
    { key: "recurringDue", count: recurring!.n, href: "/accounts/recurring" },
    { key: "reconRuns", count: recon!.n, href: "/accounts/reconciliation" },
  ];
}

export async function cockpit(tx: Tx, period: string) {
  const { start, end } = bounds(period);
  const company = await resolveCompany(tx);
  const tasks = await tx.select({ t: tables.closeTasks, owner: tables.users.name, by: sql<string | null>`(select name from users where id = ${tables.closeTasks.completedBy})` })
    .from(tables.closeTasks).leftJoin(tables.users, eq(tables.users.id, tables.closeTasks.ownerId))
    .where(and(eq(tables.closeTasks.companyId, company.id), eq(tables.closeTasks.period, period))).orderBy(asc(tables.closeTasks.createdAt), asc(tables.closeTasks.title));
  const papers = await tx.select({ p: tables.closeWorkpapers, preparer: sql<string | null>`(select name from users where id = ${tables.closeWorkpapers.preparedBy})`, reviewer: sql<string | null>`(select name from users where id = ${tables.closeWorkpapers.reviewedBy})`, file: tables.files.name })
    .from(tables.closeWorkpapers).leftJoin(tables.files, eq(tables.files.id, tables.closeWorkpapers.fileId))
    .where(and(eq(tables.closeWorkpapers.companyId, company.id), eq(tables.closeWorkpapers.period, period))).orderBy(asc(tables.closeWorkpapers.preparedAt));
  const [closed] = await tx.select().from(tables.monthCloses).where(and(eq(tables.monthCloses.companyId, company.id), eq(tables.monthCloses.period, period)));
  const today = new Date().toISOString().slice(0, 10);
  const progress = cockpitProgress(tasks.map((r) => r.t), papers.map((r) => r.p));
  return {
    period, from: start, to: end, progress,
    closed: closed && !closed.reopenedAt ? { at: closed.closedAt.toISOString() } : null,
    missingStandard: missingStandardTasks(tasks.map((r) => r.t.key)).length,
    tasks: tasks.map((r) => ({
      id: r.t.id, key: r.t.key, title: r.t.title, standard: !r.t.key.startsWith(CUSTOM_TASK_PREFIX), required: r.t.required, status: r.t.status, ownerId: r.t.ownerId, owner: r.owner,
      dueOn: r.t.dueOn, overdue: r.t.status === "open" && !!r.t.dueOn && r.t.dueOn < today, note: r.t.note, completedBy: r.by, completedAt: r.t.completedAt?.toISOString() ?? null,
    })),
    workpapers: papers.map((r) => ({
      id: r.p.id, title: r.p.title, reference: r.p.reference, fileId: r.p.fileId, file: r.file, taskId: r.p.taskId, required: r.p.required, status: r.p.status,
      preparedBy: r.p.preparedBy, preparer: r.preparer, preparedAt: r.p.preparedAt.toISOString(), reviewer: r.reviewer, reviewedAt: r.p.reviewedAt?.toISOString() ?? null, reviewNote: r.p.reviewNote,
    })),
    waiting: await waiting(tx, company.id, start, end),
  };
}

/** What the cockpit still needs before the month can close. Empty when nothing was set up. */
export async function cockpitBlockers(tx: Tx, period: string) {
  const company = await resolveCompany(tx);
  const tasks = await tx.select({ t: tables.closeTasks }).from(tables.closeTasks).where(and(eq(tables.closeTasks.companyId, company.id), eq(tables.closeTasks.period, period)));
  const papers = await tx.select({ p: tables.closeWorkpapers }).from(tables.closeWorkpapers).where(and(eq(tables.closeWorkpapers.companyId, company.id), eq(tables.closeWorkpapers.period, period)));
  return cockpitProgress(tasks.map((r) => r.t), papers.map((r) => r.p));
}

export const STANDARD_TASK_KEYS = STANDARD_CLOSE_TASKS.map((t) => t.key);
