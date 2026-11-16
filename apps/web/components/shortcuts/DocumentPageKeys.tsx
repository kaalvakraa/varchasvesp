"use client";

import { useShortcutSet } from "./ShortcutProvider";

function press(action: string) {
  const el = document.querySelector<HTMLElement>(`[data-doc-action="${action}"]`);
  if (!el || (el as HTMLButtonElement).disabled) return false;
  el.click();
}

/**
 * Alt+X and Alt+2 on a posted document's page. The page already shows its own Cancel or Duplicate control only to someone
 * who may use it, and marks it data-doc-action; these keys press that control. A page without one leaves the key alone.
 * Cancel opens the cancel form, which still asks for a reason, so nothing is cancelled by the key alone.
 */
export function DocumentPageKeys() {
  useShortcutSet([
    { id: "page.cancel", handler: () => press("cancel") },
    { id: "page.duplicate", handler: () => press("duplicate") },
  ]);
  return null;
}
