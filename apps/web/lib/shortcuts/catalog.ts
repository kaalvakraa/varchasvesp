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
  { id: "global.help", keys: [k("Shift+Slash"), k("Ctrl+Slash")], scope: "global", scopeName: "global", group: "Navigation", label: "Show the keyboard shortcuts", description: "The keys that work on this screen first, then the rest. ? works when you are not typing.", trapExempt: true },
  { id: "global.search", keys: [k("F2")], scope: "global", scopeName: "global", group: "Navigation", label: "Search", description: "Open Go To when you are not typing in a box.", allowInInput: false },
  { id: "global.new.contra", keys: [k("F4")], scope: "global", scopeName: "global", group: "Create", label: "New contra voucher", permission: "accounts.create", allowInInput: true },
  { id: "global.new.payment", keys: [k("F5")], scope: "global", scopeName: "global", group: "Create", label: "New payment voucher", permission: "accounts.create", allowInInput: true },
  { id: "global.new.receipt", keys: [k("F6")], scope: "global", scopeName: "global", group: "Create", label: "New receipt voucher", permission: "accounts.create", allowInInput: true },
  { id: "global.new.journal", keys: [k("F7")], scope: "global", scopeName: "global", group: "Create", label: "New journal voucher", permission: "accounts.create", allowInInput: true },
  { id: "global.new.sales", keys: [k("F8")], scope: "global", scopeName: "global", group: "Create", label: "New sales invoice", permission: "sales.create", allowInInput: true },
  { id: "global.new.purchase", keys: [k("F9")], scope: "global", scopeName: "global", group: "Create", label: "New purchase bill", permission: "purchase.create", allowInInput: true },
  { id: "global.new.credit", keys: [k("Ctrl+F8")], scope: "global", scopeName: "global", group: "Create", label: "Credit notes", description: "Opens the credit notes list. A credit note is raised from the sales invoice it corrects.", permission: "sales.create", allowInInput: true },
  { id: "global.new.debit", keys: [k("Ctrl+F9")], scope: "global", scopeName: "global", group: "Create", label: "Purchase returns (debit notes)", description: "Opens the purchase returns list. A return is raised from the purchase bill it corrects.", permission: "purchase.create", allowInInput: true },
  { id: "global.other", keys: [k("F10")], scope: "global", scopeName: "global", group: "Create", label: "Other vouchers", description: "Pick from orders, challans, stock journals, transfers and more.", allowInInput: true },
  { id: "global.workDate", keys: [k("Alt+F2")], scope: "global", scopeName: "global", group: "Navigation", label: "Change the working date", permission: "special.changeDate", allowInInput: true, note: "Alt+F2 opens the run dialog on some Linux desktops." },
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

  { id: "doc.restoreRow", keys: [k("Ctrl+Z")], scope: "screen", scopeName: "document", group: "Entry forms", label: "Bring back the row just removed", description: "Only when the cursor is not in a text box (a text box keeps its own undo). A toast also offers Undo.", allowInInput: false },

  // ---------------------------------------------------------------- lists and reports
  { id: "list.down", keys: [k("ArrowDown")], scope: "screen", scopeName: "list", group: "Lists and reports", label: "Next row", allowInInput: false, allowRepeat: true },
  { id: "list.up", keys: [k("ArrowUp")], scope: "screen", scopeName: "list", group: "Lists and reports", label: "Previous row", allowInInput: false, allowRepeat: true },
  { id: "list.pageDown", keys: [k("PageDown")], scope: "screen", scopeName: "list", group: "Lists and reports", label: "Down one page", allowInInput: false, allowRepeat: true },
  { id: "list.pageUp", keys: [k("PageUp")], scope: "screen", scopeName: "list", group: "Lists and reports", label: "Up one page", allowInInput: false, allowRepeat: true },
  { id: "list.home", keys: [k("Home")], scope: "screen", scopeName: "list", group: "Lists and reports", label: "First row", allowInInput: false },
  { id: "list.end", keys: [k("End")], scope: "screen", scopeName: "list", group: "Lists and reports", label: "Last row", allowInInput: false },
  { id: "list.open", keys: [k("Enter")], scope: "screen", scopeName: "list", group: "Lists and reports", label: "Open the highlighted row", description: "A ledger opens its vouchers, a voucher opens its page.", allowInInput: false },
  { id: "list.back", keys: [k("Escape")], scope: "screen", scopeName: "list", group: "Lists and reports", label: "Back up one level", description: "The list you return to keeps its highlighted row and position.", allowInInput: false, fixed: true },
  { id: "list.filter", keys: [k("Slash")], scope: "screen", scopeName: "list", group: "Lists and reports", label: "Go to the filter", description: "Esc clears the filter, then returns to the list." },
  { id: "list.new", keys: [k("Alt+N")], scope: "screen", scopeName: "list", group: "Lists and reports", label: "New record", description: "In a list or master, starts a new one.", allowInInput: true },
  { id: "list.print", keys: [k("Ctrl+P")], scope: "screen", scopeName: "list", group: "Lists and reports", label: "Print this report", description: "In an entry form Ctrl+P is Save and print instead.", allowInInput: true },
  { id: "list.export", keys: [k("Alt+E")], scope: "screen", scopeName: "list", group: "Lists and reports", label: "Export", description: "Opens the export menu where the report has one.", allowInInput: true, note: "Alt+E opens the browser menu on Chrome and Edge for Windows; remap it if the menu opens." },
  { id: "list.email", keys: [k("Alt+M")], scope: "screen", scopeName: "list", group: "Lists and reports", label: "Email", description: "Only where a report offers it (none do yet).", allowInInput: true },

  // ---------------------------------------------------------------- a posted document's page
  { id: "page.cancel", keys: [k("Alt+X")], scope: "screen", scopeName: "document-page", group: "Document page", label: "Cancel this document", description: "Opens the cancel form, which asks for a reason. Only where the page offers Cancel and you may use it.", allowInInput: true, destructive: true },
  { id: "page.duplicate", keys: [k("Alt+2")], scope: "screen", scopeName: "document-page", group: "Document page", label: "Duplicate into a new draft", description: "Only where the page offers Duplicate.", allowInInput: true, note: "Alt+number switches browser tabs on Linux Chrome and Firefox." },

  // ---------------------------------------------------------------- pickers
  { id: "picker.create", keys: [k("Alt+C")], scope: "modal", scopeName: "picker", group: "Pickers and menus", label: "Create a new master from the picker", description: "Party, item or ledger. Opens it in a new tab so your draft stays; the picker refreshes when you come back.", allowInInput: true },
  { id: "picker.alter", keys: [k("Alt+A")], scope: "modal", scopeName: "picker", group: "Pickers and menus", label: "Alter the master behind the picker", description: "Opens its master list in a new tab.", allowInInput: true },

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
