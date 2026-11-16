/**
 * Alt+C and Alt+A on a picker open the master record screen in a new tab, so the form you are filling keeps its draft.
 * When this tab gets focus back, `onReturn` runs once (the form asks the server for fresh picker options).
 */
export function openMaster(href: string, onReturn: () => void): void {
  window.open(href, "_blank", "noopener");
  const back = () => { window.removeEventListener("focus", back); onReturn(); };
  window.addEventListener("focus", back);
}

/** The master screens a picker can send you to. */
export const MASTER_HREF = {
  customer: "/masters/customers",
  supplier: "/masters/suppliers",
  item: "/inventory/items",
} as const;
