import { and, desc, eq, sql } from "drizzle-orm";
import { tables, type Tx } from "@varchasv/db";
import { INBOX_KINDS, INBOX_STATUSES, businessDate, canAct, statusAfter, waitingDays, type InboxAction } from "@varchasv/domain";
import { audit } from "../lib/audit.js";
import { badRequest, conflict, notFound } from "../lib/errors.js";
import { resolveCompany } from "./accounting.js";

interface Actor { tenantId: string; userId: string; ip?: string | undefined }

async function activeMember(tx: Tx, userId: string) {
  const [m] = await tx.select({ id: tables.memberships.id }).from(tables.memberships).where(and(eq(tables.memberships.userId, userId), eq(tables.memberships.status, "active")));
  if (!m) throw badRequest("invalid_owner");
}

/** Puts an uploaded file in the inbox. The file itself is uploaded through the usual file route first. */
export async function addToInbox(tx: Tx, actor: Actor, input: { fileId: string; kind: string; note?: string | null | undefined; documentDate?: string | null | undefined; ownerId?: string | null | undefined }) {
  const company = await resolveCompany(tx);
  if (!(INBOX_KINDS as readonly string[]).includes(input.kind)) throw badRequest("invalid_kind");
  const [file] = await tx.select({ id: tables.files.id }).from(tables.files).where(and(eq(tables.files.id, input.fileId), eq(tables.files.companyId, company.id)));
  if (!file) throw badRequest("unknown_file");
  const [already] = await tx.select({ id: tables.documentInbox.id }).from(tables.documentInbox).where(and(eq(tables.documentInbox.companyId, company.id), eq(tables.documentInbox.fileId, input.fileId)));
  if (already) throw conflict("already_in_inbox");
  if (input.ownerId) await activeMember(tx, input.ownerId);
  const [row] = await tx.insert(tables.documentInbox).values({
    tenantId: actor.tenantId, companyId: company.id, fileId: input.fileId, kind: input.kind, status: input.ownerId ? "assigned" : "new", ownerId: input.ownerId ?? null,
    note: input.note?.trim() || null, documentDate: input.documentDate ?? null, createdBy: actor.userId,
  }).returning();
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "create", entity: "document_inbox", entityId: row!.id, after: { kind: input.kind, fileId: input.fileId }, ip: actor.ip });
  return row!;
}

export interface InboxFilter { status?: string | undefined; kind?: string | undefined; ownerId?: string | undefined }

export async function listInbox(tx: Tx, filter: InboxFilter = {}, today = businessDate()) {
  const company = await resolveCompany(tx);
  if (filter.status && !(INBOX_STATUSES as readonly string[]).includes(filter.status)) throw badRequest("invalid_status");
  if (filter.kind && !(INBOX_KINDS as readonly string[]).includes(filter.kind)) throw badRequest("invalid_kind");
  const rows = await tx.execute<{
    id: string; file_id: string; file: string; content_type: string; size: number; kind: string; status: string; owner_id: string | null; owner: string | null; note: string | null; filed_as: string | null;
    reason: string | null; document_date: string | null; created_at: string; arrived: string; added_by: string | null; decided_by: string | null; decided_at: string | null; duplicate_of: string | null;
  }>(sql`
    select d.id, d.file_id, f.name as file, f.content_type, f.size, d.kind, d.status, d.owner_id, u.name as owner, d.note, d.filed_as, d.reason, d.document_date::text,
      d.created_at::text, (d.created_at at time zone 'Asia/Kolkata')::date::text as arrived, cu.name as added_by, du.name as decided_by, d.decided_at::text,
      (select d2.id::text from document_inbox d2 join files f2 on f2.id = d2.file_id where d2.company_id = d.company_id and f2.sha256 = f.sha256 and d2.id <> d.id and d2.created_at < d.created_at order by d2.created_at limit 1) as duplicate_of
    from document_inbox d join files f on f.id = d.file_id left join users u on u.id = d.owner_id left join users cu on cu.id = d.created_by left join users du on du.id = d.decided_by
    where d.company_id = ${company.id}
      ${filter.status ? sql`and d.status = ${filter.status}` : sql``} ${filter.kind ? sql`and d.kind = ${filter.kind}` : sql``}
      ${filter.ownerId ? (filter.ownerId === "none" ? sql`and d.owner_id is null` : sql`and d.owner_id = ${filter.ownerId}::uuid`) : sql``}
    order by case d.status when 'new' then 0 when 'assigned' then 1 else 2 end, d.created_at limit 500`);
  const counts = await tx.execute<{ status: string; n: number }>(sql`select status, count(*)::int as n from document_inbox where company_id = ${company.id} group by status`);
  return {
    counts: Object.fromEntries(INBOX_STATUSES.map((s) => [s, [...counts].find((c) => c.status === s)?.n ?? 0])) as Record<string, number>,
    items: [...rows].map((r) => ({
      id: r.id, fileId: r.file_id, file: r.file, contentType: r.content_type, size: r.size, kind: r.kind, status: r.status, ownerId: r.owner_id, owner: r.owner, note: r.note, filedAs: r.filed_as,
      reason: r.reason, documentDate: r.document_date, arrivedOn: r.arrived, addedBy: r.added_by, decidedBy: r.decided_by, decidedAt: r.decided_at,
      waitingDays: waitingDays(r.status, r.arrived, today), duplicateOf: r.duplicate_of,
    })),
  };
}

async function locked(tx: Tx, id: string) {
  const [d] = await tx.select().from(tables.documentInbox).where(eq(tables.documentInbox.id, id)).for("update");
  if (!d) throw notFound();
  return d;
}

export async function actOnPaper(tx: Tx, actor: Actor, id: string, action: InboxAction, input: { ownerId?: string | undefined; filedAs?: string | undefined; reason?: string | undefined; note?: string | undefined }) {
  const d = await locked(tx, id);
  if (!canAct(d.status, action)) throw conflict("wrong_status");
  const set: Partial<typeof tables.documentInbox.$inferInsert> = { status: statusAfter(action) };
  if (action === "assign") {
    if (!input.ownerId) throw badRequest("owner_required");
    await activeMember(tx, input.ownerId);
    set.ownerId = input.ownerId;
  } else if (action === "file") {
    if (!input.filedAs?.trim()) throw badRequest("filed_as_required");
    set.filedAs = input.filedAs.trim().slice(0, 120); set.decidedBy = actor.userId; set.decidedAt = new Date();
  } else if (action === "reject") {
    if (!input.reason?.trim()) throw badRequest("reason_required");
    set.reason = input.reason.trim().slice(0, 300); set.decidedBy = actor.userId; set.decidedAt = new Date();
  } else {
    if (!input.note?.trim()) throw badRequest("note_required");
    Object.assign(set, { status: d.ownerId ? "assigned" : "new", filedAs: null, reason: null, decidedBy: null, decidedAt: null, note: input.note.trim().slice(0, 300) });
  }
  await tx.update(tables.documentInbox).set(set).where(eq(tables.documentInbox.id, id));
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "document_inbox", entityId: id, before: { status: d.status }, after: { action, ...input }, ip: actor.ip });
}

export async function removeFromInbox(tx: Tx, actor: Actor, id: string) {
  const d = await locked(tx, id);
  if (d.status === "filed") throw conflict("filed_paper_kept");
  await tx.delete(tables.documentInbox).where(eq(tables.documentInbox.id, id));
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "delete", entity: "document_inbox", entityId: id, before: { kind: d.kind, status: d.status }, ip: actor.ip });
}
