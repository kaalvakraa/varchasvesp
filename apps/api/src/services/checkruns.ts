import { desc, eq, sql } from "drizzle-orm";
import { tables, withTenant, type Db, type Tx } from "@varchasv/db";
import { businessDate, checksOk, runChecks, type CheckGroup, type CheckResult } from "@varchasv/domain";
import { resolveCompany } from "./accounting.js";
import { ALL_CHECKS, checkContext } from "./checks.js";

const KEEP_ITEMS = 5;
/** A business that has had a run in this many hours is not run again by the nightly pass. */
const NIGHTLY_GAP_HOURS = 20;

/** Runs every check (or one group) as of a date. Reads only. */
export async function runAllChecks(tx: Tx, asOf = businessDate(), group?: CheckGroup) {
  const ctx = await checkContext(tx, asOf);
  const set = group ? ALL_CHECKS.filter((c) => c.group === group) : ALL_CHECKS;
  const checks = await runChecks(set, ctx, { limit: 20 });
  return { asOf, ok: checksOk(checks), checks };
}

const compact = (c: CheckResult) => ({ key: c.key, severity: c.severity, group: c.group, ok: c.ok, count: c.count, difference: c.difference, items: c.items.slice(0, KEEP_ITEMS) });

/** Runs everything and keeps the outcome, so a business can see whether things are getting better or worse. */
export async function saveCheckRun(tx: Tx, tenantId: string, source: "nightly" | "manual", asOf = businessDate()) {
  const ctx = await checkContext(tx, asOf);
  const checks = await runChecks(ALL_CHECKS, ctx, { limit: KEEP_ITEMS });
  const failing = checks.filter((c) => !c.ok);
  const [row] = await tx.insert(tables.checkRuns).values({
    tenantId, companyId: ctx.companyId, asOf, source, checks: checks.length, failing: failing.length, errors: failing.filter((c) => c.severity === "error").length, results: checks.map(compact),
  }).returning();
  return { id: row!.id, ranAt: row!.ranAt, asOf, source, checks: row!.checks, failing: row!.failing, errors: row!.errors };
}

/** The recent runs, newest first, with how many checks failed in each. */
export async function recentCheckRuns(tx: Tx, limit = 30) {
  const rows = await tx.select({
    id: tables.checkRuns.id, ranAt: tables.checkRuns.ranAt, asOf: tables.checkRuns.asOf, source: tables.checkRuns.source,
    checks: tables.checkRuns.checks, failing: tables.checkRuns.failing, errors: tables.checkRuns.errors,
  }).from(tables.checkRuns).orderBy(desc(tables.checkRuns.ranAt)).limit(Math.min(Math.max(limit, 1), 100));
  return rows;
}

/** One run with the rows it found, for looking back at what was wrong on a day. */
export async function checkRunDetail(tx: Tx, id: string) {
  const [row] = await tx.select().from(tables.checkRuns).where(eq(tables.checkRuns.id, id));
  return row ?? null;
}

/** Called by the scheduler: runs the checks for each business that has not had a run lately. One business failing does not stop the others. */
export async function runDueChecks(db: Db, now = new Date(), onlyTenantId?: string) {
  const since = new Date(now.getTime() - NIGHTLY_GAP_HOURS * 3_600_000).toISOString();
  const due = await db.execute<{ tenant_id: string }>(sql`select tenant_id from tenants_due_checks(${since}::timestamptz, ${onlyTenantId ?? null}::uuid)`);
  let done = 0;
  for (const { tenant_id } of due) {
    try {
      await withTenant(db, tenant_id, (tx) => saveCheckRun(tx, tenant_id, "nightly", businessDate(now)));
      done += 1;
    } catch {
      // Kept as a failed run: the owner sees it on the checks page, and the business is not tried again until tomorrow.
      try { await withTenant(db, tenant_id, (tx) => saveFailedRun(tx, tenant_id, businessDate(now))); } catch { /* nothing more can be done from here */ }
    }
  }
  return done;
}

export async function saveFailedRun(tx: Tx, tenantId: string, asOf: string) {
  const company = await resolveCompany(tx);
  await tx.insert(tables.checkRuns).values({
    tenantId, companyId: company.id, asOf, source: "nightly", checks: 0, failing: 1, errors: 1,
    results: [{ key: "run", severity: "error", group: "books", ok: false, count: 1, difference: null, items: [{ ref: "checks", detail: "The checks could not be run for this business" }] }],
  });
}
