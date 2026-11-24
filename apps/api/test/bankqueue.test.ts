import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { testApp } from "./helpers.js";

let t: Awaited<ReturnType<typeof testApp>>;
let owner: string;
let admin: string;
let viewer: string;
let other: string;
let adminId = "";
const id: Record<string, string> = {};

const get = async (cookie: string, url: string) => (await t.call(cookie, "GET", url)).body;
const post = (cookie: string, url: string, body: unknown) => t.call(cookie, "POST", url, body);
type Line = { lineId: string; description: string; ownerId: string | null; reasonCode: string | null; bucket: string; proposal: { id: string; basis: string; account: string } | null };
const queue = async (cookie = owner, qs = "") => (await get(cookie, `/banking/exceptions${qs}`)) as { totals: { count: number; unassigned: number }; lines: Line[] };
const line = async (words: string) => (await queue()).lines.find((l) => l.description.includes(words))!;

const STATEMENT = [
  "HDFC BANK Ltd.,,,,,,",
  "Date,Narration,Chq./Ref.No.,Value Dt,Withdrawal Amt.,Deposit Amt.,Closing Balance",
  '01/10/26,ACH DR HDFC LOAN EMI 0091,,01/10/26,"5,000.00",,"95,000.00"',
  '05/10/26,SMS CHARGES FOR OCT,,05/10/26,17.70,,"94,982.30"',
  '08/10/26,ACH DR HDFC LOAN EMI 0092,,08/10/26,"5,000.00",,"89,982.30"',
  '12/10/26,UPI UNKNOWN PARTY RECEIPT,,12/10/26,,900.00,"90,882.30"',
  '15/10/26,ACH DR HDFC LOAN EMI 0093,,15/10/26,"5,000.00",,"85,882.30"',
].join("\n");

async function invite(roleKey: string, tag: string) {
  const roles = (await get(owner, "/roles")) as { id: string; key: string }[];
  const inv = await post(owner, "/invitations", { email: `${tag}-${t.run}@test.varchasv.in`, roleId: roles.find((r) => r.key === roleKey)!.id });
  return (await post("", "/invitations/accept", { token: inv.body.inviteUrl.split("/invite/")[1], name: `Person ${tag}`, password: "ledger-balanced-1" })).cookie;
}

beforeAll(async () => {
  t = await testApp();
  owner = (await t.signup("bq")).cookie;
  other = (await t.signup("bqother")).cookie;
  admin = await invite("admin", "bqadmin");
  viewer = await invite("viewer", "bqviewer");
  adminId = (await get(admin, "/auth/me")).user.id;
  const groups: { id: string; key: string }[] = await get(owner, "/accounts/groups");
  const group = (k: string) => groups.find((g) => g.key === k)!.id;
  id.hdfc = (await post(owner, "/accounts", { name: "HDFC Current", groupId: group("bank_accounts"), openingBalance: "100000" })).body.id;
  id.lender = (await post(owner, "/accounts", { name: "HDFC Term Loan", groupId: group("sundry_creditors"), stateCode: "27" })).body.id;
  id.suspense = (await post(owner, "/accounts", { name: "Receipts To Identify", groupId: group("sundry_creditors"), stateCode: "27" })).body.id;
  for (const a of (await get(owner, "/accounts")) as { id: string; key: string | null }[]) if (a.key) id[a.key] = a.id;
  const r = await post(owner, `/banking/accounts/${id.hdfc}/statements`, { fileName: "oct.csv", csv: STATEMENT });
  expect(r.status).toBe(201);
});
afterAll(() => t.close());

describe("bank exception queue", () => {
  it("lists every unmatched line with its age, and nobody owns them yet", async () => {
    const q = await queue();
    expect(q.totals).toMatchObject({ count: 5, unassigned: 5 });
    expect(q.lines).toHaveLength(5);
    expect(q.lines.every((l) => ["0-7", "8-30", "31-90", "90+"].includes(l.bucket))).toBe(true);
  });

  it("records a reason, an owner and a due date, and refuses ones that do not exist", async () => {
    const sms = await line("SMS CHARGES");
    expect((await t.call(owner, "PATCH", `/banking/exceptions/${sms.lineId}`, { reasonCode: "made_up" })).body.error).toBe("invalid_reason");
    expect((await t.call(owner, "PATCH", `/banking/exceptions/${sms.lineId}`, { ownerId: "00000000-0000-4000-8000-000000000000" })).body.error).toBe("invalid_owner");
    expect((await t.call(owner, "PATCH", `/banking/exceptions/${sms.lineId}`, { reasonCode: "bank_charge", ownerId: adminId, dueOn: "2026-11-30", note: "Check the tariff" })).status).toBe(200);
    // A later change of one field keeps the others.
    await t.call(owner, "PATCH", `/banking/exceptions/${sms.lineId}`, { note: "Tariff checked" });
    const after = await line("SMS CHARGES");
    expect(after).toMatchObject({ reasonCode: "bank_charge", ownerId: adminId, note: "Tariff checked", dueOn: "2026-11-30" });
  });

  it("assigns many lines at once and filters the queue to one person", async () => {
    const emis = (await queue()).lines.filter((l) => l.description.includes("LOAN EMI"));
    const r = await post(owner, "/banking/exceptions/assign", { lineIds: emis.map((l) => l.lineId), reasonCode: "missing_document", ownerId: adminId });
    expect(r.body).toEqual({ updated: 3, skipped: 0 });
    expect((await queue(admin, "?ownerId=me")).lines).toHaveLength(4);
    expect((await queue(owner, "?ownerId=none")).lines.map((l) => l.description)).toEqual(["UPI UNKNOWN PARTY RECEIPT"]);
    expect((await queue()).totals.unassigned).toBe(1);
  });

  it("is closed to a person who may only look, and to another business", async () => {
    const sms = await line("SMS CHARGES");
    expect((await t.call(viewer, "PATCH", `/banking/exceptions/${sms.lineId}`, { note: "x" })).status).toBe(403);
    expect((await queue(viewer)).lines).toHaveLength(5);
    expect((await queue(other)).lines).toHaveLength(0);
    expect((await t.call(other, "PATCH", `/banking/exceptions/${sms.lineId}`, { note: "x" })).status).toBe(404);
    expect((await post(other, "/banking/exceptions/assign", { lineIds: [sms.lineId], reasonCode: "timing", ownerId: adminId })).body.error).toBe("invalid_owner");
  });
});

describe("proposed vouchers", () => {
  it("proposes from a bank rule, and posts nothing by itself", async () => {
    await post(owner, "/banking/rules", { contains: "sms charges", direction: "out", accountId: id.bank_charges, narration: "SMS alert charges" });
    const r = await post(owner, `/banking/accounts/${id.hdfc}/proposals/generate`, {});
    expect(r.body).toMatchObject({ proposed: 1, byRule: 1, byHistory: 0, considered: 5 });
    expect((await line("SMS CHARGES")).proposal).toMatchObject({ basis: "rule", account: "Bank Charges" });
    const own = await line("SMS CHARGES");
    expect((await post(owner, `/banking/proposals/${own.proposal!.id}/decide`, {decision: "approve"})).body.error).toBe("own_proposal");
    expect((await queue()).totals.count).toBe(5);
    // Asking again does not make a second proposal for the same line.
    expect((await post(owner, `/banking/accounts/${id.hdfc}/proposals/generate`, {})).body.proposed).toBe(0);
  });

  it("proposes from history once two similar lines were posted the same way", async () => {
    const emis = (await queue()).lines.filter((l) => l.description.includes("LOAN EMI"));
    for (const l of emis.slice(0, 2)) expect((await post(owner, `/banking/lines/${l.lineId}/create`, { accountId: id.lender })).status).toBe(201);
    const r = await post(owner, `/banking/accounts/${id.hdfc}/proposals/generate`, {});
    expect(r.body).toMatchObject({ proposed: 1, byHistory: 1 });
    const third = await line("LOAN EMI 0093");
    expect(third.proposal).toMatchObject({ basis: "history", account: "HDFC Term Loan" });
    const done = await post(admin, `/banking/proposals/${third.proposal!.id}/decide`, { decision: "approve" });
    expect(done.body.status).toBe("posted");
    expect(done.body.voucherId).toBeTruthy();
    expect((await queue()).lines.map((l) => l.description)).toEqual(["SMS CHARGES FOR OCT", "UPI UNKNOWN PARTY RECEIPT"]);
    const tb = ((await get(owner, "/reports/trial-balance?asOf=2026-12-31")).rows as { accountId: string; dr: string }[]).find((x) => x.accountId === id.lender)!;
    expect(tb.dr).toBe("15000.00");
    expect((await post(owner, `/banking/proposals/${third.proposal!.id}/decide`, { decision: "approve" })).body.error).toBe("proposal_decided");
  });

  it("does not let a person approve their own suggestion; someone else can", async () => {
    const upi = await line("UPI UNKNOWN");
    const p = await post(owner, `/banking/lines/${upi.lineId}/propose`, { accountId: id.suspense, narration: "Receipt to identify" });
    expect(p.status).toBe(201);
    expect((await post(owner, `/banking/lines/${upi.lineId}/propose`, { accountId: id.hdfc })).body.error).toBe("same_account");
    expect((await post(owner, `/banking/proposals/${p.body.id}/decide`, { decision: "approve" })).body.error).toBe("own_proposal");
    expect((await post(viewer, `/banking/proposals/${p.body.id}/decide`, { decision: "approve" })).status).toBe(403);
    expect((await post(other, `/banking/proposals/${p.body.id}/decide`, { decision: "approve" })).status).toBe(404);
    expect((await post(admin, `/banking/proposals/${p.body.id}/decide`, { decision: "approve" })).body.status).toBe("posted");
    const posted = (await get(owner, "/banking/proposals?status=posted")) as { basis: string; voucher: string | null; decider: string | null }[];
    expect(posted.find((x) => x.basis === "manual")).toMatchObject({ voucher: expect.any(String), decider: "Person bqadmin" });
  });

  it("needs a note to reject, and a rejected line stays in the queue", async () => {
    const sms = await line("SMS CHARGES");
    expect((await post(admin, `/banking/proposals/${sms.proposal!.id}/decide`, { decision: "reject" })).body.error).toBe("note_required");
    expect((await post(admin, `/banking/proposals/${sms.proposal!.id}/decide`, { decision: "reject", note: "Wrong ledger, use bank charges GST" })).body.status).toBe("rejected");
    const after = await line("SMS CHARGES");
    expect(after.proposal).toBeNull();
    expect(((await get(owner, "/banking/proposals?status=rejected")) as unknown[]).length).toBe(1);
  });

  it("marks a proposal as overtaken when the line was cleared another way", async () => {
    const sms = await line("SMS CHARGES");
    const p = await post(owner, `/banking/lines/${sms.lineId}/propose`, { accountId: id.bank_charges });
    expect((await post(owner, `/banking/lines/${sms.lineId}/ignore`, { reason: "Duplicate of an earlier line" })).status).toBe(200);
    expect((await post(admin, `/banking/proposals/${p.body.id}/decide`, { decision: "approve" })).body.status).toBe("superseded");
    expect((await queue()).totals.count).toBe(0);
  });
});

describe("exports", () => {
  it("gives the reconciliation statement and the queue as spreadsheets", async () => {
    const brs = await t.call(owner, "GET", `/banking/accounts/${id.hdfc}/reconciliation-export?asOf=2026-10-31`);
    expect(brs.status).toBe(200);
    expect(String(brs.body)).toContain("Balance as per books");
    expect(String(brs.body)).toContain("Difference");
    const q = await t.call(owner, "GET", "/banking/exceptions?format=csv");
    expect(String(q.body)).toContain("Bank account,Date,Narration");
    expect((await t.call(other, "GET", `/banking/accounts/${id.hdfc}/reconciliation-export`)).status).toBe(400);
  });
});
