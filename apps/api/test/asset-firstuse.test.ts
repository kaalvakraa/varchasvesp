import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { testApp } from "./helpers.js";

// C05: the asset-create API accepts a put-to-use date in a later year; the income-tax schedule must not depreciate the asset before that year, and must give it
// the correct band in the year it is first put to use, with the basis carried forward.
let t: Awaited<ReturnType<typeof testApp>>;
let c: string;
const id: Record<string, string> = {};
const get = async (url: string) => (await t.call(c, "GET", url)).body;
const post = (url: string, body: unknown) => t.call(c, "POST", url, body);

beforeAll(async () => {
  t = await testApp();
  c = (await t.signup("assetfirstuse", { gstin: "27AAPFU0939F1ZV" })).cookie as string;
  await t.call(c, "PUT", "/settings/preferences", { "txn.futurePostingDays": "365" });
  await post("/fiscal-years", { fromYear: 2026, toYear: 2028 });
  const groups = (await get("/accounts/groups")) as { id: string; key: string }[];
  id.bank = (await post("/accounts", { name: "HDFC Current", groupId: groups.find((g) => g.key === "bank_accounts")!.id, openingBalance: "2000000" })).body.id;
  id.computers = (await post("/assets/classes", { preset: "computers" })).body.id;
});
afterAll(() => t.close());

describe("tax depreciation respects first use (C05)", () => {
  it("creates an asset put to use in a later year without depreciating it early", async () => {
    const asset = await post("/assets", { classId: id.computers, name: "Server", purchaseDate: "2026-11-24", putToUseOn: "2027-04-01", cost: "100000", acquisition: "paid", accountId: id.bank });
    expect(asset.status, JSON.stringify(asset.body)).toBe(201);
    const y1 = await get("/assets/income-tax?fy=2026-27");
    const block1 = (y1.rows as { block: string; depreciation: string; additionsFullRate: string; additionsHalfRate: string }[]).find((r) => r.block === "computers");
    // Either the block is absent for the year (no eligible addition) or it shows zero depreciation and zero additions.
    if (block1) expect([block1.depreciation, block1.additionsFullRate, block1.additionsHalfRate]).toEqual(["0.00", "0.00", "0.00"]);
    expect(y1.totals.depreciation).toBe("0.00");
  });

  it("enters the asset at the full rate in the year it is first put to use, basis carried", async () => {
    const y2 = await get("/assets/income-tax?fy=2027-28");
    const block2 = (y2.rows as { block: string; depreciation: string; additionsFullRate: string; closingWdv: string }[]).find((r) => r.block === "computers");
    expect(block2).toBeTruthy();
    expect(block2!.additionsFullRate).toBe("100000.00"); // put to use 2027-04-01, used all year => full 40%
    expect(block2!.depreciation).toBe("40000.00");
    expect(block2!.closingWdv).toBe("60000.00");
  });
});
