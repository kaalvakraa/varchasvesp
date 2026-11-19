import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { testApp } from "./helpers.js";

// One bank-posting policy: a preparer suggests, someone else approves; posting straight from a line is a distinct right, and everything is audited.
let t: Awaited<ReturnType<typeof testApp>>;
let owner: string;
let preparer: string;
let approver: string;
const id: Record<string, string> = {};

const get = async (cookie: string, url: string) => (await t.call(cookie, "GET", url)).body;
const post = (cookie: string, url: string, body: unknown = {}) => t.call(cookie, "POST", url, body);
const put = (cookie: string, url: string, body: unknown) => t.call(cookie, "PUT", url, body);
type Line = { id: string; description: string; status: string };
const lines = async (status = "unmatched") => (await get(owner, `/banking/accounts/${id.hdfc}/lines?status=${status}`)) as Line[];
const lineWith = async (words: string, status = "unmatched") => (await lines(status)).find((l) => l.description.includes(words))!;
const audits = async (entity: string) => ((await get(owner, "/audit-log?limit=200")) as { entity: string; entityId: string | null; userName: string | null; before: Record<string, unknown> | null; after: Record<string, unknown> | null }[]).filter((e) => e.entity === entity);

const STATEMENT = [
  "HDFC BANK Ltd.,,,,,,",
  "Date,Narration,Chq./Ref.No.,Value Dt,Withdrawal Amt.,Deposit Amt.,Closing Balance",
  '02/10/26,SMS CHARGES ONE,,02/10/26,17.70,,"99,982.30"',
  '03/10/26,SMS CHARGES TWO,,03/10/26,17.70,,"99,964.60"',
  '04/10/26,SMS CHARGES THREE,,04/10/26,17.70,,"99,946.90"',
  '05/10/26,MYSTERY CREDIT,,05/10/26,,900.00,"100,846.90"',
  '06/10/26,SMS CHARGES RULE,,06/10/26,17.70,,"100,829.20"',
].join("\n");

async function personWith(name: string, permissions: string[]) {
  const role = await post(owner, "/roles", { name, permissions });
  expect(role.status, JSON.stringify(role.body)).toBe(201);
  const inv = await post(owner, "/invitations", { email: `${name.replace(/\W/g, "")}-${t.run}@test.varchasv.in`, roleId: role.body.id });
  return (await post("", "/invitations/accept", { token: inv.body.inviteUrl.split("/invite/")[1], name, password: "ledger-balanced-1" })).cookie;
}

beforeAll(async () => {
  t = await testApp();
  owner = (await t.signup("bankcontrols")).cookie;
  preparer = await personWith("Bank Preparer", ["banking.view", "banking.create", "banking.edit", "accounts.view"]);
  approver = await personWith("Bank Approver", ["banking.view", "banking.approve", "accounts.view"]);
  const groups: { id: string; key: string }[] = await get(owner, "/accounts/groups");
  id.hdfc = (await post(owner, "/accounts", { name: "HDFC Controls", groupId: groups.find((g) => g.key === "bank_accounts")!.id, openingBalance: "100000" })).body.id;
  for (const a of (await get(owner, "/accounts")) as { id: string; key: string | null }[]) if (a.key) id[a.key] = a.id;
  expect((await post(owner, `/banking/accounts/${id.hdfc}/statements`, { fileName: "oct.csv", csv: STATEMENT })).status).toBe(201);
});
afterAll(() => t.close());

describe("posting from a bank line needs a second person, unless someone holds the distinct right", () => {
  it("lets a preparer suggest, and refuses every direct path", async () => {
    const one = await lineWith("CHARGES ONE");
    const refusedCreate = await post(preparer, `/banking/lines/${one.id}/create`, { accountId: id.bank_charges });
    expect([refusedCreate.status, refusedCreate.body.error]).toEqual([403, "direct_post_not_allowed"]);
    expect((await lineWith("CHARGES ONE")).status).toBe("unmatched");                                   // nothing was posted, nothing changed
    // A rule exists; applying it posts without a checker, so it is the same direct path.
    expect((await put(preparer, `/banking/rules/${(await post(preparer, "/banking/rules", { contains: "CHARGES RULE", direction: "out", accountId: id.bank_charges })).body.id}`, { contains: "CHARGES RULE", direction: "out", accountId: id.bank_charges })).status).toBe(200);
    const refusedRules = await post(preparer, `/banking/accounts/${id.hdfc}/apply-rules`);
    expect([refusedRules.status, refusedRules.body.error]).toEqual([403, "direct_post_not_allowed"]);
    expect((await lineWith("CHARGES RULE")).status).toBe("unmatched");
    const suggested = await post(preparer, `/banking/lines/${one.id}/propose`, { accountId: id.bank_charges });
    expect(suggested.status, JSON.stringify(suggested.body)).toBe(201);
  });

  it("posts a suggestion only when someone else approves it, and never the person who made it", async () => {
    const proposals = (await get(owner, "/banking/proposals?status=proposed")) as { id: string; proposedBy: string | null; basis: string }[];
    const mine = proposals.find((p) => p.basis === "manual")!;
    expect((await post(preparer, `/banking/proposals/${mine.id}/decide`, { decision: "approve" })).status).toBe(403);           // no approve right
    const ownerOwn = await post(owner, "/banking/lines/" + (await lineWith("CHARGES TWO")).id + "/propose", { accountId: id.bank_charges });
    const selfApproval = await post(owner, `/banking/proposals/${ownerOwn.body.id}/decide`, { decision: "approve" });
    expect([selfApproval.status, selfApproval.body.error]).toEqual([403, "own_proposal"]);
    const approved = await post(approver, `/banking/proposals/${mine.id}/decide`, { decision: "approve" });
    expect(approved.status, JSON.stringify(approved.body)).toBe(200);
    expect((await lineWith("CHARGES ONE", "matched")).status).toBe("matched");
  });

  it("lets someone with the distinct right post directly, and records that no second person approved it", async () => {
    const three = await lineWith("CHARGES THREE");
    const direct = await post(owner, `/banking/lines/${three.id}/create`, { accountId: id.bank_charges });
    expect(direct.status, JSON.stringify(direct.body)).toBe(201);
    const entry = (await audits("bank_direct_post")).find((e) => e.entityId === three.id);
    expect(entry?.after).toMatchObject({ by: "created", amount: "17.70" });
    expect(entry?.userName).toBeTruthy();
    expect((await post(owner, `/banking/accounts/${id.hdfc}/apply-rules`)).body.posted).toBe(1);
    expect((await audits("bank_direct_post")).filter((e) => e.after?.by === "rule")).toHaveLength(1);
  });
});

describe("setting a line aside, changing a profile or a rule is on record", () => {
  it("needs a reason, records who and why with before and after, and keeps the line in the reconciliation as excluded", async () => {
    const mystery = await lineWith("MYSTERY");
    expect((await post(preparer, `/banking/lines/${mystery.id}/ignore`, {})).status).toBe(400);
    expect((await post(preparer, `/banking/lines/${mystery.id}/ignore`, { reason: "x" })).status).toBe(400);
    expect((await post(preparer, `/banking/lines/${mystery.id}/ignore`, { reason: "Customer will confirm next week" })).status).toBe(200);
    const entry = (await audits("bank_line")).find((e) => e.entityId === mystery.id && e.after?.status === "ignored");
    expect(entry).toMatchObject({ before: { status: "unmatched" }, after: { status: "ignored", reason: "Customer will confirm next week", credit: "900.00" } });
    expect(entry?.userName).toBeTruthy();
    const brs = await get(owner, `/banking/accounts/${id.hdfc}/reconciliation?asOf=2026-10-31`);
    expect(brs.excluded).toEqual([expect.objectContaining({ description: expect.stringContaining("MYSTERY"), amount: "900.00", side: "credit", reason: "Customer will confirm next week" })]);
    expect(brs.bankCredits.rows).toEqual([expect.objectContaining({ excluded: true, amount: "900.00" })]);       // still a difference: ignoring does not put it in the books
    expect(Number(brs.statement.difference)).toBeCloseTo(0, 2);
    const csv = (await t.call(owner, "GET", `/banking/accounts/${id.hdfc}/reconciliation-export?asOf=2026-10-31`)).body as string;
    expect(csv).toContain("Excluded by reviewer");
    expect(csv).toContain("Customer will confirm next week");
  });

  it("audits a bank profile change and a rule created or edited, with what it was before", async () => {
    expect((await put(owner, `/banking/accounts/${id.hdfc}/profile`, { bankName: "HDFC Bank", accountLast4: "1234", ifsc: "HDFC0001234" })).status).toBe(200);
    expect((await put(owner, `/banking/accounts/${id.hdfc}/profile`, { bankName: "HDFC Bank", accountLast4: "9999", ifsc: "HDFC0001234" })).status).toBe(200);
    const profile = await audits("bank_profile");
    expect(profile.find((e) => e.after?.accountLast4 === "9999")).toMatchObject({ before: { accountLast4: "1234" } });
    const rule = (await post(owner, "/banking/rules", { contains: "ATM FEE", direction: "out", accountId: id.bank_charges })).body;
    expect((await put(owner, `/banking/rules/${rule.id}`, { contains: "ATM FEE", direction: "out", accountId: id.bank_charges, priority: 5 })).status).toBe(200);
    const rules = (await audits("bank_rule")).filter((e) => e.entityId === rule.id);
    expect(rules.map((e) => (e.before ? "update" : "create")).sort()).toEqual(["create", "update"]);
  });
});
