import {and, eq, sql} from "drizzle-orm";
import {tables, type Tx} from "@varchasv/db";
import {dec, money} from "@varchasv/domain";
import {audit} from "../lib/audit.js";
import {conflict, forbidden} from "../lib/errors.js";
import {accountBalances, assertMonthOpen, assertPeriodOpen, fiscalYearForDate, resolveCompany} from "./accounting.js";
import {dayBefore, stockValue} from "./inventory.js";

type Actor = {tenantId: string; userId: string; ip?: string | undefined};
type Policy = {id: string; basis: "ledger" | "register"; status: string; effectiveFrom: string; ledgerOpening: string | null; registerOpening: string | null; evidence: Record<string, unknown>; createdBy: string | null};

export async function stockPolicyHistory(tx: Tx, companyId: string): Promise<Policy[]> {
  return [...await tx.execute<Policy>(sql`select id,basis,status,effective_from::text as "effectiveFrom",ledger_opening::text as "ledgerOpening",register_opening::text as "registerOpening",evidence,created_by as "createdBy" from stock_reporting_policies where company_id=${companyId}::uuid order by effective_from,created_at`)];
}

export async function stockReportingPolicy(tx: Tx, companyId: string, asOf: string, validateBridge = true) {
  const history = await stockPolicyHistory(tx, companyId);
  const active = history.filter(p => p.basis === "register" && p.effectiveFrom <= asOf && ["automatic", "approved", "legacy_review"].includes(p.status));
  const adoption = active.find(p => p.status === "approved") ?? active[0];
  let bridgeChanged = false;
  if (adoption && ["approved", "automatic"].includes(adoption.status)) {
    const live = await bridge(tx, companyId, adoption.effectiveFrom);
    const mutableOpening = adoption.status === "automatic" && adoption.evidence.reason === "explicit_opening_bridge";
    bridgeChanged = live.ledgerOpening !== live.registerOpening || (!mutableOpening && (live.ledgerOpening !== adoption.ledgerOpening || live.registerOpening !== adoption.registerOpening));
    if (bridgeChanged && validateBridge) throw conflict("accounting_policy_bridge_changed");
  }
  return {basis: adoption ? "register" as const : "ledger" as const, effectiveFrom: adoption?.effectiveFrom ?? null,
    reviewRequired: bridgeChanged || adoption?.status === "legacy_review" || (!adoption && history.some(p => p.status === "review_required" && p.effectiveFrom <= asOf)), bridgeChanged, adoption};
}

async function bridge(tx: Tx, companyId: string, effectiveFrom: string) {
  const company = await resolveCompany(tx, companyId);
  const date = dayBefore(effectiveFrom);
  const rows = await accountBalances(tx, companyId, null, date);
  return {ledgerOpening: money(rows.filter(r => r.groupKey === "stock_in_hand").reduce((s,r) => s.plus(r.closing), dec(0))), registerOpening: money(await stockValue(tx, company, date))};
}

async function record(tx: Tx, actor: Actor, companyId: string, status: string, effectiveFrom: string, values: {ledgerOpening: string; registerOpening: string}, evidence: Record<string, unknown>) {
  const [row] = await tx.execute<{id: string}>(sql`insert into stock_reporting_policies(tenant_id,company_id,basis,status,effective_from,ledger_opening,register_opening,evidence,created_by)
    values(${actor.tenantId}::uuid,${companyId}::uuid,'register',${status},${effectiveFrom}::date,${values.ledgerOpening},${values.registerOpening},${JSON.stringify(evidence)}::jsonb,${actor.userId}::uuid) returning id`);
  await audit(tx, {tenantId: actor.tenantId, userId: actor.userId, action: "create", entity: "stock_reporting_policy", entityId: row!.id, after: {status,effectiveFrom,...values,evidence}, ip: actor.ip});
  return {id: row!.id, basis: "register", status, effectiveFrom, ...values, evidence};
}

/** The first movement can establish a zero bridge. Opening journals are checked
 * only after their explicit stock/GL opening synchronization has completed. */
export async function establishStockPolicy(tx: Tx, actor: Actor, companyId: string, sourceId: string, effectiveFrom: string, opening = false) {
  await tx.execute(sql`select pg_advisory_xact_lock(hashtextextended(${`${companyId}:stock-reporting-policy`},0))`);
  const history = await stockPolicyHistory(tx, companyId);
  if (history.some(p => p.basis === "register")) return;
  const [earlier] = await tx.execute<{present: boolean}>(sql`select exists(select 1 from stock_ledger where company_id=${companyId}::uuid and source_id<>${sourceId}::uuid) as present`);
  if (earlier?.present) return;
  const values = await bridge(tx, companyId, effectiveFrom);
  const equal = dec(values.ledgerOpening).eq(values.registerOpening);
  const automatic = equal && (opening || dec(values.ledgerOpening).isZero());
  await record(tx, actor, companyId, automatic ? "automatic" : "review_required", effectiveFrom, values,
    {sourceId, reason: opening ? "explicit_opening_bridge" : "first_movement_zero_bridge", equal, approval: automatic ? "mechanical_bridge" : "required"});
}

export async function stockPolicyReview(tx: Tx, companyId: string, effectiveFrom: string) {
  return {...await stockReportingPolicy(tx, companyId, effectiveFrom, false), reviewDate: effectiveFrom, ...await bridge(tx, companyId, effectiveFrom), history: await stockPolicyHistory(tx, companyId)};
}

export async function approveStockPolicy(tx: Tx, actor: Actor, companyId: string, effectiveFrom: string, reason: string) {
  const [member] = await tx.select({role: tables.roles.key, permissions: tables.roles.permissions, scope: tables.memberships.warehouseScope}).from(tables.memberships)
    .innerJoin(tables.roles, eq(tables.roles.id, tables.memberships.roleId)).where(and(eq(tables.memberships.userId, actor.userId), eq(tables.memberships.status, "active")));
  if (!member || (member.role !== "owner" && !member.permissions.includes("accounts.approve")) || (member.role !== "owner" && member.scope?.length)) throw forbidden("accounting_policy_approval_required");
  // Match closeMonth: company accounting boundary before policy and month locks.
  await tx.execute(sql`select pg_advisory_xact_lock(hashtextextended(${`${companyId}:accounting-boundary`},0))`);
  await tx.execute(sql`select pg_advisory_xact_lock(hashtextextended(${`${companyId}:stock-reporting-policy`},0))`);
  const company = await resolveCompany(tx, companyId);
  if (effectiveFrom < company.booksBeginOn) throw conflict("before_books_begin");
  await assertMonthOpen(tx, companyId, effectiveFrom);
  assertPeriodOpen(await fiscalYearForDate(tx, actor.tenantId, company, effectiveFrom), effectiveFrom);
  const history = await stockPolicyHistory(tx, companyId);
  if (history.some(p => ["automatic","approved"].includes(p.status))) throw conflict("accounting_policy_already_adopted");
  const legacy = history.find(p => p.status === "legacy_review");
  if (legacy && legacy.effectiveFrom !== effectiveFrom) throw conflict("accounting_policy_legacy_date_fixed");
  const values = await bridge(tx, companyId, effectiveFrom);
  if (!dec(values.ledgerOpening).eq(values.registerOpening)) throw conflict("accounting_policy_bridge_required");
  return record(tx, actor, companyId, "approved", effectiveFrom, values, {reason, approval: "accounts.approve", reviewedDate: dayBefore(effectiveFrom)});
}
