import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, test, vi } from "vitest";
import { BINDINGS } from "../lib/shortcuts/catalog";
import { eventToCombo, formatCombo, isEditableTarget, isPrintableSingle, isReserved, k, parseCombo, shouldIgnoreEvent, type KeyEventLike } from "../lib/shortcuts/keys";
import { nextIndex } from "../lib/shortcuts/list-nav";
import { sanitiseOverrides } from "../lib/shortcuts/overrides";
import { conflictsFor, ShortcutStore, validateDefs, type BindingDef } from "../lib/shortcuts/registry";

type Ev = KeyEventLike & { target?: unknown; preventDefault: () => void; stopPropagation: () => void };

/** A key press as the browser describes it. `K` names the physical key, so ev("Ctrl+Alt+L") has code KeyL whatever character it types. */
function ev(combo: string, extra: Partial<Ev> = {}): Ev {
  const c = parseCombo(combo)!;
  const parts = c.split("+");
  const main = parts[parts.length - 1]!;
  const code = /^F\d+$/.test(main) || /^(Enter|Escape|Delete|Tab|PageUp|PageDown|ContextMenu|Arrow\w+)$/.test(main) ? main : main;
  return {
    code, key: /^Key[A-Z]$/.test(main) ? main.slice(3).toLowerCase() : /^Digit/.test(main) ? main.slice(5) : main,
    ctrlKey: parts.includes("Ctrl"), altKey: parts.includes("Alt"), shiftKey: parts.includes("Shift"), metaKey: parts.includes("Meta"),
    preventDefault: vi.fn(), stopPropagation: vi.fn(), ...extra,
  };
}
const input = { tagName: "INPUT", type: "text" };
const button = { tagName: "BUTTON" };

describe("key normalisation", () => {
  test("letters and digits use the physical key, not the typed character", () => {
    // Option+G on a Mac types a different character; AltGr+L on a Polish keyboard types l with a stroke. Both are still Alt+G and Ctrl+Alt+L by position.
    expect(eventToCombo({ code: "KeyG", key: "©", ctrlKey: false, altKey: true, shiftKey: false, metaKey: false })).toBe("Alt+KeyG");
    expect(eventToCombo({ code: "KeyL", key: "ł", ctrlKey: true, altKey: true, shiftKey: false, metaKey: false })).toBe("Ctrl+Alt+KeyL");
    expect(eventToCombo({ code: "Digit2", key: "@", ctrlKey: false, altKey: true, shiftKey: false, metaKey: false })).toBe("Alt+Digit2");
  });
  test("named keys use e.key and modifiers come in a fixed order", () => {
    expect(eventToCombo(ev("F8"))).toBe("F8");
    expect(eventToCombo(ev("Ctrl+Enter"))).toBe("Ctrl+Enter");
    expect(eventToCombo({ code: "ArrowRight", key: "ArrowRight", ctrlKey: true, altKey: true, shiftKey: false, metaKey: false })).toBe("Ctrl+Alt+ArrowRight");
    expect(eventToCombo({ code: "Slash", key: "?", ctrlKey: false, altKey: false, shiftKey: true, metaKey: false })).toBe("Shift+Slash");
  });
  test("a bare modifier press is not a combo", () => {
    expect(eventToCombo({ code: "ControlLeft", key: "Control", ctrlKey: true, altKey: false, shiftKey: false, metaKey: false })).toBeNull();
  });
  test("Cmd counts as Ctrl on a Mac and as Meta elsewhere", () => {
    const cmdK = { code: "KeyK", key: "k", ctrlKey: false, altKey: false, shiftKey: false, metaKey: true };
    expect(eventToCombo(cmdK, true)).toBe("Ctrl+KeyK");
    expect(eventToCombo(cmdK, false)).toBe("Meta+KeyK");
  });
  test("readable combos parse to the canonical form and round trip", () => {
    expect(parseCombo("ctrl+alt+l")).toBe("Ctrl+Alt+KeyL");
    expect(parseCombo("Alt+2")).toBe("Alt+Digit2");
    expect(parseCombo("Shift+/")).toBe("Shift+Slash");
    expect(parseCombo("Esc")).toBe("Escape");
    expect(parseCombo("Alt+Ctrl+F")).toBe("Ctrl+Alt+KeyF");
    expect(parseCombo("Ctrl+")).toBeNull();
    expect(() => k("Ctrl+Nonsense")).toThrow();
  });
  test("hints read well on both platforms", () => {
    expect(formatCombo("Ctrl+Alt+KeyL")).toBe("Ctrl+Alt+L");
    expect(formatCombo("Ctrl+Alt+KeyL", "mac")).toBe("⌘⌥L");
    expect(formatCombo("Alt+PageDown")).toBe("Alt+PgDn");
    expect(formatCombo("F8")).toBe("F8");
  });
});

describe("what counts as typing", () => {
  test("text boxes, text areas, selects and editable regions", () => {
    expect(isEditableTarget({ tagName: "INPUT", type: "text" })).toBe(true);
    expect(isEditableTarget({ tagName: "INPUT" })).toBe(true);
    expect(isEditableTarget({ tagName: "TEXTAREA" })).toBe(true);
    expect(isEditableTarget({ tagName: "SELECT" })).toBe(true);
    expect(isEditableTarget({ tagName: "DIV", isContentEditable: true })).toBe(true);
  });
  test("buttons, checkboxes and plain elements are not", () => {
    expect(isEditableTarget({ tagName: "BUTTON" })).toBe(false);
    expect(isEditableTarget({ tagName: "INPUT", type: "checkbox" })).toBe(false);
    expect(isEditableTarget({ tagName: "A" })).toBe(false);
    expect(isEditableTarget(null)).toBe(false);
  });
  test("a single printable key is one that types a character", () => {
    for (const c of ["Slash", "Shift+Slash", "KeyT", "Equal", "Minus", "Digit5"]) expect(isPrintableSingle(c)).toBe(true);
    for (const c of ["F8", "Ctrl+KeyS", "Alt+KeyN", "Escape", "Enter", "Ctrl+Enter"]) expect(isPrintableSingle(c)).toBe(false);
  });
});

describe("the catalogue", () => {
  test("no key is used twice in one scope, none is reserved, every id is unique", () => {
    expect(validateDefs(BINDINGS)).toEqual([]);
  });
  test("every key is written in the canonical form", () => {
    for (const b of BINDINGS) for (const c of b.keys) expect(parseCombo(c), `${b.id}: ${c}`).toBe(c);
  });
  test("browser reserved keys are refused", () => {
    for (const c of ["Ctrl+KeyN", "Ctrl+KeyT", "Ctrl+KeyW", "Ctrl+Shift+KeyT", "Ctrl+Tab", "Ctrl+Shift+Tab", "Alt+F4", "Ctrl+PageUp", "Ctrl+PageDown"]) expect(isReserved(c)).toBe(true);
    const bad: BindingDef = { id: "x.bad", keys: ["Ctrl+KeyW"], scope: "screen", scopeName: "x", group: "x", label: "x" };
    expect(validateDefs([...BINDINGS, bad]).join(" ")).toContain("reserved");
  });
  test("the same key twice in one scope is caught, in different scopes it is allowed", () => {
    const a: BindingDef = { id: "t.a", keys: ["F8"], scope: "screen", scopeName: "t", group: "t", label: "a" };
    const b: BindingDef = { id: "t.b", keys: ["F8"], scope: "screen", scopeName: "t", group: "t", label: "b" };
    const c: BindingDef = { id: "t.c", keys: ["F8"], scope: "screen", scopeName: "u", group: "t", label: "c" };
    expect(validateDefs([a, b]).length).toBe(1);
    expect(validateDefs([a, c])).toEqual([]);
  });
  test("the remap check names the bindings a key would collide with, in the same or a wider scope", () => {
    const hits = conflictsFor(BINDINGS, "pos.search", k("F8"), {}).map((d) => d.id);
    expect(hits).toContain("pos.payCash");
    expect(hits).toContain("global.new.sales");
    expect(conflictsFor(BINDINGS, "global.search", k("F8"), {}).map((d) => d.id)).not.toContain("pos.payCash");
  });
});

/** The inventory in the brief (section 1) against the catalogue: every key must still be bound, in the scope and input rule it had. */
describe("parity with the shortcuts that existed before the registry", () => {
  const def = (id: string) => BINDINGS.find((b) => b.id === id)!;
  const has = (id: string, ...combos: string[]) => { for (const c of combos) expect(def(id).keys, id).toContain(k(c)); };

  test("general", () => {
    has("global.goto", "Ctrl+K", "Alt+G");
    has("global.search", "F2");
    has("global.new.contra", "F4"); has("global.new.payment", "F5"); has("global.new.receipt", "F6");
    has("global.new.journal", "F7"); has("global.new.sales", "F8"); has("global.new.purchase", "F9");
    has("global.lock", "Ctrl+Alt+L");
    // F2 still waits for you to stop typing. The voucher keys F4 to F9 now also work from inside a box (phase 3 of the keyboard work), with a guard for unsaved forms.
    expect(def("global.search").allowInInput).toBe(false);
    for (const id of ["global.new.contra", "global.new.payment", "global.new.receipt", "global.new.journal", "global.new.sales", "global.new.purchase"]) expect(def(id).allowInInput, id).toBe(true);
    expect(def("global.goto").allowInInput).toBe(true);
  });
  test("workspace tabs", () => {
    has("tabs.next", "Ctrl+Alt+Right"); has("tabs.prev", "Ctrl+Alt+Left"); has("tabs.close", "Ctrl+Alt+W"); has("tabs.reopen", "Ctrl+Alt+T"); has("tabs.menu", "Shift+F10", "Menu");
  });
  test("entry forms", () => {
    has("doc.save", "Ctrl+S"); has("doc.saveNew", "Ctrl+Enter"); has("doc.savePrint", "Ctrl+P"); has("doc.addRow", "F3"); has("doc.dispatch", "F12");
    has("doc.removeRow", "Ctrl+Delete"); has("doc.cancel", "Esc"); has("doc.nextField", "Enter"); has("doc.prevField", "Shift+Enter");
    expect(def("doc.removeRow").allowInInput).toBe(true);
  });
  test("counter billing replaces F2 to F10 on that screen", () => {
    const keys: [string, string][] = [["pos.search", "F2"], ["pos.hold", "F3"], ["pos.held", "F4"], ["pos.exchange", "F5"], ["pos.customer", "F6"], ["pos.discount", "F7"], ["pos.payCash", "F8"], ["pos.payUpi", "F9"], ["pos.payCard", "F10"], ["pos.pay", "Ctrl+Enter"]];
    for (const [id, c] of keys) { has(id, c); expect(def(id).scope).toBe("screen"); expect(def(id).scopeName).toBe("pos"); }
  });
  test("keys handled inside a control are documented", () => {
    for (const id of ["w.picker.move", "w.picker.choose", "w.panel.panes", "w.panel.search", "w.chart.move", "w.chart.clear", "w.pos.search", "w.pos.searchClear", "w.pos.validate"]) expect(def(id).widget, id).toBe(true);
  });
});

function store() {
  return new ShortcutStore(BINDINGS);
}

describe("the dispatcher", () => {
  test("the innermost scope wins: the counter's F8 is cash, elsewhere it is a new sales invoice", () => {
    const s = store(); const global = vi.fn(); const pos = vi.fn();
    s.register("global.new.sales", global);
    expect(s.dispatch(ev("F8", { target: button }), false)).toBe(true);
    expect(global).toHaveBeenCalledTimes(1);
    const off = s.register("pos.payCash", pos);
    s.dispatch(ev("F8", { target: button }), false);
    expect(pos).toHaveBeenCalledTimes(1);
    expect(global).toHaveBeenCalledTimes(1);
    off();
    s.dispatch(ev("F8", { target: button }), false);
    expect(global).toHaveBeenCalledTimes(2);
  });
  test("F8 works inside a box: a new sales invoice elsewhere, cash at the counter", () => {
    const s = store(); const global = vi.fn(); const pos = vi.fn();
    s.register("global.new.sales", global);
    s.dispatch(ev("F8", { target: input }), false);
    expect(global).toHaveBeenCalledTimes(1);
    s.register("pos.payCash", pos);
    s.dispatch(ev("F8", { target: input }), false);
    expect(pos).toHaveBeenCalledTimes(1);
    expect(global).toHaveBeenCalledTimes(1);
  });
  test("F2 (search) still waits until you are not typing", () => {
    const s = store(); const search = vi.fn(); s.register("global.search", search);
    s.dispatch(ev("F2", { target: input }), false);
    expect(search).not.toHaveBeenCalled();
    s.dispatch(ev("F2", { target: button }), false);
    expect(search).toHaveBeenCalledTimes(1);
  });
  test("a fallback registered at low priority loses to the real handler and still swallows the key when it is alone", () => {
    const s = store(); const fallback = vi.fn(); const real = vi.fn();
    s.register("pos.payUpi", fallback, { priority: -1 });
    const e1 = ev("F9", { target: button });
    expect(s.dispatch(e1, false)).toBe(true);
    expect(e1.preventDefault).toHaveBeenCalled();
    s.register("pos.payUpi", real);
    s.dispatch(ev("F9", { target: button }), false);
    expect(real).toHaveBeenCalledTimes(1);
    expect(fallback).toHaveBeenCalledTimes(1);
  });
  test("an open dialog traps keys: nothing behind it fires except Esc and the keys marked trap exempt", () => {
    const s = store(); const sales = vi.fn(); const lock = vi.fn(); const esc = vi.fn(); const save = vi.fn(); const dlgSave = vi.fn();
    s.register("global.new.sales", sales); s.register("global.lock", lock); s.register("overlay.close", esc); s.register("doc.save", save);
    const untrap = s.trap();
    s.dispatch(ev("F8", { target: button }), false);
    s.dispatch(ev("Ctrl+S", { target: input }), false);
    expect(sales).not.toHaveBeenCalled(); expect(save).not.toHaveBeenCalled();
    s.dispatch(ev("Ctrl+Alt+L", { target: button }), false);
    s.dispatch(ev("Escape", { target: input }), false);
    expect(lock).toHaveBeenCalledTimes(1); expect(esc).toHaveBeenCalledTimes(1);
    untrap();
    s.dispatch(ev("Ctrl+S", { target: input }), false);
    expect(save).toHaveBeenCalledTimes(1);
    void dlgSave;
  });
  test("a picker that is open takes Esc before the form does, and does not trap Ctrl+S", () => {
    const s = store(); const cancel = vi.fn(); const closePicker = vi.fn(); const save = vi.fn();
    s.register("doc.cancel", cancel); s.register("doc.save", save);
    const off = s.register("overlay.close", closePicker);
    s.dispatch(ev("Escape", { target: input }), false);
    expect(closePicker).toHaveBeenCalledTimes(1); expect(cancel).not.toHaveBeenCalled();
    s.dispatch(ev("Ctrl+S", { target: input }), false);
    expect(save).toHaveBeenCalledTimes(1);
    off();
    s.dispatch(ev("Escape", { target: input }), false);
    expect(cancel).toHaveBeenCalledTimes(1);
  });
  test("Esc backs out one layer at a time: a layer that declines hands the key outward", () => {
    const s = store(); const form = vi.fn(); const flyout = vi.fn(() => false);
    s.register("doc.cancel", form);
    s.register("overlay.close", flyout);
    const e = ev("Escape", { target: button });
    expect(s.dispatch(e, false)).toBe(true);
    expect(flyout).toHaveBeenCalledTimes(1); expect(form).toHaveBeenCalledTimes(1);
  });
  test("a single printable key never fires while typing, a Ctrl key and a function key do", () => {
    const defs: BindingDef[] = [
      { id: "t.slash", keys: ["Shift+Slash"], scope: "global", scopeName: "g", group: "t", label: "help" },
      { id: "t.f6", keys: ["F6"], scope: "global", scopeName: "g", group: "t", label: "f6" },
      { id: "t.save", keys: ["Ctrl+KeyS"], scope: "global", scopeName: "g", group: "t", label: "save" },
      { id: "t.undo", keys: ["Ctrl+KeyZ"], scope: "global", scopeName: "g", group: "t", label: "undo" },
    ];
    const s = new ShortcutStore(defs); const f = { slash: vi.fn(), f6: vi.fn(), save: vi.fn(), undo: vi.fn() };
    s.register("t.slash", f.slash); s.register("t.f6", f.f6); s.register("t.save", f.save); s.register("t.undo", f.undo);
    s.dispatch(ev("Shift+/", { target: input }), false); s.dispatch(ev("F6", { target: input }), false); s.dispatch(ev("Ctrl+S", { target: input }), false); s.dispatch(ev("Ctrl+Z", { target: input }), false);
    expect(f.slash).not.toHaveBeenCalled(); expect(f.f6).toHaveBeenCalled(); expect(f.save).toHaveBeenCalled(); expect(f.undo).not.toHaveBeenCalled();
    s.dispatch(ev("Shift+/", { target: button }), false); s.dispatch(ev("Ctrl+Z", { target: button }), false);
    expect(f.slash).toHaveBeenCalled(); expect(f.undo).toHaveBeenCalled();
  });
  test("input composition (IME) is ignored", () => {
    const s = store(); const save = vi.fn(); s.register("doc.save", save);
    expect(s.dispatch(ev("Ctrl+S", { target: input, isComposing: true }), false)).toBe(false);
    expect(s.dispatch(ev("Ctrl+S", { target: input, keyCode: 229 }), false)).toBe(false);
    expect(save).not.toHaveBeenCalled();
  });
  test("AltGr in a text box is not Ctrl+Alt, but a real Ctrl+Alt press is", () => {
    const s = store(); const lock = vi.fn(); s.register("global.lock", lock);
    const altGr = ev("Ctrl+Alt+L", { target: input, getModifierState: (m: string) => m === "AltGraph" });
    expect(shouldIgnoreEvent(altGr, input)).toBe(true);
    expect(s.dispatch(altGr, false)).toBe(false);
    expect(lock).not.toHaveBeenCalled();
    expect(s.dispatch(ev("Ctrl+Alt+L", { target: input, getModifierState: () => false }), false)).toBe(true);
    expect(lock).toHaveBeenCalledTimes(1);
  });
  test("a held key does not repeat an action, and the browser does not act on it either", () => {
    const s = store(); const del = vi.fn(); s.register("doc.removeRow", del);
    const first = ev("Ctrl+Delete", { target: input });
    expect(s.dispatch(first, false)).toBe(true);
    const held = ev("Ctrl+Delete", { target: input, repeat: true });
    expect(s.dispatch(held, false)).toBe(true);
    expect(del).toHaveBeenCalledTimes(1);
    expect(held.preventDefault).toHaveBeenCalled();
  });
  test("the event is stopped only when a listener actually ran", () => {
    const s = store();
    const none = ev("F8", { target: button });
    expect(s.dispatch(none, false)).toBe(false);
    expect(none.preventDefault).not.toHaveBeenCalled(); expect(none.stopPropagation).not.toHaveBeenCalled();
    const declined = vi.fn(() => false); s.register("global.new.sales", declined);
    const e = ev("F8", { target: button });
    expect(s.dispatch(e, false)).toBe(false);
    expect(declined).toHaveBeenCalled(); expect(e.preventDefault).not.toHaveBeenCalled();
    s.register("global.new.sales", () => undefined);
    const ok = ev("F8", { target: button });
    expect(s.dispatch(ok, false)).toBe(true);
    expect(ok.preventDefault).toHaveBeenCalled(); expect(ok.stopPropagation).toHaveBeenCalled();
  });
  test("a disabled or unregistered listener is not called, and removing a scope leaves nothing behind", () => {
    const s = store(); const h = vi.fn();
    const off = s.register("global.new.sales", h, { enabled: () => false });
    expect(s.dispatch(ev("F8", { target: button }), false)).toBe(false);
    off();
    expect(s.registrationCount).toBe(0);
    const t1 = s.trap(); t1(); t1();
    expect(s.trapped).toBe(false);
  });
  test("a remapped key replaces the default and the old key stops working", () => {
    const s = store(); const h = vi.fn(); s.register("global.new.sales", h);
    s.setOverrides({ "global.new.sales": [k("Alt+N")] });
    expect(s.dispatch(ev("F8", { target: button }), false)).toBe(false);
    expect(s.dispatch(ev("Alt+N", { target: button }), false)).toBe(true);
    expect(h).toHaveBeenCalledTimes(1);
  });
  test("keys handled inside a control are never dispatched", () => {
    const s = store(); const h = vi.fn(); s.register("w.picker.move", h);
    expect(s.dispatch(ev("ArrowDown", { target: input }), false)).toBe(false);
    expect(h).not.toHaveBeenCalled();
  });
});

describe("remapped keys", () => {
  test("unreadable, reserved, unknown, fixed and colliding remaps are dropped", () => {
    const out = sanitiseOverrides({
      "global.new.sales": ["alt+n"], "global.new.purchase": ["ctrl+w"], "global.search": ["???"], "nope.id": ["F1"], "overlay.close": ["F1"],
      "pos.payCash": ["Ctrl+Shift+Y"], "pos.payUpi": ["Ctrl+Shift+Y"],
    }, BINDINGS);
    expect(out).toEqual({ "global.new.sales": ["Alt+KeyN"] });
  });
  test("nonsense input gives no remaps", () => {
    expect(sanitiseOverrides(null, BINDINGS)).toEqual({});
    expect(sanitiseOverrides("x", BINDINGS)).toEqual({});
  });
});

describe("one dispatcher", () => {
  /** Key listeners belong to the dispatcher. These files are the only others allowed to mention a keydown listener. */
  const ALLOWED = new Set([
    "components/shortcuts/ShortcutProvider.tsx",
    "components/LockScreen.tsx", // the idle timer listens to keydown to know the user is active; it binds no key
    "components/MenuBar.tsx", "components/MegaMenu.tsx", // not mounted anywhere (legacy menus)
  ]);
  function walk(dir: string, out: string[] = []) {
    for (const name of readdirSync(dir)) {
      if (name === "node_modules" || name === ".next") continue;
      const p = join(dir, name);
      if (statSync(p).isDirectory()) walk(p, out); else if (/\.(ts|tsx)$/.test(name)) out.push(p);
    }
    return out;
  }
  test("no screen registers its own keydown listener", () => {
    const root = join(__dirname, "..");
    const offenders = [...walk(join(root, "components")), ...walk(join(root, "app")), ...walk(join(root, "lib"))]
      .map((f) => f.slice(root.length + 1).replaceAll("\\", "/"))
      .filter((f) => !ALLOWED.has(f))
      .filter((f) => /addEventListener\(\s*["'`]key(down|up)["'`]/.test(readFileSync(join(root, f), "utf8")));
    expect(offenders).toEqual([]);
  });
});

describe("entry forms", () => {
  const DOC_FORMS = [
    "sales/SalesForm.tsx", "purchase/PurchaseForm.tsx", "purchase/ReturnForm.tsx", "sales/CreditNoteForm.tsx", "sales/DeliveryForm.tsx", "accounts/VoucherForm.tsx",
    "purchase/ReceiptForm.tsx", "sales/DeliveryOrderForm.tsx", "inventory/StockJournalForm.tsx", "inventory/TransferForm.tsx", "accounts/BillReceiptForm.tsx", "accounts/GstJvForm.tsx",
  ];
  const text = (f: string) => readFileSync(join(__dirname, "..", "components", f), "utf8");
  test("every entry form takes its keys from the shared hook", () => {
    for (const f of DOC_FORMS) {
      expect(text(f), f).toContain("useDocumentFormShortcuts(");
      expect(text(f), f).toContain("ref={formRef}");
    }
  });
  test("no entry form keeps a key handler of its own", () => {
    for (const f of DOC_FORMS) expect(text(f), f).not.toMatch(/onKeyDown=\{(voucherKeys|onKey|gridKey)\}/);
  });
  test("forms that offer save and start another remount blank because their page keys the form", () => {
    const pages = ["accounts/vouchers", "purchase/bills", "purchase/orders", "purchase/receipts", "sales/deliveries", "sales/delivery-orders", "inventory/journals", "inventory/transfers", "sales/invoices"];
    for (const p of pages) expect(readFileSync(join(__dirname, "..", "app", "(app)", p, "new", "page.tsx"), "utf8"), p).toMatch(/key=\{[^}]*"new"\}/);
  });
});

describe("phase 3 bindings", () => {
  const def = (id: string) => BINDINGS.find((b) => b.id === id)!;
  test("the new function and Ctrl keys are bound, permission gated and usable from a box", () => {
    expect(def("global.new.credit").keys).toEqual([k("Ctrl+F8")]); expect(def("global.new.credit").permission).toBe("sales.create");
    expect(def("global.new.debit").keys).toEqual([k("Ctrl+F9")]); expect(def("global.new.debit").permission).toBe("purchase.create");
    expect(def("global.other").keys).toEqual([k("F10")]);
    expect(def("global.workDate").keys).toEqual([k("Alt+F2")]); expect(def("global.workDate").permission).toBe("special.changeDate");
    for (const id of ["global.new.credit", "global.new.debit", "global.other", "global.workDate"]) expect(def(id).allowInInput, id).toBe(true);
  });
  test("the Alt keys for pickers and document pages", () => {
    expect(def("picker.create").keys).toEqual([k("Alt+C")]); expect(def("picker.alter").keys).toEqual([k("Alt+A")]);
    expect(def("page.cancel").keys).toEqual([k("Alt+X")]); expect(def("page.cancel").destructive).toBe(true);
    expect(def("page.duplicate").keys).toEqual([k("Alt+2")]);
    expect(BINDINGS.some((b) => b.keys.includes(k("Alt+Delete")))).toBe(false); // deleting a posted voucher is not offered; cancel is
    for (const id of ["picker.create", "picker.alter", "page.cancel", "page.duplicate"]) expect(def(id).allowInInput, id).toBe(true);
  });
  test("Ctrl+Z brings a removed row back, but never from a text box (it keeps its own undo)", () => {
    const s = store(); const restore = vi.fn(); s.register("doc.restoreRow", restore);
    s.dispatch(ev("Ctrl+Z", { target: input }), false);
    expect(restore).not.toHaveBeenCalled();
    s.dispatch(ev("Ctrl+Z", { target: { tagName: "BODY" } }), false);
    expect(restore).toHaveBeenCalledTimes(1);
  });
  test("a key with no matching control on the page leaves the browser alone", () => {
    const s = store(); s.register("page.cancel", () => false);
    const e = ev("Alt+X", { target: { tagName: "BODY" } });
    expect(s.dispatch(e, false)).toBe(false);
    expect(e.preventDefault).not.toHaveBeenCalled();
  });
  test("picker keys beat the form's keys inside a picker, and Alt+C does nothing without a handler", () => {
    const s = store(); const make = vi.fn();
    expect(s.dispatch(ev("Alt+C", { target: input }), false)).toBe(false);
    s.register("picker.create", make);
    expect(s.dispatch(ev("Alt+C", { target: input }), false)).toBe(true);
    expect(make).toHaveBeenCalledTimes(1);
  });
});

describe("lists and reports", () => {
  const def = (id: string) => BINDINGS.find((b) => b.id === id)!;
  test("the list keys exist and never fire from a text box (a list key must not take Home or the arrows from a field)", () => {
    const want: [string, string][] = [["list.down", "ArrowDown"], ["list.up", "ArrowUp"], ["list.pageDown", "PageDown"], ["list.pageUp", "PageUp"], ["list.home", "Home"], ["list.end", "End"], ["list.open", "Enter"], ["list.back", "Escape"], ["list.filter", "Slash"]];
    for (const [id, key] of want) { expect(def(id).keys, id).toEqual([k(key)]); expect(allowsInputFor(id), id).toBe(false); }
    expect(def("list.new").keys).toEqual([k("Alt+N")]); expect(def("list.print").keys).toEqual([k("Ctrl+P")]);
    expect(def("list.export").keys).toEqual([k("Alt+E")]); expect(def("list.email").keys).toEqual([k("Alt+M")]);
  });
  function allowsInputFor(id: string) { const d = def(id); return d.allowInInput ?? !isPrintableSingle(d.keys[0]!); }
  test("holding an arrow key keeps moving, but a held Home does not repeat", () => {
    expect(def("list.down").allowRepeat).toBe(true); expect(def("list.pageDown").allowRepeat).toBe(true); expect(def("list.home").allowRepeat).toBeFalsy();
  });
  test("Ctrl+P prints a list but the entry form's Save and print wins on a form", () => {
    const s = store(); const form = vi.fn(); const list = vi.fn();
    s.register("list.print", list, { priority: -1 }); s.register("doc.savePrint", form);
    s.dispatch(ev("Ctrl+P", { target: { tagName: "BODY" } }), false);
    expect(form).toHaveBeenCalledTimes(1); expect(list).not.toHaveBeenCalled();
  });
  test("Esc on a list steps back, but an open layer or an entry form takes it first", () => {
    const s = store(); const back = vi.fn(); const form = vi.fn(); const layer = vi.fn();
    s.register("list.back", back, { priority: -1 });
    s.dispatch(ev("Escape", { target: { tagName: "BODY" } }), false); expect(back).toHaveBeenCalledTimes(1);
    s.register("doc.cancel", form); s.dispatch(ev("Escape", { target: { tagName: "BODY" } }), false); expect(form).toHaveBeenCalledTimes(1);
    const off = s.register("overlay.close", layer); s.dispatch(ev("Escape", { target: { tagName: "BODY" } }), false); expect(layer).toHaveBeenCalledTimes(1);
    off(); expect(back).toHaveBeenCalledTimes(1);
  });
  test("moving the highlighted row", () => {
    expect(nextIndex(-1, 5, "down")).toBe(0); expect(nextIndex(-1, 5, "up")).toBe(4);
    expect(nextIndex(2, 5, "down")).toBe(3); expect(nextIndex(4, 5, "down")).toBe(4); expect(nextIndex(0, 5, "up")).toBe(0);
    expect(nextIndex(1, 30, "pageDown", 10)).toBe(11); expect(nextIndex(25, 30, "pageDown", 10)).toBe(29); expect(nextIndex(3, 30, "pageUp", 10)).toBe(0);
    expect(nextIndex(7, 30, "home")).toBe(0); expect(nextIndex(7, 30, "end")).toBe(29);
    expect(nextIndex(0, 0, "down")).toBe(-1); expect(nextIndex(-1, 3, "pageDown")).toBe(0);
    expect(nextIndex(2, 5, "pageDown", 0)).toBe(3);
  });
});

describe("generated documents and hints", () => {
  const root = join(__dirname, "..");
  const read = (p: string) => readFileSync(p, "utf8").replace(/\r\n/g, "\n");
  test("docs/SHORTCUTS.md matches the catalogue (run npm run shortcuts:doc -w @varchasv/web after changing a key)", async () => {
    const { renderShortcutsMarkdown } = await import("../lib/shortcuts/doc");
    expect(read(join(root, "..", "..", "docs", "SHORTCUTS.md"))).toBe(renderShortcutsMarkdown(BINDINGS));
  });
  test("no em dash in the generated document or in any binding text", async () => {
    const { renderShortcutsMarkdown } = await import("../lib/shortcuts/doc");
    expect(renderShortcutsMarkdown(BINDINGS)).not.toContain("—");
    for (const b of BINDINGS) expect(`${b.label}${b.description ?? ""}${b.note ?? ""}`, b.id).not.toContain("—");
  });
  function walk(dir: string, out: string[] = []) {
    for (const name of readdirSync(dir)) {
      if (name === "node_modules" || name === ".next" || name === "dev-keys") continue;
      const p = join(dir, name);
      if (statSync(p).isDirectory()) walk(p, out); else if (/\.(ts|tsx)$/.test(name)) out.push(p);
    }
    return out;
  }
  test("every id a screen registers or shows a hint for exists in the catalogue", () => {
    const ids = new Set(BINDINGS.map((b) => b.id));
    const seen: string[] = [];
    for (const f of [...walk(join(root, "components")), ...walk(join(root, "app")), ...walk(join(root, "lib"))]) {
      if (f.endsWith("catalog.ts") || f.endsWith("shortcuts.test.ts")) continue;
      const text = readFileSync(f, "utf8");
      for (const m of text.matchAll(/(?:useShortcut|useAriaKeys|useShortcutKeys|useOverlay)\(\s*"([a-z.A-Z]+)"|<Kbd id="([a-zA-Z.]+)"|\bid: "((?:global|tabs|doc|pos|list|page|picker|overlay)\.[A-Za-z.]+)"/g)) seen.push(m[1] ?? m[2] ?? m[3]!);
    }
    expect(seen.length).toBeGreaterThan(30);
    expect(seen.filter((id) => !ids.has(id))).toEqual([]);
  });
  test("the Kbd hints in the counter name real ids", () => {
    const text = readFileSync(join(root, "components", "pos", "Billing.tsx"), "utf8");
    for (const m of text.matchAll(/\["(pos\.[A-Za-z]+)", "/g)) expect(BINDINGS.some((b) => b.id === m[1]), m[1]).toBe(true);
  });
});
