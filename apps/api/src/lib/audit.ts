import { tables, type Tx } from "@varchasv/db";
import { dec } from "@varchasv/domain";
import { requestContext } from "./requestcontext.js";

export interface AuditEntry {
  tenantId: string;
  userId: string | null;
  action: string; // "create" | "update" | "login" | ...
  entity: string; // "company" | "branch" | ...
  entityId?: string | null;
  before?: unknown;
  after?: unknown;
  ip?: string | null;
}

/** Write one audit row inside the caller's tenant transaction, so it commits or rolls back with the change. */
export async function audit(tx: Tx, e: AuditEntry) {
  await tx.insert(tables.auditLog).values({
    tenantId: e.tenantId,
    userId: e.userId,
    action: e.action,
    entity: e.entity,
    entityId: e.entityId ?? null,
    before: e.before ?? null,
    after: e.after ?? null,
    ip: e.ip ?? null,
    requestId: requestContext.getStore()?.requestId ?? null,
  });
}

const PLAIN_DECIMAL = /^-?\d+(\.\d+)?$/;
const LEADING_ZERO_INT = /^-?0\d/;

function sameAuditValue(a: unknown, b: unknown): boolean {
  if (Object.is(a, b)) return true;
  if ((typeof a === "string" || typeof a === "number") && (typeof b === "string" || typeof b === "number")) {
    const sa = String(a);
    const sb = String(b);
    if (PLAIN_DECIMAL.test(sa) && PLAIN_DECIMAL.test(sb) && !LEADING_ZERO_INT.test(sa) && !LEADING_ZERO_INT.test(sb)) {
      return dec(sa).eq(dec(sb));
    }
    return typeof a === typeof b && sa === sb;
  }
  if (Array.isArray(a) && Array.isArray(b)) {
    return a.length === b.length && a.every((item, i) => sameAuditValue(item, b[i]));
  }
  if (a && b && typeof a === "object" && typeof b === "object" && !Array.isArray(a) && !Array.isArray(b)) {
    if (a instanceof Date && b instanceof Date) return a.getTime() === b.getTime();
    const oa = a as Record<string, unknown>;
    const ob = b as Record<string, unknown>;
    const keysA = Object.keys(oa).filter((k) => oa[k] !== undefined);
    const keysB = Object.keys(ob).filter((k) => ob[k] !== undefined);
    if (keysA.length !== keysB.length) return false;
    return keysA.every((k) => Object.prototype.hasOwnProperty.call(ob, k) && sameAuditValue(oa[k], ob[k]));
  }
  return false;
}

/** Only the fields that changed, for compact before/after records. */
export function diff<T extends Record<string, unknown>>(before: T, patch: Partial<T>) {
  const b: Record<string, unknown> = {};
  const a: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(patch)) {
    if (v !== undefined && !sameAuditValue(before[k], v)) {
      b[k] = before[k];
      a[k] = v;
    }
  }
  return { before: b, after: a, changed: Object.keys(a).length > 0 };
}
