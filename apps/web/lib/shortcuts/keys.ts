/**
 * Key normalisation for the shortcut system.
 *
 * Choice: letters, digits and punctuation are matched by `e.code` (the physical key: KeyL, Digit2, Slash), never by `e.key`.
 * On macOS the Option key changes `e.key` (Option+G types a different character) and on other keyboard layouts the same
 * physical key types different letters, so `e.key` makes Alt and Ctrl+Alt combos unreliable. Named keys (Enter, Escape,
 * F1 to F12, arrows, PageUp and so on) are the same on every layout and are matched by `e.key`.
 *
 * A combo is a canonical string: modifiers in the fixed order Ctrl, Alt, Shift, Meta, then the main key, joined by "+".
 * Examples: "F8", "Ctrl+Enter", "Ctrl+Alt+KeyL", "Alt+Digit2", "Shift+Slash".
 */

export interface KeyEventLike {
  code: string;
  key: string;
  ctrlKey: boolean;
  altKey: boolean;
  shiftKey: boolean;
  metaKey: boolean;
  repeat?: boolean;
  isComposing?: boolean;
  keyCode?: number;
  getModifierState?: (k: string) => boolean;
}

export type Platform = "mac" | "other";

const NAMED = new Set([
  "Enter", "Escape", "Delete", "Backspace", "Tab", "Insert", "Home", "End", "PageUp", "PageDown", "ContextMenu",
  "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "F1", "F2", "F3", "F4", "F5", "F6", "F7", "F8", "F9", "F10", "F11", "F12",
]);
const PUNCTUATION = new Set(["Slash", "Backslash", "Equal", "Minus", "Period", "Comma", "Semicolon", "Quote", "Backquote", "BracketLeft", "BracketRight"]);
const MODIFIER_KEYS = new Set(["Control", "Alt", "Shift", "Meta", "AltGraph", "OS"]);

/** The main key of an event, or null for a bare modifier press. */
export function mainKey(e: Pick<KeyEventLike, "code" | "key">): string | null {
  if (MODIFIER_KEYS.has(e.key)) return null;
  if (/^Key[A-Z]$/.test(e.code) || /^Digit[0-9]$/.test(e.code) || PUNCTUATION.has(e.code)) return e.code;
  if (/^Numpad[0-9]$/.test(e.code)) return `Digit${e.code.slice(6)}`;
  if (NAMED.has(e.key)) return e.key;
  if (e.key === " " || e.code === "Space") return "Space";
  return e.code || e.key || null;
}

/** The canonical combo for an event. `metaAsCtrl` makes Cmd count as Ctrl (macOS), so Cmd+S and Ctrl+S are the same binding. */
export function eventToCombo(e: KeyEventLike, metaAsCtrl = true): string | null {
  const main = mainKey(e);
  if (!main) return null;
  const ctrl = e.ctrlKey || (metaAsCtrl && e.metaKey);
  const meta = !metaAsCtrl && e.metaKey;
  return [ctrl && "Ctrl", e.altKey && "Alt", e.shiftKey && "Shift", meta && "Meta", main].filter(Boolean).join("+");
}

const MOD_ORDER = ["Ctrl", "Alt", "Shift", "Meta"];

/** Turns a readable combo ("Ctrl+Alt+L", "Alt+2", "Shift+/") into the canonical form. Returns null when it cannot be read. */
export function parseCombo(text: string): string | null {
  const parts = text.split("+").map((p) => p.trim()).filter(Boolean);
  if (text.trim().endsWith("++")) parts.push("Plus");
  if (!parts.length) return null;
  const mods = new Set<string>();
  let main: string | null = null;
  for (const raw of parts) {
    const p = raw.toLowerCase();
    if (p === "ctrl" || p === "control" || p === "cmd" || p === "command") mods.add("Ctrl");
    else if (p === "alt" || p === "option") mods.add("Alt");
    else if (p === "shift") mods.add("Shift");
    else if (p === "meta" || p === "win") mods.add("Meta");
    else if (main) return null;
    else main = normaliseMain(raw);
  }
  if (!main) return null;
  return [...MOD_ORDER.filter((m) => mods.has(m)), main].join("+");
}

function normaliseMain(raw: string): string | null {
  if (/^[a-z]$/i.test(raw)) return `Key${raw.toUpperCase()}`;
  if (/^[0-9]$/.test(raw)) return `Digit${raw}`;
  if (/^Key[A-Z]$/.test(raw) || /^Digit[0-9]$/.test(raw) || PUNCTUATION.has(raw)) return raw;
  const named = [...NAMED].find((n) => n.toLowerCase() === raw.toLowerCase());
  if (named) return named;
  const alias: Record<string, string> = { esc: "Escape", del: "Delete", space: "Space", "/": "Slash", "?": "Slash", "-": "Minus", "=": "Equal", ".": "Period", ",": "Comma", pgup: "PageUp", pgdn: "PageDown", left: "ArrowLeft", right: "ArrowRight", up: "ArrowUp", down: "ArrowDown", return: "Enter", menu: "ContextMenu" };
  return alias[raw.toLowerCase()] ?? null;
}

/** Shorthand used by the catalogue: k("Ctrl+Alt+L") is the canonical combo, and a typo throws at start up (caught by tests). */
export function k(text: string): string {
  const c = parseCombo(text);
  if (!c) throw new Error(`Unreadable key combo: ${text}`);
  return c;
}

export function comboParts(combo: string): { ctrl: boolean; alt: boolean; shift: boolean; meta: boolean; main: string } {
  const parts = combo.split("+");
  const main = parts[parts.length - 1]!;
  return { ctrl: parts.includes("Ctrl"), alt: parts.includes("Alt"), shift: parts.includes("Shift"), meta: parts.includes("Meta"), main };
}

/** Browser or OS keys a page cannot reliably take. The registry refuses to bind these. */
export const RESERVED: ReadonlySet<string> = new Set([
  "Ctrl+KeyN", "Ctrl+KeyT", "Ctrl+KeyW", "Ctrl+Shift+KeyT", "Ctrl+Tab", "Ctrl+Shift+Tab", "Alt+F4", "Ctrl+PageUp", "Ctrl+PageDown",
  "Ctrl+Shift+KeyN", "Ctrl+Shift+KeyW", "Ctrl+KeyQ", "Ctrl+Shift+KeyQ",
]);

export function isReserved(combo: string): boolean {
  return RESERVED.has(combo);
}

/** Combos browsers use for moving around that a page should avoid (they work, but a user loses the browser's own meaning). */
export const DISCOURAGED: ReadonlySet<string> = new Set(["Alt+ArrowLeft", "Alt+ArrowRight", "Alt+Shift+KeyA"]);

/** True for a key that types a character (no Ctrl, Alt or Meta): `/`, `?`, `t`, `+`, `-`, a digit. These must not fire while the user is typing. */
export function isPrintableSingle(combo: string): boolean {
  const { ctrl, alt, meta, main } = comboParts(combo);
  if (ctrl || alt || meta) return false;
  return /^Key[A-Z]$/.test(main) || /^Digit[0-9]$/.test(main) || main === "Space" || PUNCTUATION.has(main);
}

/** Ctrl combos that text boxes use for editing. A binding on one of these does not fire from a text box unless it says so. */
const NATIVE_TEXT = new Set([
  "Ctrl+KeyZ", "Ctrl+KeyY", "Ctrl+KeyA", "Ctrl+KeyC", "Ctrl+KeyV", "Ctrl+KeyX", "Ctrl+Shift+KeyZ",
  "Ctrl+Backspace", "Ctrl+Delete", "Ctrl+ArrowLeft", "Ctrl+ArrowRight", "Ctrl+Home", "Ctrl+End",
]);
export function isNativeTextCombo(combo: string): boolean {
  return NATIVE_TEXT.has(combo);
}

const NON_TEXT_INPUTS = new Set(["button", "checkbox", "radio", "submit", "reset", "range", "color", "file", "image"]);

/** True when typing would enter text here: a text box, a text area, a select or an editable region. */
export function isEditableTarget(el: unknown): boolean {
  const n = el as { tagName?: string; isContentEditable?: boolean; type?: string } | null;
  if (!n || !n.tagName) return false;
  if (n.isContentEditable) return true;
  const tag = n.tagName.toUpperCase();
  if (tag === "TEXTAREA" || tag === "SELECT") return true;
  if (tag === "INPUT") return !NON_TEXT_INPUTS.has(String(n.type ?? "text").toLowerCase());
  return false;
}

/** True for a text box that takes a typed character from AltGr (Windows reports AltGr as Ctrl+Alt). */
export function isTextEntry(el: unknown): boolean {
  const n = el as { tagName?: string; isContentEditable?: boolean } | null;
  return isEditableTarget(el) && !!n && (n.tagName?.toUpperCase() !== "SELECT");
}

/** Whether to leave the event alone: IME composition, a bare modifier press, or AltGr typing a character. */
export function shouldIgnoreEvent(e: KeyEventLike, target: unknown): boolean {
  if (e.isComposing || e.keyCode === 229) return true;
  if (e.ctrlKey && e.altKey && e.getModifierState?.("AltGraph") && isTextEntry(target)) return true;
  return false;
}

export function detectPlatform(): Platform {
  if (typeof navigator === "undefined") return "other";
  const p = (navigator as unknown as { userAgentData?: { platform?: string } }).userAgentData?.platform ?? navigator.platform ?? "";
  return /mac|iphone|ipad/i.test(p) ? "mac" : "other";
}

const MAIN_LABEL: Record<string, string> = {
  Escape: "Esc", Delete: "Del", PageUp: "PgUp", PageDown: "PgDn", ArrowUp: "Up", ArrowDown: "Down", ArrowLeft: "Left", ArrowRight: "Right",
  ContextMenu: "Menu", Slash: "/", Backslash: "\\", Equal: "=", Minus: "-", Period: ".", Comma: ",", Semicolon: ";", Quote: "'", Backquote: "`", BracketLeft: "[", BracketRight: "]", Space: "Space",
};

/** How a combo reads on a button hint or in the help list: "Ctrl+Alt+L", or with Mac symbols "⌃⌥L". */
export function formatCombo(combo: string, platform: Platform = "other"): string {
  const { ctrl, alt, shift, meta, main } = comboParts(combo);
  const label = /^Key[A-Z]$/.test(main) ? main.slice(3) : /^Digit[0-9]$/.test(main) ? main.slice(5) : (MAIN_LABEL[main] ?? main);
  if (platform === "mac") return `${ctrl ? "⌘" : ""}${alt ? "⌥" : ""}${shift ? "⇧" : ""}${meta ? "⌃" : ""}${label}`;
  return [ctrl && "Ctrl", alt && "Alt", shift && "Shift", meta && "Win", label].filter(Boolean).join("+");
}
