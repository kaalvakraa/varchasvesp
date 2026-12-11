import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { testApp } from "./helpers.js";

// A buyer needs the list of suppliers to raise an order, a bill or an inward challan. That list used to be
// built in the web app by reading the whole chart of accounts, which needs `accounts.view` — a right the
// purchase role does not hold and should not need, since it would also show every expense, income and
// capital ledger in the business. Nine pages failed with "This page couldn't load" because of it.
// `/suppliers` and `/customers` answer the narrow question instead, each gated on the module that asks it.

let t: Awaited<ReturnType<typeof testApp>>;
let owner = "";
let buyer = "";
let seller = "";
let payrollClerk = "";
const id: Record<string, string> = {};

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
  owner = (await t.signup("partylists", { gstin: "27AAPFU0939F1ZV" })).cookie as string;
  const groups = (await t.call(owner, "GET", "/accounts/groups")).body as { id: string; key: string }[];
  const group = (k: string) => groups.find((g) => g.key === k)!.id;
  id.supplier = (await t.call(owner, "POST", "/accounts", { name: "Nagpur Yarn Mills", groupId: group("sundry_creditors"), stateCode: "27", gstin: "27AAPFU0939F1ZV" })).body.id;
  id.customer = (await t.call(owner, "POST", "/accounts", { name: "Pune Fabric House", groupId: group("sundry_debtors"), stateCode: "27", creditDays: 30 })).body.id;
  buyer = await invite("purchase", "Bala Buyer", "raises-the-order-1");
  seller = await invite("sales", "Sana Seller", "writes-the-invoice-1");
  payrollClerk = await invite("hr", "Harsha Clerk", "pays-the-salaries-1");
});
afterAll(() => t.close());

describe("the purchase role can list suppliers without reading the books", () => {
  it("is still refused the whole chart of accounts", async () => {
    expect((await t.call(buyer, "GET", "/auth/me")).body.permissions).not.toContain("accounts.view");
    expect((await t.call(buyer, "GET", "/accounts")).status).toBe(403);
    expect((await t.call(buyer, "GET", "/accounts/groups")).status).toBe(403);
  });

  it("gets the suppliers it needs to raise an order", async () => {
    const res = await t.call(buyer, "GET", "/suppliers");
    expect(res.status, JSON.stringify(res.body)).toBe(200);
    const rows = res.body as { id: string; name: string; gstin: string | null; stateCode: string | null }[];
    expect(rows.find((r) => r.id === id.supplier)).toMatchObject({ name: "Nagpur Yarn Mills", gstin: "27AAPFU0939F1ZV", stateCode: "27" });
    // Only suppliers: a customer is not one, and nothing carries a balance the role may not see.
    expect(rows.some((r) => r.id === id.customer)).toBe(false);
    expect(Object.keys(rows[0]!)).not.toContain("balance");
  });

  it("is not handed the customer list, which is the sales module's business", async () => {
    expect((await t.call(buyer, "GET", "/customers")).status).toBe(403);
  });
});

describe("the sales role can list customers the same way", () => {
  it("gets the customers it needs to raise an invoice", async () => {
    const res = await t.call(seller, "GET", "/customers");
    expect(res.status, JSON.stringify(res.body)).toBe(200);
    const rows = res.body as { id: string; name: string; creditDays: number | null }[];
    expect(rows.find((r) => r.id === id.customer)).toMatchObject({ name: "Pune Fabric House", creditDays: 30 });
    expect(rows.some((r) => r.id === id.supplier)).toBe(false);
  });

  it("is refused the whole chart of accounts and the supplier list", async () => {
    expect((await t.call(seller, "GET", "/accounts")).status).toBe(403);
    expect((await t.call(seller, "GET", "/suppliers")).status).toBe(403);
  });
});

describe("whoever may read the books still sees both", () => {
  it("answers the owner on either list", async () => {
    expect((await t.call(owner, "GET", "/suppliers")).status).toBe(200);
    expect((await t.call(owner, "GET", "/customers")).status).toBe(200);
  });

  it("keeps one business's parties out of another's", async () => {
    const other = (await t.signup("partylists-other")).cookie as string;
    expect(((await t.call(other, "GET", "/suppliers")).body as { name: string }[]).some((r) => r.name === "Nagpur Yarn Mills")).toBe(false);
  });
});

// The same defect sits on the HR side and nobody filed it: the hr role holds payroll.submit, so paying
// salaries is its job, but every screen that pays anything asks the web app for a cash or bank account and
// that list was built from the chart of accounts too. Five HR pages failed for the one role meant to use
// them — the payroll run, statutory payments, stipends, loan requests and the employee page.
describe("the hr role can pick a payment account without reading the books", () => {
  it("is refused the chart of accounts, as it should be", async () => {
    const me = (await t.call(payrollClerk, "GET", "/auth/me")).body;
    expect(me.permissions).toContain("payroll.submit");
    expect(me.permissions).not.toContain("accounts.view");
    expect((await t.call(payrollClerk, "GET", "/accounts")).status).toBe(403);
  });

  it("gets the cash and bank ledgers it needs to pay salaries, and nothing else", async () => {
    const res = await t.call(payrollClerk, "GET", "/cash-bank-accounts");
    expect(res.status, JSON.stringify(res.body)).toBe(200);
    const rows = res.body as { id: string; name: string }[];
    expect(rows.length).toBeGreaterThan(0);
    // Cash and bank only: a supplier ledger is not a payment account.
    expect(rows.some((r) => r.id === id.supplier)).toBe(false);
    // No balance: how much is in the bank is not payroll's business.
    expect(Object.keys(rows[0]!)).toEqual(["id", "name", "nameHi"]);
  });

  it("is still not handed suppliers or customers", async () => {
    expect((await t.call(payrollClerk, "GET", "/suppliers")).status).toBe(403);
    expect((await t.call(payrollClerk, "GET", "/customers")).status).toBe(403);
  });

  it("answers the owner too", async () => {
    expect((await t.call(owner, "GET", "/cash-bank-accounts")).status).toBe(200);
  });
});
