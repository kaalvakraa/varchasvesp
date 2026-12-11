/**
 * One CSV cell, quoted as CSV requires. A text cell a spreadsheet would run as a formula (`=`, `+`, `-`, `@`, a tab or a carriage
 * return) is prefixed with an apostrophe first, so a name or a narration typed by a person cannot execute when the file is opened
 * (OWASP CSV injection). Numbers are left alone: `-500` is a figure, not a formula.
 */
export function csvCell(c: string | number | null | undefined) {
  const s = String(c ?? "");
  const safe = typeof c === "string" && /^[=+\-@\t\r]/.test(s) ? `'${s}` : s;
  return /[",\n]/.test(safe) ? `"${safe.replaceAll('"', '""')}"` : safe;
}

/** A line of CSV. */
export const csvLine = (cells: (string | number | null | undefined)[]) => cells.map(csvCell).join(",");
