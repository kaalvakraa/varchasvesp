import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { testApp } from "./helpers.js";

// C06: the income-tax block an asset belongs to is derived from its class's current rate, while entered openings keep their recorded rate. Editing the class rate
// after assets or openings exist would move assets/disposals to a new bucket and strand the opening WDV. The edit must be refused once any basis exists.
let t: Awaited<ReturnType<typeof testApp>>;
let c: string;
const id: Record<string, string> = {};
const get = async (url: string) => (await t.call(c, "GET", url)).body;
const post = (url: string, body: unknown) => t.call(c, "POST", url, body);
const put = (url: string, body: unknown) => t.call(c, "PUT", url, body);
const patch = (url: string, body: unknown) => t.call(c, "PATCH", url, body);
const classRate = async (classId: string) => ((await get("/assets/classes")) as { id: string; itRate: string }[]).find((x) => x.id === classId)!.itRate;

beforeAll(async () => {
  t = await testApp();
  c = (await t.signup("classratelock", { gstin: "27AAPFU0939F1ZV" })).cookie as string;
  await t.call(c, "PUT", "/settings/preferences", { "txn.futurePostingDays": "365" });
  await post("/fiscal-years", { fromYear: 2026, toYear: 2028 });
  const groups = (await get("/accounts/groups")) as { id: string; key: string }[];
  id.bank = (await post("/accounts", { name: "HDFC Current", groupId: groups.find((g) => g.key === "bank_accounts")!.id, openingBalance: "5000000" })).body.id;
});
afterAll(() => t.close());

describe("asset class rate is locked once basis exists (C06)", () => {
  it("allows a rate change while the class is empty", async () => {
    const cls = (await post("/assets/classes", { name: "Empty Plant", method: "wdv", lifeYears: "15", residualPct: "5", itBlock: "plant_machinery", itRate: "15" })).body.id;
    expect((await patch(`/assets/classes/${cls}`, { itRate: "30" })).status).toBe(200);
    expect(await classRate(cls)).toBe("30.00");
  });

  it("refuses a rate change once the class has a registered asset, leaving the rate and prior schedule intact", async () => {
    const cls = (await post("/assets/classes", { name: "Used Plant", method: "wdv", lifeYears: "15", residualPct: "5", itBlock: "plant_machinery", itRate: "15" })).body.id;
    const asset = await post("/assets", { classId: cls, name: "Lathe", purchaseDate: "2026-05-01", putToUseOn: "2026-05-01", cost: "200000", acquisition: "paid", accountId: id.bank });
    expect(asset.status, JSON.stringify(asset.body)).toBe(201);
    const before = await get("/assets/income-tax?fy=2026-27");
    const r = await patch(`/assets/classes/${cls}`, { itRate: "30" });
    expect([r.status, r.body.error]).toEqual([409, "it_rate_locked"]);
    expect(await classRate(cls)).toBe("15.00");
    expect(await get("/assets/income-tax?fy=2026-27")).toEqual(before);
  });

  it("refuses a rate change once an opening WDV has been entered for the block", async () => {
    const cls = (await post("/assets/classes", { name: "Opened Furniture", method: "wdv", lifeYears: "10", residualPct: "5", itBlock: "furniture_c06", itRate: "10" })).body.id;
    expect((await put("/assets/income-tax/openings", { fy: "2026-27", block: "furniture_c06", rate: "10", openingWdv: "80000" })).status).toBe(200);
    const r = await patch(`/assets/classes/${cls}`, { itRate: "20" });
    expect([r.status, r.body.error]).toEqual([409, "it_rate_locked"]);
    expect(await classRate(cls)).toBe("10.00");
  });

  it("still allows other edits (life, method, archive) on a class that has basis", async () => {
    const cls = (await post("/assets/classes", { name: "Editable Plant", method: "slm", lifeYears: "15", residualPct: "5", itBlock: "plant_machinery", itRate: "15" })).body.id;
    await post("/assets", { classId: cls, name: "Press", purchaseDate: "2026-05-01", putToUseOn: "2026-05-01", cost: "100000", acquisition: "paid", accountId: id.bank });
    expect((await patch(`/assets/classes/${cls}`, { lifeYears: "12", itRate: "15" })).status).toBe(200); // same rate, other field changes
    expect((await patch(`/assets/classes/${cls}`, { method: "wdv" })).status).toBe(200);
  });
});
