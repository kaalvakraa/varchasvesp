import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { testApp } from "./helpers.js";

// CS-014: registering an offline device creates a number series per voucher type, yet it only asked for
// `accounts.view`, which the read-only viewer role holds. The finding proposes `settings.edit`; but the offline
// app registers a device for whoever connects it (apps/varchasv/lib/app_state.dart `connect`), cashiers and
// accountants included, so that would lock every non-admin out of offline work. The rule here: a device can be
// registered by anyone who can write something, never by a read-only role.

let t: Awaited<ReturnType<typeof testApp>>, owner: string;
const post = (cookie: string, url: string, body: unknown = {}) => t.call(cookie, "POST", url, body);
const device = (cookie: string) => post(cookie, "/devices", { name: "Gate test", platform: "android" });

async function invite(roleId: string, tag: string) {
  const inv = await post(owner, "/invitations", { email: `${tag}-${t.run}@test.varchasv.in`, roleId });
  return (await post("", "/invitations/accept", { token: inv.body.inviteUrl.split("/invite/")[1], name: `Person ${tag}`, password: "ledger-balanced-1" })).cookie as string;
}
const systemRole = async (key: string) => ((await t.call(owner, "GET", "/roles")).body as { id: string; key: string }[]).find((r) => r.key === key)!.id;

beforeAll(async () => {
  t = await testApp();
  owner = (await t.signup("device-gate")).cookie;
});
afterAll(() => t?.close());

describe("CS-014: who may register an offline device", () => {
  it("not the read-only viewer", async () => {
    const viewer = await invite(await systemRole("viewer"), "dg-viewer");
    const r = await device(viewer);
    expect(r.status).toBe(403);
  });
  it("not a custom role that can only look", async () => {
    const role = (await post(owner, "/roles", { name: "Looker", permissions: ["accounts.view", "sales.view", "reports.view", "reports.export"] })).body;
    expect((await device(await invite(role.id, "dg-looker"))).status).toBe(403);
  });
  it("a cashier-style role that can bill does register (the offline app's connect step)", async () => {
    const role = (await post(owner, "/roles", { name: "Biller", permissions: ["sales.view", "sales.create", "inventory.view"] })).body;
    const r = await device(await invite(role.id, "dg-biller"));
    expect(r.status, JSON.stringify(r.body)).toBe(201);
  });
  it("the owner does", async () => {
    expect((await device(owner)).status).toBe(201);
  });
});
