/**
 * Statutory due dates worked out from rules held as data (CS-011; table statutory_due_rules, migration 0230). The rules are
 * the standard dates as seeded and the CA must confirm them; this module only does the calendar arithmetic. Pure, no I/O.
 *
 * A period is the month ("YYYY-MM") the liability belongs to; for a quarterly rule it is the quarter's last month.
 * Due month = period month + monthsAfter; due day = dueDay, or the last day of the due month when that is shorter.
 * An override for the period's month ("01".."12") replaces monthsAfter and/or dueDay (March TDS, the Q4 TDS return).
 */
export interface DueRule {
  kind: string;
  label: string;
  frequency: "monthly" | "quarterly";
  monthsAfter: number;
  dueDay: number;
  overrides: Record<string, { monthsAfter?: number | undefined; dueDay?: number | undefined }>;
  remindDays: number;
}

export interface Deadline { kind: string; label: string; period: string; dueOn: string; daysLeft: number }

const PERIOD = /^(\d{4})-(0[1-9]|1[0-2])$/;
const pad = (n: number) => String(n).padStart(2, "0");

/** The due date ("YYYY-MM-DD") for one period, or null when the rule has nothing due for it (a quarterly rule outside a quarter end). */
export function statutoryDueDate(rule: DueRule, period: string): string | null {
  const m = PERIOD.exec(period);
  if (!m) throw new Error(`invalid period: ${period}`);
  const year = Number(m[1]), month = Number(m[2]);
  if (rule.frequency === "quarterly" && month % 3 !== 0) return null;
  const o = rule.overrides[m[2]!] ?? {};
  const after = o.monthsAfter ?? rule.monthsAfter;
  const day = o.dueDay ?? rule.dueDay;
  const index = year * 12 + (month - 1) + after;
  const dueYear = Math.floor(index / 12), dueMonth = (index % 12) + 1;
  const last = new Date(Date.UTC(dueYear, dueMonth, 0)).getUTCDate();
  return `${dueYear}-${pad(dueMonth)}-${pad(Math.min(day, last))}`;
}

const dayNumber = (iso: string) => Date.parse(`${iso}T00:00:00Z`) / 86_400_000;

/**
 * What falls due from today up to each rule's reminder window (or a common horizon), soonest first. Past dates are left out: whether a past
 * deadline was met is for the screen that knows what was filed or paid. Periods up to a year back are considered, which covers every rule.
 */
export function upcomingDeadlines(rules: readonly DueRule[], today: string, options: { horizonDays?: number } = {}): Deadline[] {
  const t = PERIOD.exec(today.slice(0, 7));
  if (!t || !/^\d{4}-\d{2}-\d{2}$/.test(today)) throw new Error(`invalid date: ${today}`);
  const current = Number(t[1]) * 12 + Number(t[2]) - 1;
  const out: (Deadline & { order: number })[] = [];
  rules.forEach((rule, order) => {
    const horizon = options.horizonDays ?? rule.remindDays;
    for (let i = current - 12; i <= current; i++) {
      const period = `${Math.floor(i / 12)}-${pad((i % 12) + 1)}`;
      const dueOn = statutoryDueDate(rule, period);
      if (!dueOn) continue;
      const daysLeft = dayNumber(dueOn) - dayNumber(today);
      if (daysLeft >= 0 && daysLeft <= horizon) out.push({ kind: rule.kind, label: rule.label, period, dueOn, daysLeft, order });
    }
  });
  return out.sort((a, b) => a.dueOn.localeCompare(b.dueOn) || a.order - b.order).map(({ order: _o, ...d }) => d);
}
