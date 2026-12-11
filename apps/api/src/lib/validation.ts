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

/** Decimal places in a figure written as text, counting none for an integer and for anything unreadable. */
export function decimalPlaces(v: string): number {
  const dot = v.indexOf(".");
  return dot < 0 ? 0 : v.length - dot - 1;
}

/**
 * Whether the figure, as text or as a JSON number, keeps to `places` decimal places.
 *
 * Every amount, rate and quantity schema in the routes is a union of text matching a pattern and a plain
 * JSON number carrying only a bound. The pattern fixes the places; the bound does not, so a caller sending a
 * number skipped the rule and the database rounded the value with nothing said. Adding this to the union
 * puts both forms under one rule.
 */
export const withinPlaces = (places: number) => (v: string) => decimalPlaces(v) <= places;

/**
 * QA-D-009, QA-B-005: the number branch of a text-or-number union, held to the text branch's own pattern. The
 * number is written out as JavaScript writes it (1234.567 → "1234.567", 2.3 → "2.3", 1e-7 → "1e-7") and must
 * match, so a value is accepted or refused the same whichever JSON type carried it: places, half days, sign.
 */
export const numberMatching = (pattern: RegExp) => (n: number) => pattern.test(String(n));

/**
 * The most decimal places any figure in any route accepts. Checked against the route schemas: every pattern
 * is `\.\d{1,N}` with N of 2, 3 or 4, so a number with more places than this cannot be meant for any field
 * and is refused for every route at once (see the preValidation hook in app.ts). What a particular field
 * allows within this is its own schema's business, through `withinPlaces`.
 */
export const MAX_DECIMAL_PLACES = 4;

/**
 * Whether any JSON number inside a parsed body carries more than `max` decimal places. Iterative, like
 * `hasNul`, so a deeply nested body cannot exhaust the stack. Exponent forms (1e-7) count as over-precise
 * when they resolve to more places, and a number too large to write plainly is left to the field's own
 * bound. Strings are not examined: the schemas' own patterns have always covered those.
 */
export function hasOverPreciseNumber(root: unknown, max = MAX_DECIMAL_PLACES): boolean {
  const stack: unknown[] = [root];
  while (stack.length) {
    const v = stack.pop();
    if (typeof v === "number") {
      if (!Number.isFinite(v) || Number.isInteger(v)) continue;
      // toFixed keeps the plain form, so 1e-7 is measured as the 0.0000001 it stands for rather than
      // slipping through as the four characters "1e-7".
      if (decimalPlaces(v.toFixed(Math.min(20, max + 1)).replace(/0+$/, "")) > max) return true;
    } else if (Array.isArray(v)) stack.push(...v);
    else if (v && typeof v === "object" && Object.getPrototypeOf(v) === Object.prototype) stack.push(...Object.values(v));
  }
  return false;
}
