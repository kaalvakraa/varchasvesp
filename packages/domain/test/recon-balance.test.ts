import { expect, test } from "vitest";
import { reconciliationBalance } from "../src/recon-balance.js";

const base = { ledgerOpening: "100", ledgerClosing: "150", statementOpening: "100", statementClosing: "180", statementMovement: "80", items: [{ side: "theirs" as const, amount: "30", status: "unmatched", reasonCode: "timing", ownerId: "reviewer" }] };
test("bridges closing balances with signed timing differences without pretending the books agree", () => {
  expect(reconciliationBalance(base)).toMatchObject({ balanceDifference: "30.00", timingAdjustment: "30.00", unexplained: "0.00", status: "timing_differences" });
});
test("missing opening/closing inputs stay unknown, never silently zero", () => {
  expect(reconciliationBalance({ ...base, statementOpening: null, statementClosing: null })).toMatchObject({ statementClosing: null, balanceDifference: null, unexplained: null, status: "transaction_only" });
});
test("opening differences and tolerated matches remain unexplained until reviewed", () => {
  expect(reconciliationBalance({ ...base, statementOpening: "120", statementClosing: "170.25", statementMovement: "50.25", items: [{ side: "theirs", amount: "0.25", status: "matched" }] })).toMatchObject({ openingDifference: "20.00", matchingDifference: "0.25", unexplained: "20.25", status: "needs_review" });
});
test("assigning an owner and a correction reason does not post an accounting adjustment", () => {
  expect(reconciliationBalance({ ...base, items: [{ ...base.items[0]!, reasonCode: "wrong_amount" }] })).toMatchObject({ proposedAdjustment: "30.00", unexplained: "0.00", status: "needs_review" });
});
test("statement control totals and later changes in the books block agreement", () => {
  expect(reconciliationBalance({ ...base, statementMovement: "81" }).statementControlDifference).toBe("-1.00");
  expect(reconciliationBalance({ ...base, ledgerClosing: "180", items: [], ledgerChanged: true }).status).toBe("books_changed");
});
test("zero net differences do not hide unassigned exceptions", () => {
  expect(reconciliationBalance({ ...base, statementClosing: "150", statementMovement: "50", items: [{ side: "ours", amount: "30", status: "unmatched" }, { side: "theirs", amount: "30", status: "unmatched" }] }).status).toBe("needs_review");
});
test("offsetting tolerances in separate match groups still need review", () => {
  expect(reconciliationBalance({ ...base, statementClosing: "150", statementMovement: "50", items: [{ side: "ours", amount: "0.25", status: "matched", groupId: "a" }, { side: "theirs", amount: "0.25", status: "matched", groupId: "b" }] }).status).toBe("needs_review");
});
