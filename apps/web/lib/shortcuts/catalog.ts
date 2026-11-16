import { k } from "./keys";
import type { BindingDef } from "./registry";

/**
 * Every keyboard shortcut in the app, in one place. A screen attaches a handler to an id (see useShortcut); it never names a key.
 * SHORTCUTS.md, the help overlay and the key hints on buttons are all generated from this list, so they cannot drift from behaviour.
 *
 * Scope: global < module < screen < modal (see registry.ts). `scopeName` groups bindings that are never active together
 * (the counter, a document form, a report list); two bindings may not share a key inside one scopeName.
 */
export const BINDINGS: BindingDef[] = [
  // ---------------------------------------------------------------- global
  { id: "global.goto", keys: [k("Ctrl+K"), k("Alt+G")], scope: "global", scopeName: "global", group: "Navigation", label: "Go To", description: "Open or close the Go To search from anywhere.", allowInInput: true, trapExempt: true },
  { id: "global.search", keys: [k("F2")], scope: "global", scopeName: "global", group: "Navigation", label: "Search", description: "Open Go To when you are not typing in a box.", allowInInput: false },
  { id: "global.new.contra", keys: [k("F4")], scope: "global", scopeName: "global", group: "Create", label: "New contra voucher", permission: "accounts.create", allowInInput: false },
  { id: "global.new.payment", keys: [k("F5")], scope: "global", scopeName: "global", group: "Create", label: "New payment voucher", permission: "accounts.create", allowInInput: false },
  { id: "global.new.receipt", keys: [k("F6")], scope: "global", scopeName: "global", group: "Create", label: "New receipt voucher", permission: "accounts.create", allowInInput: false },
  { id: "global.new.journal", keys: [k("F7")], scope: "global", scopeName: "global", group: "Create", label: "New journal voucher", permission: "accounts.create", allowInInput: false },
  { id: "global.new.sales", keys: [k("F8")], scope: "global", scopeName: "global", group: "Create", label: "New sales invoice", permission: "sales.create", allowInInput: false },
  { id: "global.new.purchase", keys: [k("F9")], scope: "global", scopeName: "global", group: "Create", label: "New purchase bill", permission: "purchase.create", allowInInput: false },
  {
    id: "global.lock", keys: [k("Ctrl+Alt+L"), k("Alt+L")], scope: "global", scopeName: "global", group: "Session", label: "Lock the screen", allowInInput: true, trapExempt: true,
    note: "Ctrl+Alt+L locks the session on many Linux desktops, so Alt+L is the alternate.",
  },

  // ---------------------------------------------------------------- workspace tabs
  { id: "tabs.next", keys: [k("Ctrl+Alt+ArrowRight"), k("Alt+PageDown")], scope: "module", scopeName: "tabs", group: "Workspace tabs", label: "Next tab", allowInInput: true, note: "Ctrl+Alt+Arrow switches workspaces on Linux and shows Mission Control on macOS, so Alt+PageDown is the alternate." },
  { id: "tabs.prev", keys: [k("Ctrl+Alt+ArrowLeft"), k("Alt+PageUp")], scope: "module", scopeName: "tabs", group: "Workspace tabs", label: "Previous tab", allowInInput: true },
  { id: "tabs.close", keys: [k("Ctrl+Alt+W"), k("Alt+W")], scope: "module", scopeName: "tabs", group: "Workspace tabs", label: "Close this tab", description: "Pinned tabs stay open. Unsaved work asks first.", allowInInput: true },
  { id: "tabs.reopen", keys: [k("Ctrl+Alt+T"), k("Alt+R")], scope: "module", scopeName: "tabs", group: "Workspace tabs", label: "Reopen the last closed tab", allowInInput: true, note: "Ctrl+Alt+T opens a terminal on Ubuntu, so Alt+R is the alternate." },
  { id: "tabs.menu", keys: [k("Shift+F10"), k("ContextMenu")], scope: "module", scopeName: "tabs", group: "Workspace tabs", label: "Open the tab menu", description: "When a tab has focus.", allowInInput: true, preventDefault: true },

  // ---------------------------------------------------------------- layers
  { id: "overlay.close", keys: [k("Escape")], scope: "modal", scopeName: "overlay", group: "Layers", label: "Close the top layer", description: "Closes the open picker, menu, panel or dialog, one layer at a time.", allowInInput: true, trapExempt: true, fixed: true },

  // ---------------------------------------------------------------- document forms (invoice, bill, voucher and so on)
  { id: "doc.save", keys: [k("Ctrl+S")], scope: "screen", scopeName: "document", group: "Entry forms", label: "Save", allowInInput: true },
  { id: "doc.saveNew", keys: [k("Ctrl+Enter")], scope: "screen", scopeName: "document", group: "Entry forms", label: "Save and start another", allowInInput: true },
  { id: "doc.savePrint", keys: [k("Ctrl+P")], scope: "screen", scopeName: "document", group: "Entry forms", label: "Save and print", allowInInput: true },
  { id: "doc.addRow", keys: [k("F3")], scope: "screen", scopeName: "document", group: "Entry forms", label: "Add an item row", allowInInput: true },
  { id: "doc.dispatch", keys: [k("F12"), k("Alt+K")], scope: "screen", scopeName: "document", group: "Entry forms", label: "Dispatch and terms", description: "Where the form has a dispatch and terms panel.", allowInInput: true, note: "F12 opens the browser developer tools unless the page takes it first, so Alt+K is the alternate." },
  { id: "doc.removeRow", keys: [k("Ctrl+Delete")], scope: "screen", scopeName: "document", group: "Entry forms", label: "Remove the row with the cursor", allowInInput: true, destructive: true, note: "Fires from inside a cell, where Ctrl+Delete would otherwise delete a word." },
  { id: "doc.nextField", keys: [k("Enter")], scope: "screen", scopeName: "document", group: "Entry forms", label: "Next field", description: "After the last cell of the item grid it adds a row. A text area keeps Enter as a new line, and an open picker keeps it to choose.", allowInInput: true },
  { id: "doc.prevField", keys: [k("Shift+Enter")], scope: "screen", scopeName: "document", group: "Entry forms", label: "Previous field", allowInInput: true },
  { id: "doc.cancel", keys: [k("Escape")], scope: "screen", scopeName: "document", group: "Entry forms", label: "Cancel or go back", description: "Asks first when the form has unsaved work.", allowInInput: true, fixed: true },

  // ---------------------------------------------------------------- counter billing (POS): these keys replace the global F2 to F10 on this screen
  { id: "pos.search", keys: [k("F2")], scope: "screen", scopeName: "pos", group: "Counter billing", label: "Item or barcode search", allowInInput: true },
  { id: "pos.hold", keys: [k("F3")], scope: "screen", scopeName: "pos", group: "Counter billing", label: "Hold the bill", description: "Only when the bill has items.", allowInInput: true },
  { id: "pos.held", keys: [k("F4")], scope: "screen", scopeName: "pos", group: "Counter billing", label: "Open or close held bills", allowInInput: true },
  { id: "pos.exchange", keys: [k("F5")], scope: "screen", scopeName: "pos", group: "Counter billing", label: "Return or exchange lookup", allowInInput: true },
  { id: "pos.customer", keys: [k("F6")], scope: "screen", scopeName: "pos", group: "Counter billing", label: "Customer phone", allowInInput: true },
  { id: "pos.discount", keys: [k("F7")], scope: "screen", scopeName: "pos", group: "Counter billing", label: "Discount", allowInInput: true },
  { id: "pos.payCash", keys: [k("F8")], scope: "screen", scopeName: "pos", group: "Counter billing", label: "Pay the whole amount in cash", allowInInput: true },
  { id: "pos.payUpi", keys: [k("F9")], scope: "screen", scopeName: "pos", group: "Counter billing", label: "Pay the whole amount by UPI", allowInInput: true },
  { id: "pos.payCard", keys: [k("F10")], scope: "screen", scopeName: "pos", group: "Counter billing", label: "Pay the whole amount by card", allowInInput: true },
  { id: "pos.pay", keys: [k("Ctrl+Enter")], scope: "screen", scopeName: "pos", group: "Counter billing", label: "Submit the payment", allowInInput: true },

  // ---------------------------------------------------------------- keys handled inside a control (documented, not dispatched)
  { id: "w.picker.move", keys: [k("ArrowDown"), k("ArrowUp")], scope: "modal", scopeName: "picker", group: "Pickers and menus", label: "Move through the results", widget: true, fixed: true },
  { id: "w.picker.choose", keys: [k("Enter")], scope: "modal", scopeName: "picker", group: "Pickers and menus", label: "Open the picker or choose the highlighted result", widget: true, fixed: true },
  { id: "w.panel.panes", keys: [k("ArrowLeft"), k("ArrowRight")], scope: "modal", scopeName: "module-panel", group: "Pickers and menus", label: "Move between the group list and the entry list in a module panel", widget: true, fixed: true },
  { id: "w.panel.search", keys: [k("Escape")], scope: "modal", scopeName: "module-panel", group: "Pickers and menus", label: "Clear the module search, then close the panel", widget: true, fixed: true },
  { id: "w.chart.move", keys: [k("ArrowLeft"), k("ArrowRight")], scope: "screen", scopeName: "chart", group: "Charts", label: "Move between data points on a focused chart", widget: true, fixed: true },
  { id: "w.chart.clear", keys: [k("Escape")], scope: "screen", scopeName: "chart", group: "Charts", label: "Clear the inspected data point", widget: true, fixed: true },
  { id: "w.pos.search", keys: [k("Enter")], scope: "screen", scopeName: "pos-search", group: "Counter billing", label: "In item search: add the exact match, or the first match", widget: true, fixed: true },
  { id: "w.pos.searchClear", keys: [k("Escape")], scope: "screen", scopeName: "pos-search", group: "Counter billing", label: "In item search: clear the search", widget: true, fixed: true },
  { id: "w.pos.validate", keys: [k("Enter")], scope: "screen", scopeName: "pos-codes", group: "Counter billing", label: "In a coupon or card field: check the code", widget: true, fixed: true },
];

export const BINDING_BY_ID: ReadonlyMap<string, BindingDef> = new Map(BINDINGS.map((b) => [b.id, b]));
