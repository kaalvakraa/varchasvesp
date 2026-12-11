import { and, desc, eq } from "drizzle-orm";
import { tables, type Tx } from "@varchasv/db";
import { audit } from "../lib/audit.js";
import { badRequest, notFound } from "../lib/errors.js";
import { resolveCompany } from "./accounting.js";

/**
 * The personal-data breach register (DPDP Act 2023, CS-008; docs/dpdp-breach-process.md). One row per breach: when it was found, what
 * happened, which kinds of personal data, and when the Data Protection Board and the people affected were told. Rows are kept, never
 * deleted; each create and change is audited with the values before and after.
 */
interface Actor { tenantId: string; userId: string; ip?: string | undefined }

export const BREACH_DATA_CATEGORIES = ["contact_details", "identity_documents", "financial", "employment", "purchase_history", "credentials", "location", "other"] as const;

export interface BreachInput {
  detectedAt: Date;
  description: string;
  affectedCategories: string[];
  affectedCount?: number | null | undefined;
  reportedToBoardAt?: Date | null | undefined;
  principalsNotifiedAt?: Date | null | undefined;
}

function checkOrder(detectedAt: Date, reportedToBoardAt?: Date | null, principalsNotifiedAt?: Date | null) {
  if (reportedToBoardAt && reportedToBoardAt < detectedAt) throw badRequest("reported_before_detected");
  if (principalsNotifiedAt && principalsNotifiedAt < detectedAt) throw badRequest("notified_before_detected");
}

export async function listBreaches(tx: Tx) {
  const company = await resolveCompany(tx);
  const b = tables.personalDataBreaches;
  return tx.select().from(b).where(eq(b.companyId, company.id)).orderBy(desc(b.detectedAt), desc(b.createdAt)).limit(500);
}

export async function recordBreach(tx: Tx, actor: Actor, input: BreachInput) {
  const company = await resolveCompany(tx);
  checkOrder(input.detectedAt, input.reportedToBoardAt, input.principalsNotifiedAt);
  const [row] = await tx.insert(tables.personalDataBreaches).values({
    tenantId: actor.tenantId, companyId: company.id, detectedAt: input.detectedAt, description: input.description,
    affectedCategories: [...new Set(input.affectedCategories)], affectedCount: input.affectedCount ?? null,
    reportedToBoardAt: input.reportedToBoardAt ?? null, principalsNotifiedAt: input.principalsNotifiedAt ?? null, recordedBy: actor.userId,
  }).returning();
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "create", entity: "personal_data_breach", entityId: row!.id, after: row!, ip: actor.ip });
  return row!;
}

export async function updateBreach(tx: Tx, actor: Actor, id: string, input: Partial<BreachInput>) {
  const company = await resolveCompany(tx);
  const b = tables.personalDataBreaches;
  const [before] = await tx.select().from(b).where(and(eq(b.id, id), eq(b.companyId, company.id))).for("update");
  if (!before) throw notFound();
  const next = { ...before, ...Object.fromEntries(Object.entries(input).filter(([, v]) => v !== undefined)) } as typeof before;
  checkOrder(next.detectedAt, next.reportedToBoardAt, next.principalsNotifiedAt);
  const [row] = await tx.update(b).set({
    detectedAt: next.detectedAt, description: next.description, affectedCategories: [...new Set(next.affectedCategories)], affectedCount: next.affectedCount,
    reportedToBoardAt: next.reportedToBoardAt, principalsNotifiedAt: next.principalsNotifiedAt, updatedAt: new Date(),
  }).where(eq(b.id, id)).returning();
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "personal_data_breach", entityId: id, before, after: row!, ip: actor.ip });
  return row!;
}
