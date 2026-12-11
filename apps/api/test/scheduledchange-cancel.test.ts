import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { testApp } from "./helpers.js";

// QA-D-006: cancelling a scheduled change was allowed to anyone holding any one of the four edit rights, whatever
// the change was for. Creating one is gated per entity; cancelling must be gated the same way, or a storekeeper can
// call off an accountant's scheduled credit-limit change.

let t: Awaited<ReturnType<typeof testApp>>, owner: string;
const id: Record<string, string> = {};
const post = (cookie: string, url: string, body: unknown = {}) => t.call(cookie, "POST", url, body);
const get = async (url: string) => (await t.call(owner, "GET", url)).body;
const plus = (days: number) => new Date(Date.now() + 330 * 60_000 + days * 86_400_000).toISOString().slice(0, 10);

async function member(roleKey: string, tag: string) {
  const roles = (await t.call(owner, "GET", "/roles")).body as { id: string; key: string }[];
  const inv = await post(owner, "/invitations", { email: `${tag}-${t.run}@test.varchasv.in`, roleId: roles.find((r) => r.key === roleKey)!.id });
  return (await post("", "/invitations/accept", { token: inv.body.inviteUrl.split("/invite/")[1], name: `Member ${tag}`, password: "ledger-balanced-1" })).cookie as string;
}
const status = async (changeId: string) => ((await get("/config/changes")) as { id: string; status: string }[]).find((x) => x.id === changeId)?.status;

beforeAll(async () => {
  t = await testApp();
  owner = (await t.signup("sched-cancel")).cookie;
  const setup = await get("/inventory/setup");
  const item = (await post(owner, "/items", { name: "Cancel Gate Shirt", hsn: "6205", gstRate: "12", uomId: setup.uoms.find((u: { code: string }) => u.code === "PCS").id, saleRate: "1000" })).body.id;
  const groups: { id: string; key: string }[] = await get("/accounts/groups");
  const shop = (await post(owner, "/accounts", { name: "Cancel Gate Shop", groupId: groups.find((g) => g.key === "sundry_debtors")!.id, stateCode: "27", creditLimit: "10000", creditDays: 15 })).body.id;
  id.itemChange = (await post(owner, "/config/changes", { entity: "item", entityId: item, field: "gstRate", value: "5", effectiveFrom: plus(3) })).body.id;
  id.accountChange = (await post(owner, "/config/changes", { entity: "account", entityId: shop, field: "creditLimit", value: "50000", effectiveFrom: plus(3) })).body.id;
  expect(id.itemChange && id.accountChange).toBeTruthy();
  id.store = await member("storekeeper", "cancel-store");
  id.books = await member("accountant", "cancel-books");
});
afterAll(() => t?.close());

describe("QA-D-006: cancelling a scheduled change needs the right to edit what it changes", () => {
  it("a storekeeper cannot cancel a change to an account", async () => {
    const r = await post(id.store!, `/config/changes/${id.accountChange}/cancel`);
    expect(r.status).toBe(403);
    expect(await status(id.accountChange!)).toBe("pending");
  });
  it("an accountant cannot cancel a change to an item", async () => {
    expect((await post(id.books!, `/config/changes/${id.itemChange}/cancel`)).status).toBe(403);
    expect(await status(id.itemChange!)).toBe("pending");
  });
  it("each can cancel a change to what they may edit", async () => {
    expect((await post(id.store!, `/config/changes/${id.itemChange}/cancel`)).status).toBe(200);
    expect((await post(id.books!, `/config/changes/${id.accountChange}/cancel`)).status).toBe(200);
    expect(await status(id.itemChange!)).toBe("cancelled");
    expect(await status(id.accountChange!)).toBe("cancelled");
  });
});
