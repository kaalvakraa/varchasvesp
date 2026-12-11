import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { testApp } from "./helpers.js";

// QA-D-009, QA-B-005: an amount or a day count sent as a JSON number is held to the same rule as the same value
// sent as text. Before, the text "1234.567" was refused but the number 1234.567 was stored as 1234.57, and a
// 2.3-day figure that the text rule refuses (half days only) was accepted as a number.
//
// The employee id is random: a body that passes validation reaches the service and is refused there as
// not_found (404), so a 400 can only come from the schema.
let t: Awaited<ReturnType<typeof testApp>>;
let c: string;
const nobody = crypto.randomUUID();

beforeAll(async () => {
  t = await testApp();
  c = (await t.signup("numrules")).cookie as string;
});
afterAll(() => t.close());

const issue = (r: { status: number; body: { issues?: { message: string }[] } }) => (r.status === 400 ? r.body.issues?.[0]?.message : `status ${r.status}`);

describe("an amount as a JSON number keeps to two decimal places", () => {
  const loan = (amount: unknown) => t.call(c, "POST", `/employees/${nobody}/loan-requests`, { kind: "advance", amount, instalment: "100" });

  it("refuses 1234.567 as a number, as it refuses the text", async () => {
    expect(issue(await loan("1234.567"))).toBe("invalid_amount");
    expect(issue(await loan(1234.567))).toBe("invalid_amount");
  });

  it("accepts 1234.56 and 1234.5 whichever way they are sent", async () => {
    for (const v of [1234.56, "1234.56", 1234.5, 1234]) expect((await loan(v)).status).toBe(404);
  });
});

describe("a day count as a JSON number keeps to whole or half days", () => {
  const openings = (days: unknown) => t.call(c, "PUT", `/employees/${nobody}/leave-openings`, { leaveTypeId: crypto.randomUUID(), fy: "2026-27", days });

  it("refuses 2.3 as a number, as it refuses the text", async () => {
    expect(issue(await openings("2.3"))).toBe("invalid_days");
    expect(issue(await openings(2.3))).toBe("invalid_days");
  });

  it("accepts 2.5 and 3 as numbers (and an unknown employee is then not found, not a server error)", async () => {
    for (const v of [2.5, 3, "2.5"]) expect((await openings(v)).status).toBe(404);
  });
});
