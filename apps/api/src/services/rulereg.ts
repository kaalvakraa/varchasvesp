import { and, desc, eq, gt, isNull, lte, or } from "drizzle-orm";
import { tables, type Tx } from "@varchasv/db";

/**
 * Compliance rule register resolver (ENG-01, docs/compliance/APPLICABILITY.md).
 *
 * Statutory rules (rates, slabs, thresholds) are effective-dated and append-only: the register holds one row per
 * (rule_id, version), and the rule "in force" at a date is the one whose [effective_from, effective_to) window
 * contains that date. Resolving at a PAST date reproduces that period's rule exactly, so re-running a closed
 * period gives its original figures (non-negotiable rule 3). The resolved rule carries its source citation and
 * status, so every figure derived from it is explainable (rule_id, source, effective date — rule 7).
 *
 * This is the foundation. Engines keep computing from their code constants until each is intentionally re-routed
 * onto the register (per gap, with a test proving byte-identical output); nothing here changes existing behaviour.
 */
export interface ResolvedRule {
  ruleId: string;
  version: number;
  jurisdiction: string;
  parameters: Record<string, unknown>;
  sourceCitation: string;
  effectiveFrom: string;
  status: string;
}

/**
 * The rule in force for `ruleId` in `jurisdiction` ("IN", or a state code) at `asOf` (YYYY-MM-DD). Returns null
 * when no version is in force then (e.g. a date before the rule's effective_from). Highest version wins if two
 * windows ever overlap.
 */
export async function resolveRule(tx: Tx, ruleId: string, asOf: string, jurisdiction = "IN"): Promise<ResolvedRule | null> {
  const rows = await tx
    .select()
    .from(tables.complianceRules)
    .where(
      and(
        eq(tables.complianceRules.ruleId, ruleId),
        eq(tables.complianceRules.jurisdiction, jurisdiction),
        lte(tables.complianceRules.effectiveFrom, asOf),
        or(isNull(tables.complianceRules.effectiveTo), gt(tables.complianceRules.effectiveTo, asOf)),
      ),
    )
    .orderBy(desc(tables.complianceRules.version))
    .limit(1);
  const row = rows[0];
  if (!row) return null;
  return {
    ruleId: row.ruleId,
    version: row.version,
    jurisdiction: row.jurisdiction,
    parameters: row.parameters,
    sourceCitation: row.sourceCitation,
    effectiveFrom: row.effectiveFrom,
    status: row.status,
  };
}

/** All versions of a rule, newest first — for a maintainer view / audit of the law's history. */
export async function ruleHistory(tx: Tx, ruleId: string, jurisdiction = "IN"): Promise<ResolvedRule[]> {
  const rows = await tx
    .select()
    .from(tables.complianceRules)
    .where(and(eq(tables.complianceRules.ruleId, ruleId), eq(tables.complianceRules.jurisdiction, jurisdiction)))
    .orderBy(desc(tables.complianceRules.version));
  return rows.map((row) => ({
    ruleId: row.ruleId,
    version: row.version,
    jurisdiction: row.jurisdiction,
    parameters: row.parameters,
    sourceCitation: row.sourceCitation,
    effectiveFrom: row.effectiveFrom,
    status: row.status,
  }));
}
