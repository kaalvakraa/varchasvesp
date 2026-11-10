/**
 * The preferences a business can set on the Settings screen, as one registry: the screen draws its controls from it, the server checks every value
 * against it, and the code that uses a preference reads it with its default. A preference appears here only when something in the product acts on it.
 */
export type PrefTab = "print" | "transaction";
export type PrefValue = boolean | string;
export interface PrefDef {
  key: string; tab: PrefTab; section: string;
  type: "bool" | "enum";
  default: PrefValue;
  options?: readonly string[];
}

export const ACCENTS = ["none", "navy", "teal", "green", "maroon", "purple", "orange"] as const;

export const PREFS: readonly PrefDef[] = [
  // Rules for documents.
  { key: "txn.blockNegativeStock", tab: "transaction", section: "stock", type: "bool", default: false },
  { key: "txn.roundOff", tab: "transaction", section: "totals", type: "bool", default: true },
  { key: "security.passcodeOnCancel", tab: "transaction", section: "security", type: "bool", default: false },
  // What the invoice shows at the top and the bottom.
  { key: "print.showCompany", tab: "print", section: "header", type: "bool", default: true },
  { key: "print.showAddress", tab: "print", section: "header", type: "bool", default: true },
  { key: "print.showGstin", tab: "print", section: "header", type: "bool", default: true },
  { key: "print.showPan", tab: "print", section: "header", type: "bool", default: true },
  { key: "print.showTaxSummary", tab: "print", section: "totals", type: "bool", default: true },
  { key: "print.showWords", tab: "print", section: "totals", type: "bool", default: true },
  { key: "print.showBank", tab: "print", section: "footer", type: "bool", default: true },
  { key: "print.showTerms", tab: "print", section: "footer", type: "bool", default: true },
  { key: "print.showSignatory", tab: "print", section: "footer", type: "bool", default: true },
  // The paper.
  { key: "print.paper", tab: "print", section: "paper", type: "enum", default: "A4", options: ["A4", "A5"] },
  { key: "print.orientation", tab: "print", section: "paper", type: "enum", default: "portrait", options: ["portrait", "landscape"] },
  { key: "print.accent", tab: "print", section: "paper", type: "enum", default: "none", options: ACCENTS },
];

const BY_KEY = new Map(PREFS.map((p) => [p.key, p]));

/** Keeps only known keys with a valid value, so nothing odd is stored. */
export function cleanPreferences(input: unknown): Record<string, PrefValue> {
  const out: Record<string, PrefValue> = {};
  if (!input || typeof input !== "object") return out;
  for (const [key, value] of Object.entries(input as Record<string, unknown>)) {
    const def = BY_KEY.get(key);
    if (!def) continue;
    if (def.type === "bool" && typeof value === "boolean") out[key] = value;
    if (def.type === "enum" && typeof value === "string" && def.options!.includes(value)) out[key] = value;
  }
  return out;
}

/** Every preference with its saved value, or its default where nothing is saved. */
export function resolvePreferences(saved: unknown): Record<string, PrefValue> {
  const clean = cleanPreferences(saved);
  return Object.fromEntries(PREFS.map((p) => [p.key, clean[p.key] ?? p.default]));
}

/** The colour an accent name stands for (the header band of a printed invoice); null for the plain black-and-white look. */
export const ACCENT_COLOURS: Record<string, string | null> = {
  none: null, navy: "#1f3a5f", teal: "#0f766e", green: "#2f7d32", maroon: "#7a1f2b", purple: "#5b3f9a", orange: "#c2570c",
};
