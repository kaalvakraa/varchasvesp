"use client";

import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useCallback, useRef, type Dispatch, type RefObject, type SetStateAction } from "react";
import { isWorkspaceDirty } from "@/lib/workspace-dirty";
import { useToast } from "../Toast";
import { focusLastRow, formFields } from "@/lib/shortcuts/field-nav";
import { useShortcutSet } from "./ShortcutProvider";

export { focusLastRow };

export type SaveIntent = "view" | "new" | "print";

export interface DocumentFormKeys<T extends { key: number } = { key: number }> {
  /** The entry form. Save falls back to submitting it, Cancel to the button marked data-cancel, and row removal looks inside it. */
  formRef: RefObject<HTMLFormElement | null>;
  /** Ctrl+S. Default: submit the form. */
  onSave?: (() => void) | undefined;
  /** Ctrl+Enter. true binds the standard "save, then open a blank form" (the form reads takeIntent() when it saves). A function replaces it. */
  onSaveNew?: (() => void) | true | undefined;
  /** Ctrl+P. A form without a print page does not bind it. */
  onSavePrint?: (() => void) | undefined;
  /** F3, and Enter after the last cell of the item grid. */
  onAddRow?: (() => void) | undefined;
  /** F12 (or Alt+K): the dispatch and terms panel, for forms that have one. */
  onDispatch?: (() => void) | undefined;
  /**
   * The item rows. Ctrl+Delete removes the row holding the cursor (never the only row), a toast offers Undo, and Ctrl+Z brings the row back
   * when the cursor is not in a text box. Rows need a data-key attribute equal to their key.
   */
  rows?: { lines: T[]; setLines: Dispatch<SetStateAction<T[]>> } | undefined;
  /** Esc. Default: press the button marked data-cancel, after asking when the screen holds unsaved work. */
  onCancel?: (() => void) | undefined;
  /** Enter and Shift+Enter move between fields. Default true; a form that wants Enter to submit sets false. */
  enterMoves?: boolean | undefined;
}

/**
 * One set of keys for every entry form (invoice, bill, voucher, challan, return, credit note...). A form supplies only the
 * handlers it has; a key it has no handler for is not bound there. The keys themselves live in the catalogue (doc.*), so
 * they are the same everywhere, can be remapped in one place and show up in the help list.
 * They work from anywhere on the screen, not only while focus is inside the form; an open dialog traps them, and an open
 * picker closes on Esc before the form's own Esc runs.
 * Returns takeIntent() (a form calls it when it saves; it says whether the save was asked for with Ctrl+Enter, "new", or the plain way, "view")
 * and finish(), which sends the saved form to its document page or to a fresh blank form.
 */
export function useDocumentFormShortcuts<T extends { key: number }>(o: DocumentFormKeys<T>) {
  const t = useTranslations();
  const router = useRouter();
  const { toast } = useToast();
  const intent = useRef<SaveIntent>("view");
  const takeIntent = useCallback((): SaveIntent => { const v = intent.current; intent.current = "view"; return v; }, []);
  /** Where a saved form goes: its document page, or (after Ctrl+Enter) a fresh blank form with a toast that links to what was just saved. */
  const finish = (kind: SaveIntent, to: { detail: string; fresh: string; doc: string }) => {
    if (kind === "new") {
      toast({ title: t("common.saved"), detail: to.doc, action: { label: t("sales.openIt"), href: to.detail } });
      router.push(`${to.fresh}${to.fresh.includes("?") ? "&" : "?"}n=${Date.now()}`);
    } else router.push(to.detail);
  };
  const removed = useRef<{ row: T; index: number } | null>(null);
  const restore = () => {
    const r = removed.current;
    if (!r || !o.rows) return false;
    removed.current = null;
    o.rows.setLines((ls) => { const next = [...ls]; next.splice(Math.min(r.index, next.length), 0, r.row); return next; });
    focusLastRow(null);
  };
  const removeRow = (key: number) => {
    const rows = o.rows;
    if (!rows || rows.lines.length <= 1) return false;
    const index = rows.lines.findIndex((l) => l.key === key);
    if (index < 0) return false;
    removed.current = { row: rows.lines[index]!, index };
    rows.setLines((ls) => ls.filter((l) => l.key !== key));
    toast({ title: t("shortcuts.rowRemoved"), action: { label: t("shortcuts.undo"), onClick: () => { restore(); } } });
  };
  const latest = useRef(o);
  latest.current = o;
  /** A number box holding a calculation (12*4+3) is worked out first, so the save sees its result and not the sum. */
  const settled = (fn: () => void) => {
    const a = document.activeElement as HTMLElement | null;
    if (a?.matches?.("input[data-numeric=managed]")) {
      // Leaving the box is what works the sum out. The explicit focusout makes sure of it even when the window itself is not focused.
      a.dispatchEvent(new FocusEvent("focusout", { bubbles: true }));
      a.blur();
      setTimeout(fn, 0);
    } else fn();
  };
  const submit = (kind: SaveIntent) => settled(() => { intent.current = kind; latest.current.formRef.current?.requestSubmit(); });
  const saveNew = o.onSaveNew;

  /** Enter moves to the next field, Shift+Enter to the previous one; after the last cell of the item grid Enter adds a row. */
  const move = (dir: 1 | -1) => (e: KeyboardEvent) => {
    const form = o.formRef.current;
    const el = document.activeElement as HTMLElement | null;
    if (o.enterMoves === false || !form || !el || !form.contains(el)) return false;
    if (el.tagName === "TEXTAREA" || el.tagName === "BUTTON" || el.tagName === "A" || (el as HTMLInputElement).type === "submit") return false;
    // A picker handles Enter itself: it opens when closed and, when open, chooses the highlighted result and moves on.
    if (el.getAttribute("role") === "combobox") return false;
    if (e.defaultPrevented) return false;
    const all = formFields(form);
    const at = all.indexOf(el);
    if (at < 0) return false;
    if (dir === 1 && o.onAddRow) {
      const grid = el.closest("tbody");
      if (grid && formFields(grid).at(-1) === el) { o.onAddRow(); return; }
    }
    const to = all[at + dir];
    if (!to) return false;
    to.focus();
    if (to instanceof HTMLInputElement) to.select?.();
  };

  useShortcutSet([
    { id: "doc.save", handler: () => { if (o.onSave) settled(() => latest.current.onSave?.()); else submit("view"); } },
    { id: "doc.saveNew", enabled: !!saveNew, handler: () => { if (o.onSaveNew === true) submit("new"); else settled(() => { const f = latest.current.onSaveNew; if (typeof f === "function") f(); }); } },
    { id: "doc.savePrint", enabled: !!o.onSavePrint, handler: () => settled(() => latest.current.onSavePrint?.()) },
    { id: "doc.addRow", enabled: !!o.onAddRow, handler: () => o.onAddRow?.() },
    { id: "doc.dispatch", enabled: !!o.onDispatch, handler: () => o.onDispatch?.() },
    {
      id: "doc.removeRow", enabled: !!o.rows,
      handler: () => {
        const row = (document.activeElement as HTMLElement | null)?.closest?.("tr[data-key]");
        if (!row || !o.formRef.current?.contains(row)) return false;
        return removeRow(Number(row.getAttribute("data-key"))) === false ? false : undefined;
      },
    },
    {
      id: "doc.restoreRow", enabled: !!o.rows,
      handler: () => {
        const a = document.activeElement;
        if (!removed.current || (a && a !== document.body && !o.formRef.current?.contains(a))) return false;
        return restore() === false ? false : undefined;
      },
    },
    { id: "doc.nextField", enabled: o.enterMoves !== false, handler: move(1) },
    { id: "doc.prevField", enabled: o.enterMoves !== false, handler: move(-1) },
    {
      id: "doc.cancel",
      handler: () => {
        if (o.onCancel) { o.onCancel(); return; }
        const cancel = o.formRef.current?.querySelector<HTMLElement>("[data-cancel]");
        if (!cancel) return false;
        if (isWorkspaceDirty() && !window.confirm(t("drawer.discard"))) return;
        cancel.click();
      },
    },
  ]);

  return { takeIntent, finish };
}
