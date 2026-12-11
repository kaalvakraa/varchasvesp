import { randomUUID } from "node:crypto";
import { and, asc, desc, eq, inArray, lte } from "drizzle-orm";
import { tables, withTenant, type Db, type Tx } from "@varchasv/db";
import { dec } from "@varchasv/domain";
import { readPdfBill } from "../integrations/pdf-bill-reader.js";
import type { BillFields } from "../integrations/receipts.js";
import type { WhatsAppCloud } from "../integrations/messaging.js";
import { audit } from "../lib/audit.js";
import { conflict, forbidden, notFound } from "../lib/errors.js";
import { resolveCompany } from "./accounting.js";
import { matchPurchaseBill } from "./billreader.js";
import { commSettings } from "./comms.js";
import { getFile, MAX_FILE_BYTES, storeFile } from "./files.js";
import { createPurchaseBill, type BillInput } from "./purchasing.js";

const drafts = tables.purchaseBillDrafts;
const inbox = tables.commInbound;
const pdf = "application/pdf";
const maxAttempts = 3;
type Draft = typeof drafts.$inferSelect;
type Actor = { tenantId: string; userId: string; ip?: string | undefined };

function view(row: Draft) {
  return { id: row.id, source: row.source, inboundId: row.inboundId, state: row.state, reading: row.reading,
    fault: row.fault, billId: row.billId, createdAt: row.createdAt };
}

async function reading(tx: Tx, companyId: string, fields: BillFields | null) {
  return fields ? { reader: "pdf-text", fields, ...await matchPurchaseBill(tx, companyId, fields) }
    : { reader: "pdf-text", fields: null, supplierId: null, lines: [] };
}

export async function saveAndroidBillDraft(tx: Tx, actor: Actor, clientId: string, fields: BillFields) {
  const company = await resolveCompany(tx);
  const [created] = await tx.insert(drafts).values({
    tenantId: actor.tenantId, companyId: company.id, source: "android", clientId,
    reading: await reading(tx, company.id, fields), state: "review", createdBy: actor.userId,
  }).onConflictDoNothing({ target: [drafts.companyId, drafts.clientId] }).returning();
  if (created) {
    await audit(tx, { ...actor, action: "create", entity: "purchase_bill_draft", entityId: created.id, after: { source: "android" } });
    return view(created);
  }
  const [previous] = await tx.select().from(drafts).where(and(eq(drafts.companyId, company.id), eq(drafts.clientId, clientId)));
  if (!previous || previous.createdBy !== actor.userId) throw conflict("draft_client_id_in_use");
  return view(previous);
}

export async function queueWhatsAppBillDraft(tx: Tx, tenantId: string, companyId: string, inboundId: string, phoneId: string) {
  await tx.insert(drafts).values({ tenantId, companyId, inboundId, phoneId, source: "whatsapp", state: "queued" })
    .onConflictDoNothing({ target: drafts.inboundId });
}

export async function listPurchaseBillDrafts(tx: Tx) {
  const company = await resolveCompany(tx);
  const rows = await tx.select().from(drafts).where(and(eq(drafts.companyId, company.id),
    inArray(drafts.state, ["queued", "review", "failed"]))).orderBy(desc(drafts.createdAt)).limit(100);
  return { drafts: rows.map(view) };
}

export async function getPurchaseBillDraft(tx: Tx, id: string) {
  const company = await resolveCompany(tx);
  const [row] = await tx.select().from(drafts).where(and(eq(drafts.companyId, company.id), eq(drafts.id, id)));
  if (!row) throw notFound();
  return view(row);
}

export async function postPurchaseBillDraft(tx: Tx, actor: Actor & { role: string | null }, id: string, input: BillInput, confirmedTotal: string) {
  if (actor.role !== "owner") throw forbidden("missing_permission");
  const [membership] = await tx.select({ role: tables.roles.key, permissions: tables.roles.permissions })
    .from(tables.memberships).innerJoin(tables.roles, eq(tables.roles.id, tables.memberships.roleId))
    .where(and(eq(tables.memberships.tenantId, actor.tenantId), eq(tables.memberships.userId, actor.userId),
      eq(tables.memberships.status, "active"))).for("share");
  if (membership?.role !== "owner" || !membership.permissions.includes("purchase.approve") ||
    !membership.permissions.includes("purchase.create")) throw forbidden("missing_permission");
  const company = await resolveCompany(tx);
  const [row] = await tx.select().from(drafts).where(and(eq(drafts.id, id), eq(drafts.companyId, company.id))).for("update");
  if (!row) throw notFound();
  if (row.billId) return { id: row.billId, warnings: [] };
  if (row.state === "queued") throw conflict("bill_draft_processing");
  if (input.companyId && input.companyId !== company.id) throw notFound();
  const { bill, warnings } = await createPurchaseBill(tx, actor, { ...input, companyId: company.id });
  if (!dec(bill.total).eq(confirmedTotal)) throw conflict("bill_draft_total_mismatch");
  await tx.update(drafts).set({ state: "posted", billId: bill.id }).where(eq(drafts.id, row.id));
  await audit(tx, { ...actor, action: "approve", entity: "purchase_bill_draft", entityId: row.id,
    after: { source: row.source, billId: bill.id } });
  return { id: bill.id, warnings };
}

/** Claim a single durable job. Media reads and PDF parsing occur outside the database transaction. */
export async function processWhatsAppBillDraft(db: Db, scope: { tenantId: string; phoneId: string },
  media: Pick<WhatsAppCloud, "downloadMedia">, now = new Date()) {
  const job = await withTenant(db, scope.tenantId, async (tx) => {
    const settings = await commSettings(tx);
    if (settings.whatsappPhoneId !== scope.phoneId) return null;
    const [row] = await tx.select().from(drafts).where(and(eq(drafts.companyId, settings.companyId),
      eq(drafts.phoneId, scope.phoneId), eq(drafts.state, "queued"), lte(drafts.dueAt, now)))
      .orderBy(asc(drafts.dueAt), asc(drafts.id)).limit(1).for("update", { skipLocked: true });
    if (!row?.inboundId) return null;
    if (row.attempts >= maxAttempts) {
      await tx.update(drafts).set({ state: "failed", leaseId: null, fault: "worker_interrupted" }).where(eq(drafts.id, row.id));
      return null;
    }
    const leaseId = randomUUID();
    const attempts = row.attempts + 1;
    await tx.update(drafts).set({ leaseId, attempts, dueAt: new Date(now.getTime() + 45_000) }).where(eq(drafts.id, row.id));
    const [message] = await tx.select().from(inbox).where(and(eq(inbox.id, row.inboundId), eq(inbox.companyId, row.companyId)));
    const existing = message?.fileId ? await getFile(tx, message.fileId) : null;
    return { ...row, leaseId, attempts, message, existing };
  });
  if (!job) return 0;
  const attachment = job.existing ?? (job.message?.mediaId
    ? await media.downloadMedia(job.message.mediaId, MAX_FILE_BYTES).catch(() => null) : null);
  const valid = attachment?.contentType === pdf && attachment.data.subarray(0, 5).toString() === "%PDF-";
  const fields = valid ? await readPdfBill(attachment.data).catch(() => null) : null;

  await withTenant(db, scope.tenantId, async (tx) => {
    const [leased] = await tx.select().from(drafts).where(and(eq(drafts.id, job.id), eq(drafts.leaseId, job.leaseId),
      eq(drafts.state, "queued"))).for("update");
    if (!leased) return;
    const settings = await commSettings(tx);
    if (settings.companyId !== job.companyId || settings.whatsappPhoneId !== scope.phoneId) return;
    if (!attachment && job.attempts < maxAttempts) {
      await tx.update(drafts).set({ leaseId: null,
        dueAt: new Date(now.getTime() + 30_000 * job.attempts) }).where(eq(drafts.id, job.id));
      return;
    }
    if (valid && job.inboundId) {
      const [message] = await tx.select().from(inbox).where(eq(inbox.id, job.inboundId)).for("update");
      if (message && !message.fileId) {
        const file = await storeFile(tx, { tenantId: job.tenantId, userId: null },
          { name: `whatsapp-${message.id}.pdf`, contentType: pdf, data: attachment.data });
        await tx.update(inbox).set({ fileId: file.id }).where(eq(inbox.id, message.id));
      } else if (message?.fileId && !job.existing) {
        // A staff attachment won the race. Read that file on the next pass.
        await tx.update(drafts).set({ leaseId: null, dueAt: now, attempts: job.attempts - 1 }).where(eq(drafts.id, job.id));
        return;
      }
    }
    await tx.update(drafts).set({
      state: valid ? "review" : "failed", leaseId: null, reading: await reading(tx, job.companyId, fields),
      fault: !valid ? (attachment ? "not_pdf" : "media_unavailable") : fields ? null : "manual_review",
    }).where(eq(drafts.id, job.id));
    await audit(tx, { tenantId: job.tenantId, userId: null, action: "update", entity: "purchase_bill_draft",
      entityId: job.id, after: { source: "whatsapp", state: valid ? "review" : "failed" } });
  });
  return 1;
}
