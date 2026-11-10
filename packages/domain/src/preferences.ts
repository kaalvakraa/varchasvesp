/**
 * The preferences a business can set on the Settings screen, as one registry: the screen draws its controls from it, the server checks every value
 * against it, and the code that uses a preference reads it with its default. A preference appears here only when something in the product acts on it.
 */
export type PrefTab = "print" | "transaction" | "general" | "thermal";
export type PrefValue = boolean | string;
export interface PrefDef {
  key: string; tab: PrefTab; section: string;
  type: "bool" | "enum";
  default: PrefValue;
  options?: readonly string[];
}

export const ACCENTS = ["none", "navy", "teal", "green", "maroon", "purple", "orange"] as const;

export const PREFS: readonly PrefDef[] = [
  // How amounts are written on printed documents and in report lists.
  { key: "general.amountDecimals", tab: "general", section: "amounts", type: "enum", default: "2", options: ["0", "1", "2", "3", "4"] },
  // The counter receipt on a thermal roll.
  { key: "thermal.paper", tab: "thermal", section: "roll", type: "enum", default: "80", options: ["80", "58"] },
  { key: "thermal.theme", tab: "thermal", section: "roll", type: "enum", default: "classic", options: ["classic", "compact", "detailed"] },
  { key: "thermal.extraLines", tab: "thermal", section: "roll", type: "enum", default: "0", options: ["0", "1", "2", "3", "5"] },
  { key: "thermal.showGstin", tab: "thermal", section: "receipt", type: "bool", default: true },
  { key: "thermal.showCustomer", tab: "thermal", section: "receipt", type: "bool", default: true },
  { key: "thermal.showTaxTable", tab: "thermal", section: "receipt", type: "bool", default: true },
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
  { key: "print.theme", tab: "print", section: "paper", type: "enum", default: "classic", options: ["classic", "clean"] },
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
