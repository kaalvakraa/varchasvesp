/** Fields Enter walks through, in page order: text, number, date and search boxes, picker boxes and selects (not buttons, checkboxes or hidden boxes). */
export const FIELD = "input:not([type=hidden]):not([type=checkbox]):not([type=radio]):not([type=button]):not([type=submit]):not([type=file]):not([disabled]):not([readonly]):not([data-enter-skip]), select:not([disabled]):not([data-enter-skip])";

const visible = (el: HTMLElement) => !!(el.offsetWidth || el.offsetHeight || el.getClientRects().length);

export function formFields(root: HTMLElement): HTMLElement[] {
  return [...root.querySelectorAll<HTMLElement>(FIELD)].filter(visible);
}

/** After a row is added, the cursor goes to its first field. Runs once the new row is on screen. */
export function focusLastRow(form: HTMLElement | null) {
  requestAnimationFrame(() => {
    const rows = form?.querySelectorAll<HTMLElement>("tr[data-key]");
    rows?.[rows.length - 1]?.querySelector<HTMLElement>(FIELD)?.focus();
  });
}

/** Moves the cursor to the field after `from` inside its form. Does nothing outside a form or after the last field. */
export function focusNextField(from: HTMLElement): void {
  const form = from.closest("form");
  if (!form) return;
  const all = formFields(form);
  const at = all.indexOf(from);
  if (at >= 0) all[at + 1]?.focus();
}
