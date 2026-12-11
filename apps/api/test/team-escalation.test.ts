import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { testApp } from "./helpers.js";

// Nobody can hand out rights they do not hold themselves. Creating and editing a role already
// enforces this (routes/team.ts refuses with permission_escalation), but assigning a role to a
// member, and inviting someone into one, did not: a holder of users.edit alone could make a
// colleague an accountant and so grant rights it had no way to grant directly.

let t: Awaited<ReturnType<typeof testApp>>;
let owner: string;
let manager = "";
let targetMemberId = "";
const roleIds: Record<string, string> = {};

const asOwner = (method: string, url: string, body?: unknown) => t.call(owner, method, url, body);

const invite = async (email: string, roleId: string, name: string) => {
  const inv = await asOwner("POST", "/invitations", { email, roleId });
  expect(inv.status, JSON.stringify(inv.body)).toBe(201);
  const token = inv.body.inviteUrl.split("/invite/")[1];
  const accept = await t.call("", "POST", "/invitations/accept", { token, name, password: "a-long-enough-password-1" });
  expect(accept.status, JSON.stringify(accept.body)).toBe(200);
  return accept.cookie as string;
};

beforeAll(async () => {
  t = await testApp();
  owner = (await t.signup("teamescalate")).cookie as string;
  const systemRoles = (await asOwner("GET", "/roles")).body as { id: string; key: string }[];
  roleIds.accountant = systemRoles.find((r) => r.key === "accountant")!.id;

  // Looks after people and nothing else: it can invite and re-role, but holds no accounts rights.
  roleIds.manager = (await asOwner("POST", "/roles", { name: "People manager", permissions: ["users.view", "users.create", "users.edit", "company.view"] })).body.id;
  // A strict subset of the people manager's own rights, so assigning it is legitimate.
  roleIds.reader = (await asOwner("POST", "/roles", { name: "Name reader", permissions: ["users.view"] })).body.id;

  manager = await invite(`mgr-${t.run}@test.varchasv.in`, roleIds.manager, "Priya Manager");
  await invite(`tgt-${t.run}@test.varchasv.in`, roleIds.reader, "Tarun Target");
  const members = (await asOwner("GET", "/members")).body as { id: string; name: string }[];
  targetMemberId = members.find((m) => m.name === "Tarun Target")!.id;
});
afterAll(() => t.close());

describe("a role may not be handed out by someone who lacks its rights", () => {
  it("refuses to make a member an accountant when the assigner holds no accounts rights", async () => {
    const r = await t.call(manager, "PATCH", `/members/${targetMemberId}`, { roleId: roleIds.accountant });
    expect(r.status).toBe(403);
    expect(r.body.error).toBe("permission_escalation");
  });

  it("refuses to invite someone into a role whose rights the inviter lacks", async () => {
    const r = await t.call(manager, "POST", "/invitations", { email: `esc-${t.run}@test.varchasv.in`, roleId: roleIds.accountant });
    expect(r.status).toBe(403);
    expect(r.body.error).toBe("permission_escalation");
  });

  it("still allows a role that is within the assigner's own rights", async () => {
    const r = await t.call(manager, "PATCH", `/members/${targetMemberId}`, { roleId: roleIds.manager });
    expect(r.status, JSON.stringify(r.body)).toBe(200);
  });

  it("lets the owner assign a role as before", async () => {
    const r = await asOwner("PATCH", `/members/${targetMemberId}`, { roleId: roleIds.accountant });
    expect(r.status, JSON.stringify(r.body)).toBe(200);
  });
});
