import { eq } from "drizzle-orm";
import { resolveApplicability, type Applicability, type EntityProfile } from "@varchasv/domain";
import { tables, type Tx } from "@varchasv/db";
import { audit } from "../lib/audit.js";
import { resolveCompany } from "./accounting.js";

/**
 * The firm's compliance profile (self-service setup) and the applicability it derives. The profile is the only
 * company-specific input; the applicability engine (@varchasv/domain) is a pure, universal function of it, so no
 * standard or filing is hard-coded per business. docs/compliance/APPLICABILITY.md.
 */
export type Actor = { tenantId: string; userId: string; ip: string | null };

const DEFAULT_PROFILE: EntityProfile = {
  constitution: "proprietorship",
  gstRegime: "regular",
  stateCodes: [],
  turnoverLastFy: 0,
  turnoverCurrentEst: 0,
  employeeCount: 0,
  networthClass: "smc",
  foreign: false,
};

export interface ProfileView extends EntityProfile {
  configured: boolean;
}

export async function getProfile(tx: Tx): Promise<ProfileView> {
  const company = await resolveCompany(tx);
  const [row] = await tx.select().from(tables.entityComplianceProfile).where(eq(tables.entityComplianceProfile.companyId, company.id));
  if (!row) return { ...DEFAULT_PROFILE, configured: false };
  return {
    constitution: row.constitution as EntityProfile["constitution"],
    sector: row.sector ?? undefined,
    gstRegime: row.gstRegime as EntityProfile["gstRegime"],
    stateCodes: row.stateCodes,
    turnoverLastFy: Number(row.turnoverLastFy),
    turnoverCurrentEst: Number(row.turnoverCurrentEst),
    employeeCount: row.employeeCount,
    networthClass: row.networthClass as EntityProfile["networthClass"],
    framework: (row.accountingFramework as EntityProfile["framework"]) ?? null,
    foreign: row.foreign,
    configured: true,
  };
}

export async function setProfile(tx: Tx, actor: Actor, input: EntityProfile & { effectiveFrom?: string | undefined }): Promise<ProfileView> {
  const company = await resolveCompany(tx);
  const values = {
    companyId: company.id,
    tenantId: actor.tenantId,
    constitution: input.constitution,
    sector: input.sector ?? null,
    gstRegime: input.gstRegime,
    stateCodes: input.stateCodes,
    turnoverLastFy: String(input.turnoverLastFy),
    turnoverCurrentEst: String(input.turnoverCurrentEst),
    employeeCount: input.employeeCount,
    networthClass: input.networthClass,
    accountingFramework: input.framework ?? null,
    foreign: input.foreign,
    effectiveFrom: input.effectiveFrom ?? null,
    updatedBy: actor.userId,
    updatedAt: new Date(),
  };
  await tx
    .insert(tables.entityComplianceProfile)
    .values(values)
    .onConflictDoUpdate({ target: tables.entityComplianceProfile.companyId, set: values });
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "entity_compliance_profile", entityId: company.id, after: { constitution: input.constitution, gstRegime: input.gstRegime, networthClass: input.networthClass, framework: input.framework ?? null }, ip: actor.ip });
  return getProfile(tx);
}

export async function getApplicability(tx: Tx, asOf?: string): Promise<{ profile: ProfileView; applicability: Applicability }> {
  const profile = await getProfile(tx);
  return { profile, applicability: resolveApplicability(profile, asOf) };
}
