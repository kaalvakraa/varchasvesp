import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { testApp } from "./helpers.js";

// QA-A-001: the agent commission report is gated on `special.seeAgentCommission`, but `GET /agents` (gated on
// `sales.view`, so a sales clerk can pick an agent on an order) used to hand back every agent's rate as well.
// Owner decision: only `special.seeAgentCommission` reveals the rate. Everyone else gets the agent without it.

let t: Awaited<ReturnType<typeof testApp>>;
let owner = "";
let seller = "";
let agent = "";

const invite = async (roleKey: string, name: string, password: string) => {
  const roles = (await t.call(owner, "GET", "/roles")).body as { id: string; key: string }[];
  const email = `${roleKey}-${t.run}@test.varchasv.in`;
  const inv = await t.call(owner, "POST", "/invitations", { email, roleId: roles.find((r) => r.key === roleKey)!.id });
  expect(inv.status, JSON.stringify(inv.body)).toBe(201);
  const accept = await t.call("", "POST", "/invitations/accept", { token: inv.body.inviteUrl.split("/invite/")[1], name, password });
  expect(accept.status, JSON.stringify(accept.body)).toBe(200);
  return accept.cookie as string;
};

beforeAll(async () => {
  t = await testApp();
  owner = (await t.signup("agentrate")).cookie as string;
  const groups = (await t.call(owner, "GET", "/accounts/groups")).body as { id: string; key: string }[];
  agent = (await t.call(owner, "POST", "/accounts", {
    name: "Ramesh Brokers", groupId: groups.find((g) => g.key === "sundry_creditors")!.id, stateCode: "27", isAgent: true, commissionPct: "2.5", pan: "AAAFR1234C",
  })).body.id;
  seller = await invite("sales", "Sana Seller", "writes-the-invoice-1");
});
afterAll(() => t.close());

describe("GET /agents and the agent commission rate", () => {
  it("shows the rate to a caller who holds special.seeAgentCommission", async () => {
    const res = await t.call(owner, "GET", "/agents");
    expect(res.status).toBe(200);
    expect((res.body as { id: string }[]).find((a) => a.id === agent)).toMatchObject({ name: "Ramesh Brokers", commissionPct: "2.50" });
  });

  it("lists the agent without the rate for a sales.view holder who lacks it", async () => {
    const me = (await t.call(seller, "GET", "/auth/me")).body as { permissions: string[] };
    expect(me.permissions).toContain("sales.view");
    expect(me.permissions).not.toContain("special.seeAgentCommission");
    const res = await t.call(seller, "GET", "/agents");
    expect(res.status).toBe(200);
    const row = (res.body as Record<string, unknown>[]).find((a) => a.id === agent)!;
    expect(row).toMatchObject({ name: "Ramesh Brokers" });
    expect(row).not.toHaveProperty("commissionPct");
    expect((await t.call(seller, "GET", "/reports/agent-commission")).status).toBe(403);
  });
});
