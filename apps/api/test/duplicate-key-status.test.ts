import { afterAll, beforeAll, expect, it } from "vitest";
import { testApp } from "./helpers.js";

// A unique index the caller runs into is the caller's answer to give, not a server fault. Thirty-odd write
// paths catch SQLSTATE 23505 by hand and answer 409 with a name for what clashed, but a path that forgets to
// reached the generic handler and came back 500 "internal": the caller is told the server broke, retries, and
// breaks it again. The handler now answers 409 for any duplicate key that nothing nearer caught, the same way
// it already answers 400 for an impossible date (22007) or an over-large figure (22003).
//
// The path used here needs no concurrency. A fixed-asset class creates its own ledger account, and
// fixedAssetLedger looks an existing one up by exact name (services/assets.ts:33) while the index on accounts
// is over lower(name). So a second class whose name differs only in case finds no account to reuse, inserts
// one, and hits accounts_company_id_lower_name with nothing in between to catch it.
let t: Awaited<ReturnType<typeof testApp>>, cookie: string;
const makeClass = (name: string) =>
  t.call(cookie, "POST", "/assets/classes", { name, lifeYears: "5", itBlock: "Plant", itRate: "15", method: "slm" });

beforeAll(async () => {
  t = await testApp();
  cookie = (await t.signup("duplicate-key-status")).cookie;
});
afterAll(() => t?.close());

it("answers a duplicate key with a conflict instead of an internal error", async () => {
  expect((await makeClass("Weaving Plant")).status).toBe(201);

  const clash = await makeClass("weaving plant");

  expect(clash.status, JSON.stringify(clash.body)).toBe(409);
  expect(clash.body.error).not.toBe("internal");
  // Nothing of the refused class survives: the whole request is one transaction, so the account the second
  // call managed to name is rolled back with it.
  const classes = (await t.call(cookie, "GET", "/assets/classes")).body as { name: string }[];
  expect(classes.map((c) => c.name)).toEqual(["Weaving Plant"]);
});

// The clash above is raised by the database, not by a route's own check. The nearer, named conflicts must keep
// their own codes rather than collapse into the generic one, or a screen loses the message it shows.
it("leaves a conflict a write path names itself alone", async () => {
  const repeat = await makeClass("Weaving Plant");

  expect(repeat.status).toBe(409);
  expect(repeat.body.error).toBe("class_exists");
});
