export type SavedWarning = { code: string; lineNo?: number };

/** Read the `w` link parameter a purchase form adds after a save: a JSON list of { code, lineNo }. Anything else is ignored. */
export function parseSavedWarnings(w: string | undefined): SavedWarning[] {
  if (!w) return [];
  try {
    const parsed: unknown = JSON.parse(w);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((x): x is SavedWarning => typeof x?.code === "string" && /^[a-z_]{1,40}$/.test(x.code))
      .map((x) => ({ code: x.code, ...(Number.isInteger(x.lineNo) && x.lineNo! > 0 && x.lineNo! < 1000 ? { lineNo: x.lineNo } : {}) })).slice(0, 20);
  } catch { return []; }
}
