/**
 * CS-004: one audit entry as field-by-field changes, the old value beside the new one. The API stores only what
 * changed (`diff` in apps/api/src/lib/audit.ts), so every field present on either side is shown. A created
 * record has no old side and a deleted one has no new side; that side is left out rather than shown as empty.
 */
export interface AuditChange { field: string; from?: string; to?: string }

const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);
const text = (v: unknown) => (typeof v === "string" ? v : JSON.stringify(v));

export function auditChanges(before: unknown, after: unknown): AuditChange[] {
  const b = isRecord(before) ? before : null;
  const a = isRecord(after) ? after : null;
  const fields = [...new Set([...Object.keys(a ?? {}), ...Object.keys(b ?? {})])];
  return fields.map((field) => ({
    field,
    ...(b && field in b ? { from: text(b[field]) } : {}),
    ...(a && field in a ? { to: text(a[field]) } : {}),
  }));
}
