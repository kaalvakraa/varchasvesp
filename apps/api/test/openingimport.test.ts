import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { testApp } from "./helpers.js";

/**
 * Opening balances (QA-C-001).
 *
 * An opening set is a set of journal entries like any other: the debits must equal the credits, or the
 * trial balance never balances again. The importer used to compute the difference, show it on the screen
 * as advice ("They differ by {amount}: check the sheet before importing") and then commit anyway. The
 * review database is the result: a Closing Stock opening of Rs 21,57,220 with no credit against it, so the
 * trial balance is out by exactly that, the balance sheet does not balance, and the year-end gate is
 * permanently blocked.
 *
 * The check is on the **resulting** opening set, not on the sheet, because openings are legitimately
 * imported in several sheets and corrected one ledger at a time. What may not happen is leaving the books
 * unbalanced once a sheet is committed.
 *
 * An earlier version of this file asserted the old behaviour - it committed a sheet with debits 17,000
 * against credits 8,000 and checked the openings were written. That test encoded the defect, so it is
 * rewritten here rather than patched.
 */
let t: Awaited<ReturnType<typeof testApp>>;
let c: string;
const get = async (url: string) => (await t.call(c, "GET", url)).body;
const post = (url: string, body: unknown) => t.call(c, "POST", url, body);
const openingOf = async (name: string) =>
  Number(((await get("/accounts")) as { name: string; openingBalance: string }[]).find((a) => a.name === name)?.openingBalance ?? 0);

beforeAll(async () => {
  t = await testApp();
  c = (await t.signup("openimport")).cookie as string;
  const groups = (await get("/accounts/groups")) as { id: string; key: string }[];
  await post("/accounts", { name: "Open Shop", groupId: groups.find((g) => g.key === "sundry_debtors")!.id, stateCode: "27" });
  await post("/accounts", { name: "Open Mill", groupId: groups.find((g) => g.key === "sundry_creditors")!.id, stateCode: "27" });
});
afterAll(() => t.close());

describe("opening balances import", () => {
  const lopsided = [{ name: "Open Shop", debit: "12,500" }, { name: "Open Mill", credit: "8000" }, { name: "Cash", debit: "4500" }];
  const balanced = [...lopsided, { name: "Owner's Capital", credit: "9000" }];

  it("shows each row and the control totals on a dry run, and writes nothing", async () => {
    const r = await post("/import/opening-balances", { rows: lopsided, dryRun: true });
    expect(r.status, JSON.stringify(r.body)).toBe(200);
    expect(r.body.results.map((x: { status: string }) => x.status)).toEqual(["update", "update", "update"]);
    // `difference` is the sheet's own; `resultingDifference` is what the books would be left out by, which
    // is the number that decides whether the import is allowed.
    expect(r.body.totals).toEqual({ debit: "17000.00", credit: "8000.00", difference: "9000.00", resultingDifference: "9000.00" });
    expect(await openingOf("Open Shop")).toBe(0);
  });

  it("refuses to commit a sheet that would leave the books out of balance", async () => {
    const r = await post("/import/opening-balances", { rows: lopsided, dryRun: false });
    expect(r.status).toBe(400);
    expect(r.body.error).toBe("opening_balances_unbalanced");
    // The amount is not on the error - the API returns a code and nothing else (`app.ts:213`). The dry
    // run above is where the figure is shown, which is before anyone can commit.
    // Nothing was written: a refused import leaves the books exactly as they were.
    expect(await openingOf("Open Shop")).toBe(0);
    expect(await openingOf("Open Mill")).toBe(0);
    expect((await get("/reports/trial-balance")).openingDifference).toBe("0.00");
  });

  it("sets debits as positive and credits as negative when the set balances", async () => {
    const r = await post("/import/opening-balances", { rows: balanced, dryRun: false });
    expect(r.status, JSON.stringify(r.body)).toBe(200);
    expect(r.body.totals).toMatchObject({ debit: "17000.00", credit: "17000.00", resultingDifference: "0.00" });
    expect(await openingOf("Open Shop")).toBe(12500);
    expect(await openingOf("Open Mill")).toBe(-8000);
    expect(await openingOf("Owner's Capital")).toBe(-9000);
    expect((await get("/reports/trial-balance")).openingDifference).toBe("0.00");
  });

  it("accepts a later sheet that only moves figures between ledgers", async () => {
    // Debits 17,000 and no credits at all on this sheet, yet the books stay balanced because these two
    // ledgers already carried 17,000 of debit between them. The check is on the result, not the sheet.
    const r = await post("/import/opening-balances", { rows: [{ name: "Open Shop", debit: "13500" }, { name: "Cash", debit: "3500" }], dryRun: false });
    expect(r.status, JSON.stringify(r.body)).toBe(200);
    expect(r.body.totals).toMatchObject({ difference: "17000.00", resultingDifference: "0.00" });
    expect(await openingOf("Open Shop")).toBe(13500);
    expect(await openingOf("Cash")).toBe(3500);
    expect((await get("/reports/trial-balance")).openingDifference).toBe("0.00");
  });

  it("commits an unbalanced set when told to, and records that someone decided it", async () => {
    // Openings do not only arrive through this sheet: `POST /accounts` sets one ledger at a time, the party
    // import carries an opening per party, the item import brings opening stock. A business being set up is
    // out of balance at nearly every step in between, so a refusal that could not be overridden would
    // blame this door for an imbalance the others created. The override is deliberate and leaves a trace.
    const r = await post("/import/opening-balances", { rows: [{ name: "Open Shop", debit: "20000" }], dryRun: false, allowUnbalanced: true });
    expect(r.status, JSON.stringify(r.body)).toBe(200);
    expect(r.body.totals.resultingDifference).toBe("6500.00");
    expect(await openingOf("Open Shop")).toBe(20000);
    expect((await get("/reports/trial-balance")).openingDifference).toBe("6500.00");
    const entry = ((await get("/audit-log?limit=50")) as { entity: string; after: Record<string, unknown> | null }[])
      .find((e) => e.entity === "import" && e.after?.kind === "opening_balances" && e.after?.allowedUnbalanced === true);
    expect(entry, "the override should be on the audit row").toBeTruthy();
    expect(entry!.after).toMatchObject({ resultingDifference: "6500.00", allowedUnbalanced: true });
    // Put it back, so the balance assertions above are not left broken for anything reading this business.
    expect((await post("/import/opening-balances", { rows: [{ name: "Open Shop", debit: "13500" }], dryRun: false })).status).toBe(200);
    expect((await get("/reports/trial-balance")).openingDifference).toBe("0.00");
  });

  it("flags an unknown ledger, a row with both sides, a repeated ledger and a missing amount, and refuses to commit with errors", async () => {
    const bad = [{ name: "Nobody" , debit: "1" }, { name: "Open Shop", debit: "1", credit: "1" }, { name: "Open Mill", debit: "5" }, { name: "open mill", debit: "5" }, { name: "Cash" }];
    const dry = await post("/import/opening-balances", { rows: bad, dryRun: true });
    expect(dry.body.results.map((x: { error?: string }) => x.error)).toEqual(["account_not_found", "one_side_only", undefined, "duplicate_row", "amount_required"]);
    // A row error is reported before the balance check: fix what is wrong with the sheet first.
    expect((await post("/import/opening-balances", { rows: bad, dryRun: false })).body.error).toBe("fix_errors_first");
  });
});
