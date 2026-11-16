/**
 * One list of checks that ask "do the records agree with each other?". A check reads the books and returns the rows that disagree;
 * it never changes anything. The same registry feeds the integrity page, the month-end checklist and the nightly run, so a check
 * is written once and each screen decides how to show it.
 */
export type CheckSeverity = "error" | "warn";
export type CheckGroup = "books" | "documents" | "reconcile" | "cutoff" | "supply";

export interface CheckItem { ref: string; detail: string; amount?: string }

/** What a check finds. `count` is the full number of disagreements (the list may be longer than what is shown). */
export interface CheckOutcome {
  items: CheckItem[];
  count?: number;
  /** The size of the difference where there is one (rupees, or a count for record checks). */
  difference?: string | null;
  amount?: string | null;
}

export interface Check<C> {
  key: string;
  severity: CheckSeverity;
  group: CheckGroup;
  run(ctx: C): Promise<CheckOutcome>;
}

export interface CheckResult {
  key: string;
  severity: CheckSeverity;
  group: CheckGroup;
  ok: boolean;
  difference: string | null;
  count: number;
  amount: string | null;
  items: CheckItem[];
}

/** A check that lists the offending rows. */
export function rowsOutcome(items: CheckItem[], difference: string | null = null): CheckOutcome {
  return { items, count: items.length, difference: items.length ? difference ?? String(items.length) : null };
}

/** A check that compares two totals: `diff` is a decimal-safe string or null when they agree. */
export function compareOutcome(diff: string | null, items: CheckItem[] = []): CheckOutcome {
  return { items: diff === null ? [] : items, count: diff === null ? 0 : 1, difference: diff };
}

export function defineCheck<C>(key: string, severity: CheckSeverity, group: CheckGroup, run: (ctx: C) => Promise<CheckOutcome>): Check<C> {
  return { key, severity, group, run };
}

export interface RunOptions { limit?: number; only?: readonly string[] }

/** Runs the checks one after another (they share one database connection) and returns them in registry order. */
export async function runChecks<C>(checks: readonly Check<C>[], ctx: C, opts: RunOptions = {}): Promise<CheckResult[]> {
  const limit = opts.limit ?? 20;
  const out: CheckResult[] = [];
  for (const c of checks) {
    if (opts.only && !opts.only.includes(c.key)) continue;
    const r = await c.run(ctx);
    const count = r.count ?? r.items.length;
    out.push({ key: c.key, severity: c.severity, group: c.group, ok: count === 0, difference: r.difference ?? null, count, amount: r.amount ?? null, items: r.items.slice(0, limit) });
  }
  return out;
}

/** True when nothing that is an error fails. Warnings are worth a look but do not make the books wrong. */
export const checksOk = (results: readonly Pick<CheckResult, "ok" | "severity">[]) => results.every((c) => c.ok || c.severity === "warn");

/** Keys that appear twice would make a run ambiguous; the registry is built once at start-up, so fail loudly there. */
export function assertUniqueKeys(checks: readonly { key: string }[]) {
  const seen = new Set<string>();
  for (const c of checks) {
    if (seen.has(c.key)) throw new Error(`duplicate check key: ${c.key}`);
    seen.add(c.key);
  }
}
