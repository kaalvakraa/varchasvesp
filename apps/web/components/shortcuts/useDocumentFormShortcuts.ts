"use client";

import type { RefObject } from "react";
import { useShortcutSet } from "./ShortcutProvider";

export interface DocumentFormKeys {
  /** The entry form. Save falls back to submitting it, Cancel to the button marked data-cancel, and row removal looks inside it. */
  formRef: RefObject<HTMLFormElement | null>;
  /** Ctrl+S. Default: submit the form. */
  onSave?: (() => void) | undefined;
  /** Ctrl+Enter. A form without it simply does not bind the key. */
  onSaveNew?: (() => void) | undefined;
  /** Ctrl+P. */
  onSavePrint?: (() => void) | undefined;
  /** F3. */
  onAddRow?: (() => void) | undefined;
  /** F12 (or Alt+K): the dispatch and terms panel, for forms that have one. */
  onDispatch?: (() => void) | undefined;
  /** Ctrl+Delete: receives the data-key of the row holding the cursor. */
  onRemoveRow?: ((rowKey: number) => void) | undefined;
  /** Esc. Default: press the button marked data-cancel. The form asks before it throws away unsaved work. */
  onCancel?: (() => void) | undefined;
}

/**
 * One set of keys for every entry form (invoice, bill, voucher, challan, return, credit note...). A form supplies only the
 * handlers it has; a key it has no handler for is not bound there. The keys themselves live in the catalogue (doc.*), so
 * they are the same everywhere, can be remapped in one place and show up in the help list.
 * They work from anywhere on the screen, not only while focus is inside the form; an open dialog traps them, and an open
 * picker closes on Esc before the form's own Esc runs.
 */
export function useDocumentFormShortcuts(o: DocumentFormKeys) {
  useShortcutSet([
    { id: "doc.save", handler: () => { if (o.onSave) o.onSave(); else o.formRef.current?.requestSubmit(); } },
    { id: "doc.saveNew", enabled: !!o.onSaveNew, handler: () => o.onSaveNew?.() },
    { id: "doc.savePrint", enabled: !!o.onSavePrint, handler: () => o.onSavePrint?.() },
    { id: "doc.addRow", enabled: !!o.onAddRow, handler: () => o.onAddRow?.() },
    { id: "doc.dispatch", enabled: !!o.onDispatch, handler: () => o.onDispatch?.() },
    {
      id: "doc.removeRow", enabled: !!o.onRemoveRow,
      handler: () => {
        const row = (document.activeElement as HTMLElement | null)?.closest?.("tr[data-key]");
        if (!row || !o.formRef.current?.contains(row)) return false;
        o.onRemoveRow?.(Number(row.getAttribute("data-key")));
      },
    },
    {
      id: "doc.cancel",
      handler: () => {
        if (o.onCancel) { o.onCancel(); return; }
        const cancel = o.formRef.current?.querySelector<HTMLElement>("[data-cancel]");
        if (!cancel) return false;
        cancel.click();
      },
    },
  ]);
}
