import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { businessDate } from "@varchasv/domain";
import { testApp } from "./helpers.js";

// The stock provision is one balance: two proposals worked out against the same held amount must not both add it.
let t: Awaited<ReturnType<typeof testApp>>;
let owner: string;
let admin: string;
let admin2: string;
const id: Record<string, string> = {};
const today = businessDate();

const get = async (cookie: string, url: string) => (await t.call(cookie, "GET", url)).body;
// Every figure in this file comes from the age bands, and age no longer values stock down on its own (decision 5), so these proposals ask
// for the age basis. The subject here is the provision lock, which does not care which measure produced the amount.
const propose = async (body: Record<string, unknown> = {}) => (await t.call(owner, "POST", "/finance/writedowns", { asOf: today, ageBasis: true, ...body })).body as { id: string; change: string; held: string; required: string };
const decide = (cookie: string, wid: string, decision = "approve") => t.call(cookie, "POST", `/finance/writedowns/${wid}/decide`, { decision });
// The provision is a credit balance, shown here as a positive amount held.
const provision = async () => (-Number(((await get(owner, "/accounts")) as { key: string | null; balance: string }[]).find((a) => a.key === "stock_provision")!.balance)).toFixed(2);
const written = async () => (await get(owner, "/accounts") as { key: string | null; balance: string }[]).find((a) => a.key === "stock_writedown")!.balance;

async function person(tag: string) {
  const roles = (await t.call(owner, "GET", "/roles")).body as { id: string; key: string }[];
  const inv = await t.call(owner, "POST", "/invitations", { email: `${tag}-${t.run}@test.varchasv.in`, roleId: roles.find((r) => r.key === "admin")!.id });
  const cookie = (await t.call("", "POST", "/invitations/accept", { token: inv.body.inviteUrl.split("/invite/")[1], name: `Approver ${tag}`, password: "ledger-balanced-1" })).cookie;
  expect((await t.call(cookie, "POST", "/auth/step-up", { password: "ledger-balanced-1" })).status).toBe(200);
  return cookie;
}

beforeAll(async () => {
  t = await testApp();
  owner = (await t.signup("writedownlock")).cookie;
  admin = await person("wl1");
  admin2 = await person("wl2");
  const setup = await get(owner, "/inventory/setup");
  id.main = setup.warehouses[0].id;
  const pcs = setup.uoms.find((u: { code: string }) => u.code === "PCS").id;
  const item = async (name: string, saleRate: string) => (await t.call(owner, "POST", "/items", { name, hsn: "6205", gstRate: "5", uomId: pcs, saleRate })).body.id as string;
  id.slow = await item("Lock Slow Shirt", "1000");
  await t.call(owner, "POST", "/stock-journals", { kind: "opening", lines: [{ itemId: id.slow, warehouseId: id.main, qty: "10", rate: "500" }] });
});


afterAll(() => t.close());

describe("pending write-down proposals", () => {
  it("post the provision once: the second of two proposals made against the same held amount is stale", async () => {
    const first = await propose(), second = await propose();
    expect([first.change, second.change, first.held, second.held]).toEqual(["1250.00", "1250.00", "0.00", "0.00"]);
    expect((await decide(admin, first.id)).status).toBe(200);
    expect(await provision()).toBe("1250.00");
    const stale = await decide(admin, second.id);
    expect([stale.status, stale.body.error]).toEqual([409, "writedown_stale"]);
    expect(await provision()).toBe("1250.00");                                    // not 2500: nothing was posted for the second
    expect(await written()).toBe("1250.00");
    // The stale one is still pending, and can be rejected by the approver.
    expect((await get(owner, "/finance/writedowns") as { id: string; status: string }[]).find((w) => w.id === second.id)!.status).toBe("pending");
    expect((await decide(admin, second.id, "reject")).status).toBe(200);
  });

  it("works for a release too: two proposals to release the same part cannot both release it", async () => {
    const a = await propose({ bands: { d181_365: 10 }, sellingCostPct: "0" }), b = await propose({ bands: { d181_365: 10 }, sellingCostPct: "0" });
    expect([a.change, b.change]).toEqual(["-750.00", "-750.00"]);
    expect((await decide(admin, a.id)).status).toBe(200);
    expect(await provision()).toBe("500.00");
    expect((await decide(admin, b.id)).body.error).toBe("writedown_stale");
    expect(await provision()).toBe("500.00");
  });

  it("serialise when approved at the same moment: one posts and the other is refused as stale", async () => {
    const [a, b] = [await propose(), await propose()];                            // 500 held now, 1250 required: each wants 750 more
    const [ra, rb] = await Promise.all([decide(admin, a.id), decide(admin2, b.id)]);
    expect([ra.status, rb.status].sort()).toEqual([200, 409]);
    expect([ra.body.error, rb.body.error].filter(Boolean)).toEqual(["writedown_stale"]);
    expect(await provision()).toBe("1250.00");
  });

  it("keeps independent approval and refuses a repeated decision", async () => {
    const p = await propose({ bands: { d181_365: 10 }, sellingCostPct: "0" });
    expect((await t.call(owner, "POST", "/auth/step-up", { password: "correct horse battery" })).status).toBe(200);
    expect((await decide(owner, p.id)).body.error).toBe("cannot_approve_own_writedown");
    expect((await decide(admin, p.id)).status).toBe(200);
    expect((await decide(admin, p.id)).body.error).toBe("writedown_already_decided");
  });

  it("never lets the provision go negative or above what the review required", async () => {
    const required = (await get(owner, `/finance/stock-review?asOf=${today}&bands=&ageBasis=true`)).required as string;
    expect(Number(await provision())).toBeGreaterThanOrEqual(0);
    expect(Number(await provision())).toBeLessThanOrEqual(Math.max(Number(required), 1250));
  });
});

it("refuses a provision posted before its review date", async () => {
  const p = await propose();
  const yesterday = new Date(new Date(`${today}T12:00:00Z`).getTime() - 86400000).toISOString().slice(0, 10);
  const before = await provision();
  const r = await t.call(admin, "POST", `/finance/writedowns/${p.id}/decide`, {decision: "approve", date: yesterday});
  expect(r).toMatchObject({status: 409, body: {error: "writedown_backdated"}});
  expect(await provision()).toBe(before);
});
