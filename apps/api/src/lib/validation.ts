import { z } from "zod";

const ISO_DAY = /^(\d{4})-(\d{2})-(\d{2})$/;

/**
 * Whether the text is a day that exists on the calendar, in a range the database and the fiscal-year rules can represent (1900 to 9999).
 * A pattern alone lets 2026-02-30 and 2026-13-01 through to the database, where the cast fails and the caller gets a server error instead of a reason.
 */
export function isCalendarDate(v: string): boolean {
  const m = ISO_DAY.exec(v);
  if (!m) return false;
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  if (y < 1900 || mo < 1 || mo > 12 || d < 1) return false;
  const daysInMonth = [31, (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0 ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][mo - 1]!;
  return d <= daysInMonth;
}

/** Whether any text inside a parsed query or JSON body holds a NUL character. Iterative, so a deeply nested body cannot exhaust the stack. */
export function hasNul(root: unknown): boolean {
  const stack: unknown[] = [root];
  while (stack.length) {
    const v = stack.pop();
    if (typeof v === "string") { if (v.includes("\u0000")) return true; }
    else if (Array.isArray(v)) stack.push(...v);
    else if (v && typeof v === "object" && Object.getPrototypeOf(v) === Object.prototype) {
      for (const [k, x] of Object.entries(v)) { if (k.includes("\u0000")) return true; stack.push(x); }
    }
  }
  return false;
}

/** A YYYY-MM-DD day that exists. Error message "invalid_date" matches what every route already reports. */
export const calendarDate = () => z.string().regex(ISO_DAY, "invalid_date").refine(isCalendarDate, "invalid_date");
