import { and, eq, inArray } from "drizzle-orm";
import { tables, type Tx } from "@varchasv/db";
import { dec, upcomingDeadlines, type Deadline, type DueRule } from "@varchasv/domain";
import { statutoryDues } from "./statutory.js";

/**
 * Statutory deadline reminders (CS-011). The due dates are data (statutory_due_rules, migration 0230), seeded with the standard dates and
 * marked unverified until the CA confirms them; @varchasv/domain works out the dates. They reach people through the dashboard alerts.
 */
const ORDER = ["gstr1", "gstr3b", "tds_deposit", "tds_return", "tcs_deposit", "tcs_return", "pf", "esi", "pt"];
const rank = (kind: string) => { const i = ORDER.indexOf(kind); return i < 0 ? ORDER.length : i; };

export async function dueRules(tx: Tx) {
  const rows = await tx.select().from(tables.statutoryDueRules);
  return rows.sort((a, b) => rank(a.kind) - rank(b.kind) || a.kind.localeCompare(b.kind));
}

export const asDueRule = (r: typeof tables.statutoryDueRules.$inferSelect): DueRule => ({
  kind: r.kind, label: r.label, frequency: r.frequency as DueRule["frequency"], monthsAfter: r.monthsAfter, dueDay: r.dueDay, overrides: r.overrides, remindDays: r.remindDays,
});

/** Every statutory deadline falling due within its reminder window (or the horizon asked for), with the rules and whether the CA has confirmed them. */
export async function statutoryCalendar(tx: Tx, today: string, horizonDays?: number) {
  const rules = await dueRules(tx);
  const deadlines = upcomingDeadlines(rules.map(asDueRule), today, horizonDays === undefined ? {} : { horizonDays });
  const byKind = new Map(rules.map((r) => [r.kind, r]));
  return {
    today,
    deadlines: deadlines.map((d) => ({ ...d, verified: byKind.get(d.kind)?.verified ?? false })),
    rules: rules.map((r) => ({ kind: r.kind, label: r.label, frequency: r.frequency, monthsAfter: r.monthsAfter, dueDay: r.dueDay, overrides: r.overrides,
      remindDays: r.remindDays, sourceNote: r.sourceNote, verified: r.verified })),
  };
}

const PAYROLL_KINDS: Record<string, string> = { pf: "pf", esi: "esi", pt: "pt", tds_deposit: "tds", tds_return: "tds" };
const quarterMonths = (period: string) => {
  const y = Number(period.slice(0, 4)), m = Number(period.slice(5, 7));
  return [m - 2, m - 1, m].map((x) => (x < 1 ? `${y - 1}-${String(x + 12).padStart(2, "0")}` : `${y}-${String(x).padStart(2, "0")}`));
};

const fyOf = (period: string) => {
  const y = Number(period.slice(0, 4)), start = Number(period.slice(5, 7)) >= 4 ? y : y - 1;
  return `${start}-${String((start + 1) % 100).padStart(2, "0")}`;
};

/**
 * Payroll deadlines (PF, ESI, PT, TDS deposit and the quarterly TDS return) that matter to this business: a monthly deposit only while the
 * finalised payroll for that month still owes something of that kind (statutoryDues), the quarterly return only when TDS was deducted in the
 * quarter. GST is handled, with the filing status, by the GST alerts.
 */
export async function payrollDeadlines(tx: Tx, companyId: string, today: string): Promise<Deadline[]> {
  const rules = (await dueRules(tx)).filter((r) => r.kind in PAYROLL_KINDS);
  const upcoming = upcomingDeadlines(rules.map(asDueRule), today);
  if (!upcoming.length) return [];
  const periods = [...new Set(upcoming.flatMap((d) => (d.kind === "tds_return" ? quarterMonths(d.period) : [d.period])))];
  const [run] = await tx.select({ id: tables.payrollRuns.id }).from(tables.payrollRuns)
    .where(and(eq(tables.payrollRuns.companyId, companyId), inArray(tables.payrollRuns.period, periods), inArray(tables.payrollRuns.status, ["finalized", "paid"]))).limit(1);
  if (!run) return [];
  const rows = (await Promise.all([...new Set(periods.map(fyOf))].map((fy) => statutoryDues(tx, fy, companyId)))).flatMap((r) => r.rows);
  const owing = new Set(rows.filter((r) => dec(r.balance).gt(0)).map((r) => `${r.kind}:${r.period}`));
  const deducted = new Set(rows.filter((r) => dec(r.due).gt(0)).map((r) => `${r.kind}:${r.period}`));
  return upcoming.filter((d) => d.kind === "tds_return"
    ? quarterMonths(d.period).some((p) => deducted.has(`tds:${p}`))
    : owing.has(`${PAYROLL_KINDS[d.kind]}:${d.period}`));
}
