import { isReserved, parseCombo } from "./keys";
import { effectiveKeys, validateDefs, type BindingDef } from "./registry";

/**
 * A user's remapped keys. There is no per user settings store on the server (Settings, Preferences is company wide and needs
 * the settings.edit right), so they live in this browser's localStorage. Anything unreadable, reserved or unknown is dropped.
 */
export const OVERRIDES_KEY = "varchasv.shortcuts.v1";

export function sanitiseOverrides(raw: unknown, defs: BindingDef[]): Record<string, string[]> {
  const out: Record<string, string[]> = {};
  if (!raw || typeof raw !== "object") return out;
  for (const [id, value] of Object.entries(raw as Record<string, unknown>)) {
    const def = defs.find((d) => d.id === id);
    if (!def || def.fixed || def.widget || !Array.isArray(value)) continue;
    const combos = value.map((v) => (typeof v === "string" ? parseCombo(v) : null)).filter((c): c is string => !!c && !isReserved(c));
    if (combos.length) out[id] = [...new Set(combos)];
  }
  // A remap that would put two bindings on one key in one scope is not applied.
  const bad = new Set<string>();
  for (const id of Object.keys(out)) {
    if (validateDefs(defs, { ...out }).some((p) => p.startsWith(`${id} `) || p.includes(` and ${id} `))) bad.add(id);
  }
  for (const id of bad) delete out[id];
  return out;
}

export function loadOverrides(defs: BindingDef[]): Record<string, string[]> {
  try {
    const text = typeof localStorage === "undefined" ? null : localStorage.getItem(OVERRIDES_KEY);
    return text ? sanitiseOverrides(JSON.parse(text), defs) : {};
  } catch { return {}; }
}

export function saveOverrides(overrides: Record<string, string[]>): void {
  try {
    if (Object.keys(overrides).length) localStorage.setItem(OVERRIDES_KEY, JSON.stringify(overrides));
    else localStorage.removeItem(OVERRIDES_KEY);
  } catch { /* private window or blocked storage: the remap lasts for this visit only */ }
}

export { effectiveKeys };
