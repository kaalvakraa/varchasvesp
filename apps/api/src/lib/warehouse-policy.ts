import { and, eq, inArray, isNull } from "drizzle-orm";
import { tables, type Tx } from "@varchasv/db";
import { forbidden } from "./errors.js";

/** Resolve scope from membership inside the mutation, after document/default
 * warehouses are known. Never infer authorization from a request's warehouse list.
 */
export async function actorWarehouseScope(tx: Tx, actor: {userId: string}): Promise<string[] | null> {
  const [member] = await tx.select({scope: tables.memberships.warehouseScope, role: tables.roles.key}).from(tables.memberships)
    .innerJoin(tables.roles, eq(tables.roles.id, tables.memberships.roleId))
    .where(and(eq(tables.memberships.userId, actor.userId), eq(tables.memberships.status, "active")));
  if (!member) throw forbidden("not_a_member");
  return member.role === "owner" || !member.scope?.length ? null : member.scope;
}

export async function assertActorWarehouses(tx: Tx, actor: {userId: string}, warehouseIds: readonly string[]) {
  const scope = await actorWarehouseScope(tx, actor);
  if (scope && warehouseIds.some(id => !scope.includes(id))) throw forbidden("outside_store_scope");
}

/** The physical stores behind a job-work source remain its authority even when
 * several stores use the same worker's holding warehouse. */
export async function jobWorkOriginWarehouses(tx: Tx, sourceId: string) {
  const [source] = await tx.select().from(tables.jobWorkChallans).where(eq(tables.jobWorkChallans.id, sourceId));
  if (!source) return [];
  const originId = source.direction === "out" ? source.id : source.sentChallanId;
  if (!originId) return [];
  const rows = await tx.select({id: tables.warehouses.id}).from(tables.stockLedger)
    .innerJoin(tables.warehouses, eq(tables.warehouses.id, tables.stockLedger.warehouseId))
    .where(and(eq(tables.stockLedger.sourceType, "job_work"), inArray(tables.stockLedger.sourceId, [...new Set([originId, source.id])]), eq(tables.stockLedger.companyId, source.companyId),
      eq(tables.stockLedger.isReversal, false), isNull(tables.warehouses.jobWorkerId), eq(tables.warehouses.inTransit, false)));
  return [...new Set(rows.map(r => r.id))];
}

/** Only source-owned movements may use their internal holding place. Generic
 * stock entries retain the strict store scope, including for in-transit stores. */
export async function assertActorStockWarehouses(tx: Tx, actor: {userId: string}, companyId: string, sourceType: string, sourceId: string, warehouseIds: readonly string[]) {
  const scope = await actorWarehouseScope(tx, actor);
  if (!scope) return;
  const permitted = new Set(scope);
  if (["approval_memo", "approval_return", "approval_bill"].includes(sourceType)) {
    const [memo] = await tx.select().from(tables.approvalMemos).where(and(eq(tables.approvalMemos.id, sourceId), eq(tables.approvalMemos.companyId, companyId)));
    if (!memo || !scope.includes(memo.warehouseId)) throw forbidden("outside_store_scope");
    const [holding] = await tx.select({id: tables.warehouses.id}).from(tables.warehouses).where(and(eq(tables.warehouses.companyId, companyId),
      eq(tables.warehouses.name, "On approval"), eq(tables.warehouses.inTransit, true), isNull(tables.warehouses.jobWorkerId))).limit(1);
    if (holding) permitted.add(holding.id);
  } else if (sourceType === "job_work") {
    const [source] = await tx.select().from(tables.jobWorkChallans).where(and(eq(tables.jobWorkChallans.id, sourceId), eq(tables.jobWorkChallans.companyId, companyId)));
    if (!source) throw forbidden("outside_store_scope");
    const origins = await jobWorkOriginWarehouses(tx, source.id);
    const [holding] = await tx.select({id: tables.warehouses.id}).from(tables.warehouses)
      .where(and(eq(tables.warehouses.companyId, companyId), eq(tables.warehouses.jobWorkerId, source.jobWorkerId))).limit(1);
    if (holding) permitted.add(holding.id);
    // A newly created outward source has no ledger yet. Its supplied physical
    // stores must be in scope; receipts/cancellations use persisted origin facts.
    const physical = warehouseIds.filter(id => id !== holding?.id);
    if ((origins.length && origins.some(id => !scope.includes(id))) || (!origins.length && (source.direction !== "out" || !physical.length))) throw forbidden("outside_store_scope");
  }
  if (warehouseIds.some(id => !permitted.has(id))) throw forbidden("outside_store_scope");
}
