import { createHash } from "node:crypto";
import { and, eq, inArray } from "drizzle-orm";
import { tables, type Tx } from "@varchasv/db";
import { businessDate } from "@varchasv/domain";
import { z } from "zod";
import { audit } from "../lib/audit.js";
import { badRequest, conflict, forbidden } from "../lib/errors.js";
import { resolveCompany } from "./accounting.js";
import { gstr4Summary, gstr9Working, gstr9cWorking } from "./gstannual.js";

export const AnnualType = z.enum(["GSTR9", "GSTR9C", "GSTR4"]);
type AnnualType = z.infer<typeof AnnualType>;
const Amount = z.string().regex(/^-?\d+(\.\d{1,2})?$/);
export const AnnualCapture = z.object({
  taxpayerType: z.enum(["regular", "composition", "other", "unconfirmed"]).default("unconfirmed"),
  panTurnover: z.string().regex(/^\d+(\.\d{1,2})?$/).optional(),
  applicabilityNote: z.string().trim().max(2000).default(""),
  basis: z.enum(["2b", "books"]).default("2b"), rate: z.enum(["1", "5", "6"]).default("1"),
  schedules: z.array(z.object({
    schedule: z.string().trim().min(1).max(100), description: z.string().trim().min(1).max(500),
    amount: Amount, sourceReference: z.string().trim().min(1).max(500),
  })).max(500).default([]),
  paymentEvidence: z.string().trim().max(4000).default(""),
});
interface Actor { tenantId: string; userId: string; ip?: string | undefined }
const hashOf = (data: unknown) => createHash("sha256").update(JSON.stringify(data)).digest("hex");
const periodOf = (fy: number) => `03${fy + 1}`;

async function annualState(tx: Tx, returnType: AnnualType, fy: number, lock = false) {
  const company = await resolveCompany(tx);
  if (lock) await tx.select({ id: tables.companies.id }).from(tables.companies).where(eq(tables.companies.id, company.id)).for("update");
  const query = tx.select().from(tables.gstWorkpapers).where(and(eq(tables.gstWorkpapers.companyId, company.id), eq(tables.gstWorkpapers.returnType, returnType), eq(tables.gstWorkpapers.period, periodOf(fy))));
  const [row] = await (lock ? query.for("update") : query);
  const capture = AnnualCapture.parse(row?.manual ?? {});
  const calculated = returnType === "GSTR9" ? await gstr9Working(tx, fy, capture.basis) : returnType === "GSTR9C" ? await gstr9cWorking(tx, fy) : await gstr4Summary(tx, fy, capture.rate);
  const hash = hashOf({ calculated, capture });
  return { company, row, capture, calculated, hash };
}

export async function getAnnualWorkpaper(tx: Tx, returnType: AnnualType, fy: number) {
  const { company, row, capture, calculated, hash } = await annualState(tx, returnType, fy);
  const evidence = row?.evidenceFileIds.length ? await tx.select({ id: tables.files.id, name: tables.files.name, size: tables.files.size }).from(tables.files)
    .where(and(eq(tables.files.companyId, company.id), inArray(tables.files.id, row.evidenceFileIds))) : [];
  return { returnType, fy, capture, calculated, status: row?.status ?? "prepared", reviewedBy: row?.reviewedBy ?? null,
    reviewedAt: row?.reviewedAt ?? null, changedSinceReview: !!row?.figuresHash && row.figuresHash !== hash,
    arn: row?.arn ?? null, filedOn: row?.filedOn ?? null, filedBy: row?.filedBy ?? null, evidence,
    recordedSnapshot: row?.status === "filed" && row.notes ? JSON.parse(row.notes) as Record<string, unknown> : null,
    scope: "Internal annual workpaper with accountant-entered schedules. Review is not a statutory filing, certification or GSTN acceptance." };
}

export async function saveAnnualWorkpaper(tx: Tx, actor: Actor, returnType: AnnualType, fy: number, input: unknown) {
  const capture = AnnualCapture.parse(input);
  const { company, row: existing } = await annualState(tx, returnType, fy, true);
  if (existing?.status === "filed") throw conflict("workpaper_filed_reopen_first");
  const values = { manual: capture, status: "prepared", reviewedBy: null, reviewedAt: null, figuresHash: null, updatedBy: actor.userId, updatedAt: new Date() };
  const [row] = await tx.insert(tables.gstWorkpapers).values({ tenantId: actor.tenantId, companyId: company.id, returnType, period: periodOf(fy), ...values })
    .onConflictDoUpdate({ target: [tables.gstWorkpapers.companyId, tables.gstWorkpapers.returnType, tables.gstWorkpapers.period], set: values }).returning();
  await audit(tx, { ...actor, action: "update", entity: "gst_annual_workpaper", entityId: row!.id, after: { returnType, fy, capture } });
  return getAnnualWorkpaper(tx, returnType, fy);
}

export async function reviewAnnualWorkpaper(tx: Tx, actor: Actor, returnType: AnnualType, fy: number) {
  const { row, capture, hash } = await annualState(tx, returnType, fy, true);
  if (!row) throw conflict("save_workpaper_first");
  if (row.status === "filed") throw conflict("workpaper_filed_reopen_first");
  if (row.updatedBy === actor.userId) throw forbidden("cannot_approve_own_return");
  if (capture.taxpayerType === "unconfirmed" || capture.panTurnover === undefined || !capture.applicabilityNote) throw conflict("annual_applicability_required");
  await tx.update(tables.gstWorkpapers).set({ status: "reviewed", figuresHash: hash, reviewedBy: actor.userId, reviewedAt: new Date() }).where(eq(tables.gstWorkpapers.id, row.id));
  await audit(tx, { ...actor, action: "update", entity: "gst_annual_workpaper", entityId: row.id, after: { returnType, fy, status: "reviewed", hash } });
  return getAnnualWorkpaper(tx, returnType, fy);
}

export const AnnualFiling = z.object({ arn: z.string().trim().toUpperCase().regex(/^[A-Z0-9]{15}$/), filedOn: z.iso.date(), evidenceFileIds: z.array(z.uuid()).max(20).default([]) });

/** Records a filing already made on the GST portal; this function never contacts GSTN. */
export async function recordAnnualFiling(tx: Tx, actor: Actor, returnType: AnnualType, fy: number, input: z.infer<typeof AnnualFiling>) {
  const { company, row, hash, capture, calculated } = await annualState(tx, returnType, fy, true);
  if (row?.status === "filed") throw conflict("return_already_filed");
  if (!row || row.status !== "reviewed") throw conflict("review_first");
  if (row.figuresHash !== hash) throw conflict("books_changed_since_review");
  if (input.filedOn <= `${fy + 1}-03-31`) throw badRequest("filed_on_before_period_end");
  if (input.filedOn > businessDate()) throw badRequest("filed_on_in_future");
  const ids = [...new Set(input.evidenceFileIds)];
  if (!ids.length) throw badRequest("annual_filing_evidence_required");
  const files = await tx.select({ id: tables.files.id }).from(tables.files).where(and(eq(tables.files.companyId, company.id), inArray(tables.files.id, ids)));
  if (files.length !== ids.length) throw badRequest("evidence_file_not_found");
  const snapshot = { capture, calculated, figuresHash: hash, recordedAt: new Date().toISOString() };
  await tx.update(tables.gstWorkpapers).set({ status: "filed", arn: input.arn, filedOn: input.filedOn, filedBy: actor.userId, evidenceFileIds: ids, notes: JSON.stringify(snapshot), updatedAt: new Date() }).where(eq(tables.gstWorkpapers.id, row.id));
  await audit(tx, { ...actor, action: "update", entity: "gst_annual_workpaper", entityId: row.id, before: { status: row.status }, after: { returnType, fy, status: "filed", arn: input.arn, filedOn: input.filedOn, evidenceFileIds: ids, filingMethod: "external_manual_record" } });
  return getAnnualWorkpaper(tx, returnType, fy);
}

export async function reopenAnnualWorkpaper(tx: Tx, actor: Actor, returnType: AnnualType, fy: number, reason: string) {
  if (!reason.trim()) throw badRequest("reason_required");
  const { row } = await annualState(tx, returnType, fy, true);
  if (!row) throw conflict("save_workpaper_first");
  await tx.update(tables.gstWorkpapers).set({ status: "prepared", figuresHash: null, reviewedBy: null, reviewedAt: null, arn: null, filedOn: null, filedBy: null, evidenceFileIds: [], notes: null, updatedAt: new Date() }).where(eq(tables.gstWorkpapers.id, row.id));
  await audit(tx, { ...actor, action: "update", entity: "gst_annual_workpaper", entityId: row.id,
    before: { status: row.status, arn: row.arn, filedOn: row.filedOn, filedBy: row.filedBy, evidenceFileIds: row.evidenceFileIds, reviewedBy: row.reviewedBy, figuresHash: row.figuresHash, recordedSnapshot: row.notes },
    after: { returnType, fy, status: "prepared", reason: reason.trim() } });
  return getAnnualWorkpaper(tx, returnType, fy);
}
