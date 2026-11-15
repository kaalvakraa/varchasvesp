import { dec, money } from "./money.js";

interface BalanceItem {
  side: "ours" | "theirs"; amount: string; status: string;
  reasonCode?: string | null | undefined; ownerId?: string | null | undefined;
  groupId?: string | null | undefined;
}

/** Both sides use the same sign: customer receivable or supplier payable is positive. */
export function reconciliationBalance(input: {
  ledgerOpening: string; ledgerClosing: string; statementOpening?: string | null | undefined;
  statementClosing?: string | null | undefined; statementMovement: string;
  items: BalanceItem[]; ledgerChanged?: boolean | undefined;
}) {
  const signed = (i: BalanceItem) => dec(i.amount).mul(i.side === "theirs" ? 1 : -1);
  const sum = (predicate: (i: BalanceItem) => boolean) => input.items.filter(predicate).reduce((s, i) => s.plus(signed(i)), dec(0));
  const assigned = (i: BalanceItem) => Boolean(i.reasonCode && i.ownerId);
  const timing = sum((i) => i.status === "unmatched" && i.reasonCode === "timing" && assigned(i));
  const proposed = sum((i) => i.status === "unmatched" && i.reasonCode !== "timing" && assigned(i));
  const approved = sum((i) => i.status === "written_off");
  const matching = sum((i) => i.status === "matched");
  const matchedGroups = new Map<string, ReturnType<typeof dec>>();
  for (const item of input.items.filter((i) => i.status === "matched")) {
    const key = item.groupId ?? "ungrouped";
    matchedGroups.set(key, (matchedGroups.get(key) ?? dec(0)).plus(signed(item)));
  }
  const statementClosing = input.statementClosing == null ? null : dec(input.statementClosing);
  const delta = statementClosing?.minus(input.ledgerClosing) ?? null;
  const unexplained = delta?.minus(timing).minus(proposed).minus(approved) ?? null;
  const control = statementClosing && input.statementOpening != null ? statementClosing.minus(input.statementOpening).minus(input.statementMovement) : null;
  const open = input.items.filter((i) => i.status === "unmatched");
  const status = !statementClosing ? "transaction_only" : input.ledgerChanged ? "books_changed"
    : !unexplained!.isZero() || (control && !control.isZero()) || open.some((i) => !assigned(i) || i.reasonCode !== "timing") || [...matchedGroups.values()].some((v) => !v.isZero()) ? "needs_review"
      : open.length ? "timing_differences" : approved.isZero() && delta!.isZero() ? "agreed" : "adjustments_approved";
  return {
    ledgerOpening: money(input.ledgerOpening), ledgerClosing: money(input.ledgerClosing),
    statementOpening: input.statementOpening == null ? null : money(input.statementOpening),
    statementClosing: statementClosing ? money(statementClosing) : null,
    openingDifference: input.statementOpening == null ? null : money(dec(input.statementOpening).minus(input.ledgerOpening)),
    statementControlDifference: control ? money(control) : null,
    balanceDifference: delta ? money(delta) : null, timingAdjustment: money(timing), proposedAdjustment: money(proposed),
    approvedAdjustment: money(approved), matchingDifference: money(matching), unexplained: unexplained ? money(unexplained) : null, status,
    explainedClosing: money(dec(input.ledgerClosing).plus(timing).plus(proposed).plus(approved)),
  };
}
