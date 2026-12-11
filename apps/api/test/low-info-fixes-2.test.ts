import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { testApp } from "./helpers.js";

// The second batch of Low and Info findings from the 2026-12-07 review. The first batch is in
// low-info-fixes.test.ts. Each describe block names its finding.

let t: Awaited<ReturnType<typeof testApp>>, owner: string;
const post = (cookie: string, url: string, body: unknown = {}) => t.call(cookie, "POST", url, body);

/** Invites someone into a system role and returns their session cookie. */
async function member(roleKey: string, tag: string) {
  const roles = (await t.call(owner, "GET", "/roles")).body as { id: string; key: string }[];
  const inv = await post(owner, "/invitations", { email: `${tag}-${t.run}@test.varchasv.in`, roleId: roles.find((r) => r.key === roleKey)!.id });
  return (await post("", "/invitations/accept", { token: inv.body.inviteUrl.split("/invite/")[1], name: `Member ${tag}`, password: "ledger-balanced-1" })).cookie as string;
}

beforeAll(async () => {
  t = await testApp();
  owner = (await t.signup("low-info-2")).cookie;
});
afterAll(() => t?.close());

describe("CS-013: completing an access review names the decisions nobody has carried out", () => {
  // A "remove" or "change" decision was recorded and then nothing happened to the membership, and the review
  // could be completed regardless, so the record said access had been reviewed while the person kept it.
  // Completion now returns the members whose decision is still not reflected in the team, and the audit row
  // keeps them. It does not apply the decisions itself: a removal is done in the team screen, where the
  // last-owner and owner-only rules already live, and the review stays the record that someone looked.
  it("lists a removal and a change left undone, and leaves out the ones already applied", async () => {
    const roles = (await t.call(owner, "GET", "/roles")).body as { id: string; key: string }[];
    const inviteAs = async (roleKey: string, tag: string) => {
      const inv = await post(owner, "/invitations", { email: `${tag}-${t.run}@test.varchasv.in`, roleId: roles.find((r) => r.key === roleKey)!.id });
      await post("", "/invitations/accept", { token: inv.body.inviteUrl.split("/invite/")[1], name: `Review ${tag}`, password: "ledger-balanced-1" });
    };
    await inviteAs("accountant", "keep-remove");
    await inviteAs("accountant", "keep-change");
    await inviteAs("accountant", "done-remove");
    await inviteAs("accountant", "done-change");

    const start = await post(owner, "/controls/access-reviews");
    const members = start.body.members as { userId: string; name: string }[];
    const who = (tag: string) => members.find((m) => m.name === `Review ${tag}`)!.userId;
    const decide = (tag: string, decision: string) => post(owner, `/controls/access-reviews/${start.body.id}/decide`, { userId: who(tag), decision, note: "From the review" });
    for (const m of members) await post(owner, `/controls/access-reviews/${start.body.id}/decide`, { userId: m.userId, decision: "keep" });
    await decide("keep-remove", "remove");
    await decide("keep-change", "change");
    await decide("done-remove", "remove");
    await decide("done-change", "change");

    // Two of the four are carried out in the team screen before the review is completed.
    const team = (await t.call(owner, "GET", "/members")).body as { id: string; userId: string }[];
    const membership = (tag: string) => team.find((m) => m.userId === who(tag))!.id;
    expect((await t.call(owner, "PATCH", `/members/${membership("done-remove")}`, { status: "suspended" })).status).toBe(200);
    expect((await t.call(owner, "PATCH", `/members/${membership("done-change")}`, { roleId: roles.find((r) => r.key === "viewer")!.id })).status).toBe(200);

    const done = await post(owner, `/controls/access-reviews/${start.body.id}/complete`);
    expect(done.status).toBe(200);
    const outstanding = (done.body.outstanding as { name: string; decision: string }[]).map((o) => `${o.name}:${o.decision}`).sort();
    expect(outstanding).toEqual(["Review keep-change:change", "Review keep-remove:remove"]);

    const trail = (await t.call(owner, "GET", "/audit-log?limit=20")).body as { entity: string; entityId: string; after: { outstanding?: unknown[] } | null }[];
    expect(trail.find((a) => a.entity === "access_review" && a.entityId === start.body.id && a.after?.outstanding)?.after?.outstanding).toHaveLength(2);
  });
});

describe("CS-019: an audit entry for a party edit records only what changed", () => {
  // The diff helper is unit-tested in env-and-audit.test.ts; this pins that the route actually uses it. Before
  // the fix the whole account went into `before` and `after`, so an edit to the name alone read in the trail as
  // a change to every field, and a balance re-sent as 5000.00 against a stored 5000 read as a change of amount.
  it("writes the name and nothing else when only the name changes", async () => {
    const groups = (await t.call(owner, "GET", "/accounts/groups")).body as { id: string; key: string }[];
    const acc = (await post(owner, "/accounts", { name: "Audit Diff Party", groupId: groups.find((g) => g.key === "sundry_debtors")!.id, stateCode: "27", openingBalance: "5000" })).body.id as string;

    // The balance is re-sent in a different but equal form, as a form that round-trips through a number would.
    expect((await t.call(owner, "PATCH", `/accounts/${acc}`, { name: "Audit Diff Party Renamed", openingBalance: "5000.00" })).status).toBe(200);

    const trail = (await t.call(owner, "GET", "/audit-log?limit=20")).body as { entity: string; entityId: string; action: string; before: Record<string, unknown> | null; after: Record<string, unknown> | null }[];
    const entry = trail.find((a) => a.entity === "account" && a.entityId === acc && a.action === "update")!;
    expect(Object.keys(entry.after ?? {})).toEqual(["name"]);
    expect(entry.before).toEqual({ name: "Audit Diff Party" });
  });
});

describe("DEV-023: a chat message cannot be sent to a person in another business", () => {
  // Reported as Suspected: the send path checks that the recipient is an active member, but the reviewer could
  // not see that the check was limited to the sender's business. It is — assertMember runs inside withTenant,
  // and memberships is row-level-secured to the tenant, so a member of another business is simply not found.
  // This pins it, so the protection does not rest on nobody touching the RLS policy or the query.
  it("answers not found for a real user of another business, and stores nothing", async () => {
    const other = await t.signup("low-info-2-chat-other");
    const otherUserId = ((await t.call(other.cookie, "GET", "/auth/me")).body as { user: { id: string } }).user.id;

    const r = await post(owner, `/chat/${otherUserId}`, { body: "across the line" });
    expect(r.status).toBe(404);

    // And the other business's own inbox shows nothing from us.
    const unread = (await t.call(other.cookie, "GET", "/chat/unread")).body as { unread: number };
    expect(unread.unread).toBe(0);
  });
});

describe("QA-D-023: scheduling a change is refused at the route, before the request is read", () => {
  // The route guard was settings.view while the handler needed an edit right, so a read-only caller got past
  // the guard and into the body parser. The refusal happened in the end, but late and inconsistently: a
  // malformed request from someone with no right to make it came back as a validation error, telling them
  // how to shape the request they are not allowed to make. The guard is now the edit rights themselves.
  it("answers a viewer 403, not a validation error, whatever the body", async () => {
    const viewer = await member("viewer", "sched-viewer");
    const r = await post(viewer, "/config/changes", { entity: "item" });

    expect(r.status).toBe(403);
  });
});
