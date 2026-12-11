import { canReview } from "@varchasv/domain";
import { forbidden } from "./errors.js";

/**
 * Maker-checker: whoever raised an entry may not be the one who signs it off. `canReview` is the shared
 * rule (packages/domain/src/closecockpit.ts), already used for close workpapers; this applies it to the
 * other approvals that post to the books.
 *
 * A business run by one person would otherwise be stuck, so `special.approveOwnEntry` lifts the bar. No
 * built-in role below owner and administrator carries it, and the caller records the override on the
 * audit row, so self-approval stays a visible decision rather than the default.
 *
 * Returns true when the entry was self-approved under the override, for the audit row to say so.
 */
export function checkerIsNotMaker(
  actor: { userId: string; permissions?: ReadonlySet<string> | undefined },
  preparedBy: string | null,
  code: string,
): boolean {
  if (canReview(preparedBy, actor.userId)) return false;
  if (!actor.permissions?.has("special.approveOwnEntry")) throw forbidden(code);
  return true;
}
