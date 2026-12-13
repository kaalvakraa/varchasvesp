import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { businessDate } from "@varchasv/domain";
import { testApp } from "./helpers.js";

// Module 7 (Accounting) audit: checks on vouchers keyed by hand and on repeating vouchers, journal approval by a second
// person (SEC-7), and the stock row of the reconciliation overview under the stock-register basis (QA-2).

let t: Awaited<ReturnType<typeof testApp>>;
let c: string;
const id: Record<string, string> = {};
const get = async (url: string) => (await t.call(c, "GET", url)).body;
const post = (url: string, body: unknown, cookie = c) => t.call(cookie, "POST", url, body);
const today = () => businessDate();

beforeAll(async () => {
  t = await testApp();
  c = (await t.signup("accounting-audit")).cookie;
  const groups: { id: string; key: string }[] = await get("/accounts/groups");
  const group = (key: string) => groups.find((g) => g.key === key)!.id;
  for (const a of await get("/accounts")) if (a.key) id[a.key] = a.id;
  id.rent = (await post("/accounts", { name: "Office rent", groupId: group("indirect_expenses") })).body.id;
  id.old = (await post("/accounts", { name: "Old telephone", groupId: group("indirect_expenses") })).body.id;
  expect((await t.call(c, "PATCH", `/accounts/${id.old}`, { archived: true })).status).toBe(200);
  // Stock kept in the ledger first (Rs 100), then moved to the register basis from 2026-10-02 with an equal register opening.
  id.stock = (await post("/accounts", { name: "Legacy stock", groupId: group("stock_in_hand"), openingBalance: "100" })).body.id;
  await t.call(c, "PATCH", `/accounts/${id.owners_capital}`, { openingBalance: "-100" });
  const setup = await get("/inventory/setup");
  id.wh = setup.warehouses[0].id;
  id.item = (await post("/items", { name: "Register stock", uomId: setup.uoms[0].id, gstRate: "5" })).body.id;
  expect((await post("/stock-journals", { kind: "adjustment", date: "2026-10-01", lines: [{ itemId: id.item, warehouseId: id.wh, qty: "10", rate: "10", direction: "in" }] })).status).toBe(201);
  const policy = await post("/accounts/stock-reporting-policy", { effectiveFrom: "2026-10-02", reason: "Register opening agreed with the stock ledger" });
  expect(policy.status, JSON.stringify(policy.body)).toBe(201);
});
afterAll(() => t.close());

const jv = (lines: object[], extra: object = {}) => post("/vouchers", { type: "journal", date: today(), narration: "Audit", lines, ...extra });

describe("vouchers keyed by hand", () => {
  it("refuses a voucher that debits and credits the same account by the same amount", async () => {
    // Office rent Dr 500 / Office rent Cr 500 balances (500 = 500) but nets to 0 on the only account: nothing changes.
    const r = await jv([{ accountId: id.rent, debit: "500" }, { accountId: id.rent, credit: "500" }]);
    expect(r.status).toBe(400);
    expect(r.body.error).toBe("no_net_effect");
    // The same rent paid in cash is a real entry: Office rent Dr 500, Cash Cr 500.
    expect((await post("/vouchers", { type: "payment", date: today(), lines: [{ accountId: id.rent, debit: "500" }, { accountId: id.cash, credit: "500" }] })).status).toBe(201);
  });

  it("refuses a hand entry to the stock-in-hand ledger once stock comes from the register", async () => {
    // Under the register basis the ledger moves only at the closing-stock journal; a hand entry would break the opening bridge.
    const r = await jv([{ accountId: id.stock, debit: "50" }, { accountId: id.owners_capital, credit: "50" }], { date: "2026-10-05" });
    expect(r.body.error).toBe("stock_ledger_kept_by_register");
  });

  it("stores a blank narration as none, and filters the list by any voucher type", async () => {
    const v = (await post("/vouchers", { type: "payment", date: today(), narration: "   ", lines: [{ accountId: id.rent, debit: "1" }, { accountId: id.cash, credit: "1" }] })).body;
    expect((await get(`/vouchers/${v.id}`)).narration).toBeNull();
    expect((await t.call(c, "GET", `/vouchers?type=sales&from=2026-04-01&to=${today()}`)).status).toBe(200);
    expect((await t.call(c, "GET", `/vouchers?type=DROP&from=2026-04-01&to=${today()}`)).body.error).toBe("validation");
  });

  it("refuses a profit and loss period that ends before it begins", async () => {
    expect((await t.call(c, "GET", "/reports/profit-loss?from=2026-12-01&to=2026-04-01")).body.error).toBe("invalid_period");
  });
});

describe("repeating vouchers", () => {
  const rec = (lines: object[], extra: object = {}) => post("/recurring-vouchers", { name: "Monthly rent", type: "payment", frequency: "monthly", dayOfMonth: 5, startOn: today(), lines, ...extra });
  it("checks the lines and the start date as a voucher keyed by hand would be checked", async () => {
    expect((await rec([{ accountId: id.old, debit: "10" }, { accountId: id.cash, credit: "10" }])).body.error).toBe("account_archived");
    expect((await rec([{ accountId: "00000000-0000-4000-8000-000000000000", debit: "10" }, { accountId: id.cash, credit: "10" }])).body.error).toBe("unknown_account");
    expect((await rec([{ accountId: id.rent, debit: "10", credit: "10" }, { accountId: id.cash, credit: "10" }])).status).toBe(400);
    expect((await rec([{ accountId: id.rent, debit: "10" }, { accountId: id.rent, credit: "10" }], { type: "journal" })).body.error).toBe("no_net_effect");
    expect((await rec([{ accountId: id.rent, debit: "10" }, { accountId: id.cash, credit: "10" }], { startOn: "2020-04-01" })).body.error).toBe("before_books_begin");
    expect((await rec([{ accountId: id.rent, debit: "10" }, { accountId: id.cash, credit: "10" }])).status).toBe(201);
  });
});

describe("journal approval by a second person (SEC-7)", () => {
  let junior: string;
  let held: string;
  beforeAll(async () => {
    const role = (await post("/roles", { name: "Junior accountant", permissions: ["accounts.view", "accounts.create", "reports.view"] })).body;
    const inv = await post("/invitations", { email: `junior-${t.run}@test.varchasv.in`, roleId: role.id });
    junior = (await t.call("", "POST", "/invitations/accept", { token: inv.body.inviteUrl.split("/invite/")[1], name: "Junior", password: "ledger-balanced-1" })).cookie;
  });

  it("holds a journal keyed by someone without the approve right, and posts other vouchers as usual", async () => {
    expect((await t.call(junior, "PUT", "/settings/preferences", { "txn.journalApproval": true })).status).toBe(403);
    expect((await t.call(c, "PUT", "/settings/preferences", { "txn.journalApproval": true })).status).toBe(200);
    const body = { type: "journal", date: today(), narration: "Rent provision", clientId: crypto.randomUUID(), lines: [{ accountId: id.rent, debit: "1500.00" }, { accountId: id.cash, credit: "1500.00" }] };
    const r = await post("/vouchers", body, junior);
    expect(r.status).toBe(202);
    held = r.body.pendingApproval;
    // Sending it again (a retry) gives the same held journal, not a second one.
    expect((await post("/vouchers", body, junior)).body.pendingApproval).toBe(held);
    expect((await post("/vouchers", { type: "payment", date: today(), lines: [{ accountId: id.rent, debit: "1" }, { accountId: id.cash, credit: "1" }] }, junior)).status).toBe(201);
    expect((await post("/recurring-vouchers", { name: "Junior JV", type: "journal", frequency: "monthly", dayOfMonth: 5, startOn: today(), lines: [{ accountId: id.rent, debit: "10" }, { accountId: id.cash, credit: "10" }] }, junior)).body.error).toBe("journal_needs_approver");
    const list = (await t.call(junior, "GET", "/vouchers/held")).body;
    expect(list).toHaveLength(1);
    expect(list[0]).toMatchObject({ total: "1500.00", narration: "Rent provision" });
  });

  it("lets only another person with the approve right decide, and keeps it out of the bank-details queue", async () => {
    expect((await post(`/vouchers/held/${held}/decide`, { decision: "approve" }, junior)).status).toBe(403);
    expect((await t.call(c, "PUT", "/settings/preferences", { "txn.journalApproval": false })).body.error).toBe("journals_pending");
    expect(((await get("/change-requests")) as { kind: string }[]).some((x) => x.kind === "manual_journal")).toBe(false);
    expect((await post(`/change-requests/${held}/decide`, { decision: "approve" })).status).toBe(404);
    expect((await post(`/vouchers/held/${held}/decide`, { decision: "reject" })).status).toBe(400);
    const d = await post(`/vouchers/held/${held}/decide`, { decision: "approve" });
    expect(d.status, JSON.stringify(d.body)).toBe(200);
    const v = await get(`/vouchers/${d.body.voucherId}`);
    expect(v).toMatchObject({ type: "journal", total: "1500.00", status: "posted" });
    expect((await post(`/vouchers/held/${held}/decide`, { decision: "approve" })).body.error).toBe("request_already_decided");
  });

  it("records a rejection with its reason, and then lets approval be switched off", async () => {
    const r = await post("/vouchers", { type: "journal", date: today(), narration: "Wrong head", clientId: crypto.randomUUID(), lines: [{ accountId: id.rent, debit: "2" }, { accountId: id.cash, credit: "2" }] }, junior);
    expect((await post(`/vouchers/held/${r.body.pendingApproval}/decide`, { decision: "reject", note: "Book it to repairs" })).status).toBe(200);
    expect((await get("/vouchers/held?status=rejected"))[0]).toMatchObject({ narration: "Wrong head", decisionNote: "Book it to repairs" });
    expect((await t.call(c, "PUT", "/settings/preferences", { "txn.journalApproval": false })).status).toBe(200);
  });
});

describe("reconciliation overview under the stock-register basis (QA-2)", () => {
  it("checks the opening bridge and shows the movement since the last closing-stock entry, instead of calling it a difference", async () => {
    // Register opening 100 = ledger opening 100 on 2026-10-01. Issuing 1 unit at Rs 10 brings the register to 90 while the
    // ledger stays at 100 until the next closing-stock journal: a movement of -10, not a reconciliation gap.
    expect((await post("/stock-journals", { kind: "issue", date: "2026-10-03", lines: [{ itemId: id.item, warehouseId: id.wh, qty: "1" }] })).status).toBe(201);
    const row = (await get("/accounts/reconciliation-overview")).rows.find((r: { area: string }) => r.area === "stock");
    expect(row).toMatchObject({ state: "ok", left: "90.00", right: "100.00", difference: "0.00", register: { effectiveFrom: "2026-10-02", ledgerOpening: "100.00", registerOpening: "100.00", sinceClose: "-10.00" } });
  });
});
