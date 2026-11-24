import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { testApp } from "./helpers.js";

// High-risk concurrency: a proposed bank entry must post once even if two approvers decide it at the same instant (double-post would create a duplicate voucher).
let t: Awaited<ReturnType<typeof testApp>>;
let owner: string;
let preparer: string;
let approver1: string;
let approver2: string;
const id: Record<string, string> = {};
const get = async (cookie: string, url: string) => (await t.call(cookie, "GET", url)).body;
const post = (cookie: string, url: string, body: unknown = {}) => t.call(cookie, "POST", url, body);
const num = (v: unknown) => Number(v ?? 0);

const STATEMENT = [
  "HDFC BANK Ltd.,,,,,,",
  "Date,Narration,Chq./Ref.No.,Value Dt,Withdrawal Amt.,Deposit Amt.,Closing Balance",
  '02/10/26,SMS CHARGES ONE,,02/10/26,17.70,,"99,982.30"',
].join("\n");

async function personWith(name: string, permissions: string[]) {
  const role = await post(owner, "/roles", { name, permissions });
  const inv = await post(owner, "/invitations", { email: `${name.replace(/\W/g, "")}-${t.run}@test.varchasv.in`, roleId: role.body.id });
  return (await post("", "/invitations/accept", { token: inv.body.inviteUrl.split("/invite/")[1], name, password: "ledger-balanced-1" })).cookie as string;
}

beforeAll(async () => {
  t = await testApp();
  owner = (await t.signup("concbank")).cookie as string;
  preparer = await personWith("Preparer", ["banking.view", "banking.create", "banking.edit", "accounts.view"]);
  approver1 = await personWith("Approver One", ["banking.view", "banking.approve", "accounts.view"]);
  approver2 = await personWith("Approver Two", ["banking.view", "banking.approve", "accounts.view"]);
  const groups = (await get(owner, "/accounts/groups")) as { id: string; key: string }[];
  id.hdfc = (await post(owner, "/accounts", { name: "HDFC Conc", groupId: groups.find((g) => g.key === "bank_accounts")!.id, openingBalance: "100000" })).body.id;
  for (const a of (await get(owner, "/accounts")) as { id: string; key: string | null }[]) if (a.key) id[a.key] = a.id;
  expect((await post(owner, `/banking/accounts/${id.hdfc}/statements`, { fileName: "oct.csv", csv: STATEMENT })).status).toBe(201);
});
afterAll(() => t.close());

describe("a proposed bank entry posts once under two simultaneous approvals", () => {
  it("accepts one approval and refuses the other, leaving a single posted voucher", async () => {
    const line = ((await get(owner, `/banking/accounts/${id.hdfc}/lines?status=unmatched`)) as { id: string; description: string }[]).find((l) => l.description.includes("CHARGES ONE"))!;
    const proposed = await post(preparer, `/banking/lines/${line.id}/propose`, { accountId: id.bank_charges });
    expect(proposed.status, JSON.stringify(proposed.body)).toBe(201);
    const proposalId = proposed.body.id;
    const vouchersBefore = ((await get(owner, "/vouchers?limit=500")) as unknown[]).length;
    const rs = await Promise.all([
      post(approver1, `/banking/proposals/${proposalId}/decide`, { decision: "approve" }),
      post(approver2, `/banking/proposals/${proposalId}/decide`, { decision: "approve" }),
    ]);
    expect(rs.filter((r) => r.status >= 500), JSON.stringify(rs.map((r) => r.body))).toEqual([]);
    expect(rs.filter((r) => r.status === 200 || r.status === 201), "exactly one approval posts").toHaveLength(1);
    // Exactly one voucher was created for this line, and the bank line is matched once.
    const vouchersAfter = ((await get(owner, "/vouchers?limit=500")) as unknown[]).length;
    expect(vouchersAfter - vouchersBefore, "one posted voucher, not two").toBe(1);
    const after = ((await get(owner, `/banking/accounts/${id.hdfc}/lines?status=matched`)) as { description: string }[]).filter((l) => l.description.includes("CHARGES ONE"));
    expect(after.length, "the line is matched exactly once").toBe(1);
    void num;
  });
});
