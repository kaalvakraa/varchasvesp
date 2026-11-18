/**
 * The document inbox: papers that have arrived and still need someone to deal with them. A paper is new until someone takes it, then
 * assigned to a person, and ends filed (entered into the books, with the number it was entered as) or rejected (with a reason). A closed
 * paper can be opened again.
 */
export const INBOX_KINDS = ["purchase_bill", "receipt", "bank_statement", "notice", "other"] as const;
export type InboxKind = (typeof INBOX_KINDS)[number];
export const INBOX_STATUSES = ["new", "assigned", "filed", "rejected"] as const;
export type InboxStatus = (typeof INBOX_STATUSES)[number];
export type InboxAction = "assign" | "file" | "reject" | "reopen";

const NEXT: Record<InboxAction, readonly InboxStatus[]> = {
  assign: ["new", "assigned"],
  file: ["new", "assigned"],
  reject: ["new", "assigned"],
  reopen: ["filed", "rejected"],
};

/** Whether an action may be taken on a paper in this status. */
export const canAct = (status: string, action: InboxAction) => (NEXT[action] as readonly string[]).includes(status);

export const statusAfter = (action: InboxAction): InboxStatus => (action === "assign" ? "assigned" : action === "file" ? "filed" : action === "reject" ? "rejected" : "new");

/** Whole days a paper has waited, counted from the day it arrived to `today`. Filed and rejected papers are not waiting. */
export function waitingDays(status: string, arrivedOn: string, today: string): number | null {
  if (status === "filed" || status === "rejected") return null;
  return Math.max(0, Math.round((Date.parse(`${today}T00:00:00Z`) - Date.parse(`${arrivedOn}T00:00:00Z`)) / 86_400_000));
}

/** A paper with the same content as an earlier one is flagged, not refused: the same bill can truly arrive twice (by post and by mail). */
export function duplicateOf(sha: string, earlier: readonly { id: string; sha256: string }[]): string | null {
  return earlier.find((e) => e.sha256 === sha)?.id ?? null;
}
