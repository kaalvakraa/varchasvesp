import { afterAll, beforeAll, expect, it } from "vitest";
import { testApp } from "./helpers.js";

// QA-D-018. decideLeave checked only that the request was still pending, so whoever raised a leave request
// could approve it too: an HR clerk could book themselves (or anyone) a week off and sign it through, and the
// attendance rows it writes then drive payroll. It now applies the same maker-checker rule as expense claims,
// loan requests and stock counts (lib/maker-checker.ts): the person who raised it may not decide it, unless
// they hold special.approveOwnEntry — which a one-person business needs, and which the audit row then records.

let t: Awaited<ReturnType<typeof testApp>>, owner: string, hr: string;
const id: Record<string, string> = {};
const post = (cookie: string, url: string, body: unknown = {}) => t.call(cookie, "POST", url, body);

beforeAll(async () => {
  t = await testApp();
  owner = (await t.signup("leave-self")).cookie;
  const roles = (await t.call(owner, "GET", "/roles")).body as { id: string; key: string }[];
  const inv = await post(owner, "/invitations", { email: `hr-${t.run}@test.varchasv.in`, roleId: roles.find((r) => r.key === "hr")!.id });
  hr = (await post("", "/invitations/accept", { token: inv.body.inviteUrl.split("/invite/")[1], name: "HR Clerk", password: "ledger-balanced-1" })).cookie;
  id.emp = (await post(owner, "/employees", {
    name: "Leave Taker", gender: "female", joinedOn: "2026-01-01", workState: "27",
    components: [{ code: "BASIC", name: "Basic", monthly: "15000", pfWage: true }],
  })).body.id;
  const types = (await t.call(owner, "GET", "/leave-types")).body as { id: string; code: string }[];
  id.lop = types.find((x) => x.code === "LOP")!.id;
});
afterAll(() => t?.close());

const ask = async (cookie: string, from: string) => (await post(cookie, "/leave-requests", { employeeId: id.emp, leaveTypeId: id.lop, fromDate: from, toDate: from })).body.id as string;

it("refuses the person who raised a leave request when they try to approve it", async () => {
  const req = await ask(hr, "2026-11-03");
  const r = await post(hr, `/leave-requests/${req}/approve`);

  expect([r.status, r.body.error]).toEqual([403, "own_request"]);
  const pending = (await t.call(owner, "GET", "/leave-requests?status=pending")).body as { id: string }[];
  expect(pending.some((x) => x.id === req)).toBe(true);
});

it("refuses a self-rejection too: deciding is deciding, whichever way it goes", async () => {
  const req = await ask(hr, "2026-11-04");
  expect((await post(hr, `/leave-requests/${req}/reject`)).body.error).toBe("own_request");
});

it("lets a second person decide it", async () => {
  const req = await ask(hr, "2026-11-05");
  expect((await post(owner, `/leave-requests/${req}/approve`)).status).toBe(200);
});

it("lets an owner approve their own, and records that it was self-approved", async () => {
  const req = await ask(owner, "2026-11-06");
  expect((await post(owner, `/leave-requests/${req}/approve`)).status).toBe(200);

  const trail = (await t.call(owner, "GET", "/audit-log?limit=20")).body as { entity: string; entityId: string; after: Record<string, unknown> | null }[];
  expect(trail.find((a) => a.entity === "leave_request" && a.entityId === req && a.after?.status === "approved")?.after).toMatchObject({ selfApproved: true });
});
