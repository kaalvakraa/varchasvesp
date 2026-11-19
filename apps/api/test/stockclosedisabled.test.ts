import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { businessDate } from "@varchasv/domain";
import { testApp } from "./helpers.js";

// The closing-stock journal is on by default and is switched off with ENABLE_STOCK_CLOSE_JOURNAL=false.
let t: Awaited<ReturnType<typeof testApp>>;
let owner: string;

beforeAll(async () => { process.env.ENABLE_STOCK_CLOSE_JOURNAL = "false"; t = await testApp(); owner = (await t.signup("stockclosedisabled")).cookie; });
afterAll(() => t.close());

describe("closing-stock journal switch", () => {
  it("is refused while switched off and the report says so", async () => {
    const report = await t.call(owner, "GET", `/reports/stock-ledger-reconciliation?asOf=${businessDate()}`);
    expect(report.body).toMatchObject({ postingEnabled: false });
    const post = await t.call(owner, "POST", "/inventory/stock-ledger-reconciliations", { asOf: businessDate(), reason: "should not post", });
    expect(post.status).toBe(409);
    expect(post.body.error).toBe("stock_close_disabled");
  });
});
