import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { testApp } from "./helpers.js";

// Module 10 of the module audit (Banking). An Assam business, as the owner's books are.
let t: Awaited<ReturnType<typeof testApp>>;
let c: string;
const id: Record<string, string> = {};
const get = async (url: string) => (await t.call(c, "GET", url)).body;
const post = (url: string, body: unknown) => t.call(c, "POST", url, body);

const SBI = [
  "Date,Narration,Chq./Ref.No.,Value Dt,Withdrawal Amt.,Deposit Amt.,Closing Balance",
  "05/10/26,SMS CHARGES FOR SEP,,05/10/26,17.70,,\"49,982.30\"",
  "07/10/26,TRANSFER TO AXIS A/C,,07/10/26,\"5,000.00\",,\"44,982.30\"",
].join("\n");

beforeAll(async () => {
  t = await testApp();
  c = (await t.signup("bank-audit", { gstin: "18AAPFU0939F1ZU", stateCode: "18" })).cookie;
  const groups: { id: string; key: string }[] = await get("/accounts/groups");
  const group = (k: string) => groups.find((g) => g.key === k)!.id;
  id.sbi = (await post("/accounts", { name: "SBI Current", groupId: group("bank_accounts"), openingBalance: "50000" })).body.id;
  id.axis = (await post("/accounts", { name: "Axis Current", groupId: group("bank_accounts") })).body.id;
  id.old = (await post("/accounts", { name: "Old Charges", groupId: group("indirect_expenses") })).body.id;
  expect((await t.call(c, "PATCH", `/accounts/${id.old}`, { archived: true })).status).toBe(200);
  for (const a of await get("/accounts") as { id: string; key: string | null }[]) if (a.key) id[a.key] = a.id;
});
afterAll(() => t.close());

describe("banking audit", () => {
  it("a rule that names the bank itself is skipped, not a reason to stop every other line", async () => {
    expect((await post(`/banking/accounts/${id.sbi}/statements`, { fileName: "sbi-oct.csv", csv: SBI })).body).toMatchObject({ added: 2, matched: 0 });
    // The transfer rule points at SBI itself: posting a line of SBI against SBI is refused (same_account), so before the fix the whole run failed with it.
    expect((await post("/banking/rules", { contains: "transfer", direction: "out", accountId: id.sbi, priority: 1 })).status).toBe(201);
    expect((await post("/banking/rules", { contains: "sms charges", direction: "out", accountId: id.bank_charges })).status).toBe(201);
    const r = await post(`/banking/accounts/${id.sbi}/apply-rules`, {});
    expect(r.status).toBe(200);
    expect(r.body.posted).toBe(1);
    const open = await get(`/banking/accounts/${id.sbi}/lines?status=unmatched`) as { id: string; description: string }[];
    expect(open.map((l) => l.description)).toEqual(["TRANSFER TO AXIS A/C"]);
    id.line = open[0]!.id;
  });

  it("refuses an archived ledger for a rule or for an entry made from a line", async () => {
    expect((await post("/banking/rules", { contains: "old fee", direction: "out", accountId: id.old })).body.error).toBe("unknown_account");
    expect((await post(`/banking/lines/${id.line}/create`, { accountId: id.old })).body.error).toBe("unknown_account");
    // Setting a line aside needs a real reason, and says so in words the screen has, not the checker's own English.
    expect((await post(`/banking/lines/${id.line}/ignore`, { reason: "x" })).body.issues[0].message).toBe("reason_required");
    // The line is untouched by the refusal and can still be accounted for properly: a transfer to another bank is a contra.
    const ok = await post(`/banking/lines/${id.line}/create`, { accountId: id.axis, narration: "Own transfer" });
    expect(ok.status).toBe(201);
    expect((await get(`/vouchers/${ok.body.id}`)).type).toBe("contra");
    expect(await get(`/banking/accounts/${id.sbi}/lines?status=unmatched`)).toEqual([]);
  });

  it("checks the bank details with messages of their own, and keeps the IFSC in capitals", async () => {
    const put = (body: unknown) => t.call(c, "PUT", `/banking/accounts/${id.sbi}/profile`, body);
    // The screen shows the first issue's message, so each field names its own problem rather than a general "check the form".
    expect((await put({ accountLast4: "12a4" })).body.issues[0].message).toBe("invalid_last4");
    expect((await put({ ifsc: "SBIN1234567" })).body.issues[0].message).toBe("invalid_ifsc"); // the fifth character is always 0
    expect((await put({ bankName: "State Bank of India", accountLast4: "4321", ifsc: "sbin0001234" })).status).toBe(200);
    expect(((await get("/banking/accounts")) as { id: string; profile: { ifsc: string } }[]).find((b) => b.id === id.sbi)!.profile.ifsc).toBe("SBIN0001234");
  });

  it("blocks the month close while Axis has entries no statement covers, until someone signs it off (QA-3)", async () => {
    const list = async () => (await get("/close/checklist?period=2026-10")).items as { key: string; severity: string; clear: boolean; items: { ref: string; detail: string }[] }[];
    const covered = (await list()).find((i) => i.key === "bankNotCovered")!;
    expect(covered.severity).toBe("error");
    expect(covered.clear).toBe(false);
    expect(covered.items.map((i) => i.ref)).toEqual(["Axis Current"]); // SBI's October is covered by its statement
    const refused = await post("/close/month", { period: "2026-10" });
    expect(refused.status).toBe(409);
    expect(refused.body.error).toBe("checklist_open");
    expect((await post("/close/signoff", { period: "2026-10", key: "bankNotCovered", note: "Axis statement for October not received yet; transfer agreed to SBI" })).status).toBe(200);
    expect((await list()).find((i) => i.key === "bankNotCovered")!.clear).toBe(true);
  });
});
