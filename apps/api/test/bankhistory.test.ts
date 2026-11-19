import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { testApp } from "./helpers.js";

// A reconciliation statement as on a past date must read the bank and the books as they stood on that date, whatever has been matched since.
let t: Awaited<ReturnType<typeof testApp>>;
let c: string;
const id: Record<string, string> = {};

const get = async (url: string) => (await t.call(c, "GET", url)).body;
const post = (url: string, body: unknown = {}) => t.call(c, "POST", url, body);
type Brs = {
  balancePerBooks: string; balancePerBank: string;
  notPresented: { rows: { amount: string }[] }; notCredited: { rows: { number: string; amount: string }[] };
  bankDebits: { rows: { amount: string }[] }; bankCredits: { rows: { description: string; amount: string }[] };
  statement: { balance: string; difference: string } | null;
};
const brs = (asOf: string) => get(`/banking/accounts/${id.bank}/reconciliation?asOf=${asOf}`) as Promise<Brs>;
const credits = (r: Brs) => r.bankCredits.rows.map((x) => `${x.description.split(" ").pop()}:${x.amount}`);
const waiting = (r: Brs) => r.notCredited.rows.map((x) => x.amount);

const STATEMENT = [
  "HDFC BANK Ltd.,,,,,,",
  "Date,Narration,Chq./Ref.No.,Value Dt,Withdrawal Amt.,Deposit Amt.,Closing Balance",
  '30/09/26,NEFT CREDIT ALPHA,,30/09/26,,"1,000.00","101,000.00"',
  '03/10/26,NEFT CREDIT BETA,,03/10/26,,500.00,"101,500.00"',
].join("\n");

beforeAll(async () => {
  t = await testApp();
  c = (await t.signup("bankhistory")).cookie;
  const groups: { id: string; key: string }[] = await get("/accounts/groups");
  id.bank = (await post("/accounts", { name: "History Bank", groupId: groups.find((g) => g.key === "bank_accounts")!.id, openingBalance: "100000" })).body.id;
  id.customer = (await post("/accounts", { name: "History Customer", groupId: groups.find((g) => g.key === "sundry_debtors")!.id, stateCode: "27" })).body.id;
  expect((await post(`/banking/accounts/${id.bank}/statements`, { fileName: "q.csv", csv: STATEMENT })).status).toBe(201);
  const receipt = async (date: string, amount: string) => (await post("/vouchers", { type: "receipt", date, lines: [{ accountId: id.bank, debit: amount }, { accountId: id.customer, credit: amount }] })).body.id as string;
  id.late = await receipt("2026-10-02", "1000");      // the books record the 1000 on 2 October; the bank credited it on 30 September
  id.early = await receipt("2026-09-29", "500");      // the books record the 500 on 29 September; the bank credited it on 3 October
  const lines = (await get(`/banking/accounts/${id.bank}/lines?status=unmatched`)) as { id: string; description: string }[];
  id.alpha = lines.find((l) => l.description.includes("ALPHA"))!.id;
  id.beta = lines.find((l) => l.description.includes("BETA"))!.id;
  expect((await post(`/banking/lines/${id.alpha}/match`, { voucherIds: [id.late] })).status).toBe(200);
  expect((await post(`/banking/lines/${id.beta}/match`, { voucherIds: [id.early] })).status).toBe(200);
});
afterAll(() => t.close());

describe("a bank line matched to an entry dated after the cutoff", () => {
  it("is still a bank-only item on the cutoff date, and the statement reconciles", async () => {
    const r = await brs("2026-09-30");
    expect(credits(r)).toEqual(["ALPHA:1000.00"]);                       // the books did not have it on 30 September
    expect(waiting(r)).toEqual(["500.00"]);                             // the 500 was in the books and not yet credited by the bank
    expect(r.balancePerBooks).toBe("100500.00");
    expect(r.balancePerBank).toBe("101000.00");
    expect(r.statement).toMatchObject({ balance: "101000.00", difference: "0.00" });
  });

  it("is cleared once both sides are inside the date", async () => {
    const r = await brs("2026-10-31");
    expect(credits(r)).toEqual([]);
    expect(waiting(r)).toEqual([]);
    expect(r.statement).toMatchObject({ balance: "101500.00", difference: "0.00" });
  });
});

describe("after the matched entry is cancelled, or the match is undone", () => {
  it("shows the bank line as bank-only again when its entry is cancelled", async () => {
    expect((await post(`/vouchers/${id.late}/cancel`, { reason: "Entered against the wrong customer" })).status).toBe(200);
    const r = await brs("2026-10-31");
    expect(credits(r)).toEqual(["ALPHA:1000.00"]);
    expect(r.balancePerBooks).toBe("100500.00");
    expect(r.statement).toMatchObject({ difference: "0.00" });
  });

  it("shows both again when a match is undone, the entry as waiting and the line as bank-only", async () => {
    expect((await post(`/banking/lines/${id.beta}/unmatch`)).status).toBe(200);
    const r = await brs("2026-10-31");
    expect(credits(r).sort()).toEqual(["ALPHA:1000.00", "BETA:500.00"]);
    expect(waiting(r)).toEqual(["500.00"]);
    expect(r.statement).toMatchObject({ difference: "0.00" });
  });
});
