import { comboParts, eventToCombo, isEditableTarget, isNativeTextCombo, isPrintableSingle, isReserved, shouldIgnoreEvent, type KeyEventLike } from "./keys";

/**
 * The shortcut registry: one table of what every key means (the catalogue), one list of what is currently listening (the
 * registrations), and one resolver that picks the right listener for a key press.
 *
 * Scopes, outer to inner: global < module < screen < modal. When two listeners want the same key, the innermost scope
 * wins; inside one scope the one registered last wins. A listener may return `false` to say "not mine" and the next one
 * is tried, which is how Esc backs out one layer at a time (picker, dialog, form, list, parent).
 * A modal scope can also trap: while one is open only modal listeners and bindings marked `trapExempt` (Esc, lock) fire.
 */

export type ScopeLevel = "global" | "module" | "screen" | "modal";
export const SCOPE_RANK: Record<ScopeLevel, number> = { global: 0, module: 1, screen: 2, modal: 3 };

export interface BindingDef {
  /** Stable id, dotted: "global.goto", "doc.save". Used by components to attach a handler and by users to remap. */
  id: string;
  /** Canonical combos. The first is the default, the rest are alternates. */
  keys: string[];
  scope: ScopeLevel;
  /** Which screen or area the scope belongs to ("global", "pos", "document", "list", "tabs"). Duplicates are checked within it. */
  scopeName: string;
  group: string;
  label: string;
  description?: string;
  /** Fire while focus is in a text box. Default: true, except for a single printable key and for the Ctrl combos text boxes use. */
  allowInInput?: boolean;
  /** Default true. */
  preventDefault?: boolean;
  /** Default false: a held key never repeats the action. */
  allowRepeat?: boolean;
  destructive?: boolean;
  /** Fires even while a trapping modal is open (Esc, lock, the Go To toggle). */
  trapExempt?: boolean;
  /** The right a user needs, shown in docs. The screen only registers the handler when the user has it. */
  permission?: string;
  /** Handled inside a control (arrow keys in a list, Esc in a chart). Documented and listed in help, never dispatched. */
  widget?: boolean;
  /** Not remappable (a control's own keys, or Esc). */
  fixed?: boolean;
  note?: string;
}

/** A listener returns false when it did not handle the key, so a wider scope can. */
export type ShortcutHandler = (e: KeyboardEvent) => void | boolean;

export interface Registration {
  id: string;
  handler: ShortcutHandler;
  enabled?: () => boolean;
  seq: number;
  /** Breaks a tie inside one scope before "registered last wins". A fallback that must lose to the real handler uses a negative value. */
  priority: number;
}

export function effectiveKeys(def: BindingDef, overrides: Record<string, string[]>): string[] {
  return overrides[def.id] ?? def.keys;
}

export function allowsInput(def: BindingDef, combo: string): boolean {
  if (def.allowInInput !== undefined) return def.allowInInput;
  return !(isPrintableSingle(combo) || isNativeTextCombo(combo));
}

export class ShortcutStore {
  private defs = new Map<string, BindingDef>();
  private regs: Registration[] = [];
  private seq = 0;
  private traps = 0;
  overrides: Record<string, string[]> = {};

  constructor(defs: BindingDef[] = []) {
    this.setDefs(defs);
  }

  setDefs(defs: BindingDef[]) {
    this.defs = new Map(defs.map((d) => [d.id, d]));
  }
  def(id: string): BindingDef | undefined {
    return this.defs.get(id);
  }
  allDefs(): BindingDef[] {
    return [...this.defs.values()];
  }
  setOverrides(o: Record<string, string[]>) {
    this.overrides = o;
    this.version += 1;
    for (const fn of this.listeners) fn();
  }

  private listeners = new Set<() => void>();
  private version = 0;
  /** For useSyncExternalStore: hints re-read the keys when the user remaps one. */
  subscribe = (fn: () => void): (() => void) => { this.listeners.add(fn); return () => { this.listeners.delete(fn); }; };
  getVersion = (): number => this.version;

  /** Attaches a listener to a catalogue id. Returns the function that removes it. */
  register(id: string, handler: ShortcutHandler, opts: { enabled?: () => boolean; priority?: number } = {}): () => void {
    const reg: Registration = { id, handler, seq: ++this.seq, priority: opts.priority ?? 0, ...(opts.enabled ? { enabled: opts.enabled } : {}) };
    this.regs.push(reg);
    return () => { this.regs = this.regs.filter((r) => r !== reg); };
  }

  /** Marks a trapping modal as open. Returns the function that marks it closed. */
  trap(): () => void {
    this.traps += 1;
    let done = false;
    return () => { if (!done) { done = true; this.traps -= 1; } };
  }
  get trapped(): boolean {
    return this.traps > 0;
  }
  get registrationCount(): number {
    return this.regs.length;
  }

  private captureFn: ((combo: string | null, e: KeyEventLike) => boolean) | null = null;
  /** While set, every key press goes to this first (the remap screen listening for the new key). Return true to consume the press. */
  setCapture(fn: ((combo: string | null, e: KeyEventLike) => boolean) | null) { this.captureFn = fn; }
  /** Ids that have a listener right now and are enabled: what is "on this screen". */
  activeIds(): Set<string> {
    const ids = new Set<string>();
    for (const r of this.regs) if (!r.enabled || r.enabled()) ids.add(r.id);
    return ids;
  }

  /** Listeners that answer to this combo, best first. Pure apart from `enabled()` calls. */
  candidates(combo: string): { reg: Registration; def: BindingDef }[] {
    const out: { reg: Registration; def: BindingDef }[] = [];
    for (const reg of this.regs) {
      const def = this.defs.get(reg.id);
      if (!def || def.widget) continue;
      if (!effectiveKeys(def, this.overrides).includes(combo)) continue;
      if (reg.enabled && !reg.enabled()) continue;
      if (this.trapped && def.scope !== "modal" && !def.trapExempt) continue;
      out.push({ reg, def });
    }
    return out.sort((a, b) => SCOPE_RANK[b.def.scope] - SCOPE_RANK[a.def.scope] || b.reg.priority - a.reg.priority || b.reg.seq - a.reg.seq);
  }

  /**
   * Handles one key press. Returns true when a listener took it (the event is then stopped).
   * `preventDefault` and `stopPropagation` are called only after a listener actually ran and did not decline.
   */
  dispatch(e: KeyboardEvent | (KeyEventLike & { target?: unknown; preventDefault: () => void; stopPropagation: () => void }), metaAsCtrl: boolean): boolean {
    const ev = e as KeyEventLike & { target?: unknown; preventDefault: () => void; stopPropagation: () => void };
    if (shouldIgnoreEvent(ev, ev.target)) return false;
    const combo = eventToCombo(ev, metaAsCtrl);
    if (this.captureFn && this.captureFn(combo, ev)) { ev.preventDefault(); ev.stopPropagation(); return true; }
    if (!combo) return false;
    const editable = isEditableTarget(ev.target);
    for (const { reg, def } of this.candidates(combo)) {
      if (editable && !allowsInput(def, combo)) continue;
      if (ev.repeat && !def.allowRepeat) {
        // A held key never repeats the action, and the browser must not act on it either.
        if (def.preventDefault !== false) { ev.preventDefault(); ev.stopPropagation(); }
        return true;
      }
      const result = reg.handler(ev as KeyboardEvent);
      if (result === false) continue;
      if (def.preventDefault !== false) ev.preventDefault();
      ev.stopPropagation();
      return true;
    }
    return false;
  }
}

/** Problems in a set of definitions: the same combo twice in one scope, a reserved key, an unreadable key. Used by tests and by the remap screen. */
export function validateDefs(defs: BindingDef[], overrides: Record<string, string[]> = {}): string[] {
  const problems: string[] = [];
  const seen = new Map<string, string>();
  const ids = new Set<string>();
  for (const d of defs) {
    if (ids.has(d.id)) problems.push(`Duplicate id ${d.id}`);
    ids.add(d.id);
    if (!d.keys.length && !d.widget) problems.push(`${d.id} has no keys`);
    for (const combo of effectiveKeys(d, overrides)) {
      if (isReserved(combo)) problems.push(`${d.id} uses reserved key ${combo}`);
      if (!comboParts(combo).main) problems.push(`${d.id} has an unreadable key`);
      const slot = `${d.scopeName}|${combo}`;
      const other = seen.get(slot);
      if (other && other !== d.id) problems.push(`${d.id} and ${other} both use ${combo} in scope ${d.scopeName}`);
      seen.set(slot, d.id);
    }
  }
  return problems;
}

/** Ids that would collide with `combo` if `id` took it: the same scope name, or a parent scope the binding inherits from. */
export function conflictsFor(defs: BindingDef[], id: string, combo: string, overrides: Record<string, string[]>): BindingDef[] {
  const mine = defs.find((d) => d.id === id);
  if (!mine) return [];
  return defs.filter((d) => d.id !== id && !d.widget && effectiveKeys(d, overrides).includes(combo)
    && (d.scopeName === mine.scopeName || SCOPE_RANK[d.scope] < SCOPE_RANK[mine.scope]));
}
