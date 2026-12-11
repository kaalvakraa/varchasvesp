import { and, asc, desc, eq } from "drizzle-orm";
import { tables, type Tx } from "@varchasv/db";
import { audit } from "../lib/audit.js";
import { conflict, notFound } from "../lib/errors.js";
import { resolveCompany } from "./accounting.js";
import { getProfile } from "./applicability.js";

/**
 * The register of contracts or arrangements with related parties (Companies Act 2013 s.189, Form MBP-4; CS-018). It applies to companies
 * only, so it opens when the compliance profile says the business is one. Entries are never deleted: removing one archives it, audited.
 */
interface Actor { tenantId: string; userId: string; ip?: string | undefined }

export const COMPANY_CONSTITUTIONS = ["private_ltd", "public_ltd", "opc", "section_8"] as const;

export interface ContractInput {
  partyName: string;
  relationship: string;
  contractDetails: string;
  contractDate: string;
  approvalDate?: string | null | undefined;
  boardMeetingRef?: string | null | undefined;
  amount?: string | null | undefined;
}

/** Whether the register applies: the business has said, in its compliance profile, that it is a company. */
export async function registerApplies(tx: Tx) {
  const profile = await getProfile(tx);
  return { applies: profile.configured && (COMPANY_CONSTITUTIONS as readonly string[]).includes(profile.constitution), constitution: profile.configured ? profile.constitution : null };
}

async function requireCompany(tx: Tx) {
  if (!(await registerApplies(tx)).applies) throw conflict("not_a_company");
}

export async function listContracts(tx: Tx, includeArchived = false) {
  const company = await resolveCompany(tx);
  const r = tables.relatedPartyContracts;
  const rows = await tx.select().from(r).where(and(eq(r.companyId, company.id), includeArchived ? undefined : eq(r.archived, false)))
    .orderBy(desc(r.contractDate), asc(r.partyName)).limit(1000);
  return { ...(await registerApplies(tx)), rows };
}

export async function getContract(tx: Tx, id: string) {
  const company = await resolveCompany(tx);
  const r = tables.relatedPartyContracts;
  const [row] = await tx.select().from(r).where(and(eq(r.id, id), eq(r.companyId, company.id)));
  if (!row) throw notFound();
  return row;
}

export async function createContract(tx: Tx, actor: Actor, input: ContractInput) {
  await requireCompany(tx);
  const company = await resolveCompany(tx);
  const [row] = await tx.insert(tables.relatedPartyContracts).values({
    tenantId: actor.tenantId, companyId: company.id, partyName: input.partyName, relationship: input.relationship, contractDetails: input.contractDetails,
    contractDate: input.contractDate, approvalDate: input.approvalDate ?? null, boardMeetingRef: input.boardMeetingRef ?? null, amount: input.amount ?? null, createdBy: actor.userId,
  }).returning();
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "create", entity: "related_party_contract", entityId: row!.id, after: row!, ip: actor.ip });
  return row!;
}

export async function updateContract(tx: Tx, actor: Actor, id: string, input: Partial<ContractInput> & { archived?: boolean | undefined }) {
  await requireCompany(tx);
  const before = await getContract(tx, id);
  const set = Object.fromEntries(Object.entries(input).filter(([, v]) => v !== undefined));
  const [row] = await tx.update(tables.relatedPartyContracts).set({ ...set, updatedAt: new Date() }).where(eq(tables.relatedPartyContracts.id, id)).returning();
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: input.archived === true && !before.archived ? "archive" : "update",
    entity: "related_party_contract", entityId: id, before, after: row!, ip: actor.ip });
  return row!;
}

/** Removing an entry from the register keeps it, archived, for the record. */
export const archiveContract = (tx: Tx, actor: Actor, id: string) => updateContract(tx, actor, id, { archived: true });
