export type ListMove = "down" | "up" | "pageDown" | "pageUp" | "home" | "end";

/**
 * Where the active row goes for a key. `current` is -1 when no row is active yet: Down or PageDown then picks the first row, Up or PageUp the last.
 * The result is always a real row index (or -1 when the list is empty).
 */
export function nextIndex(current: number, count: number, move: ListMove, page = 10): number {
  if (count <= 0) return -1;
  const last = count - 1;
  const clamp = (i: number) => Math.max(0, Math.min(last, i));
  switch (move) {
    case "home": return 0;
    case "end": return last;
    case "down": return current < 0 ? 0 : clamp(current + 1);
    case "up": return current < 0 ? last : clamp(current - 1);
    case "pageDown": return current < 0 ? 0 : clamp(current + Math.max(1, page));
    case "pageUp": return current < 0 ? last : clamp(current - Math.max(1, page));
  }
}

/** What counts as the list on a page: the first table in the main area that is not inside a form, a dialog or a marked-off region and has body rows. */
export const LIST_ROW = "tbody > tr";
export const LIST_EXCLUDE = "form, [role=dialog], [data-no-list-keys]";
