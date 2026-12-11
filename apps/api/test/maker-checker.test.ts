import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { testApp } from "./helpers.js";

// Maker-checker. Approval is a second person's job: whoever raised an entry must not be the one who
// signs it off. Before this, one user could create, submit and approve their own expense claim and the
// voucher posted. The bar lifts only for a holder of special.approveOwnEntry — a right no built-in role
// carries except the owner and the administrator, so a business of one still works and the audit row
// says that it was a self-approval.

let t: Awaited<ReturnType<typeof testApp>>;
let owner = "";
let clerk = "";
const id: Record<string, string> = {};

const ownerGet = async (url: string) => (await t.call(owner, "GET", url)).body;

beforeAll(async () => {
  t = await testApp();
  owner = (await t.signup("makerchecker", { gstin: "27AAPFU0939F1ZV" })).cookie as string;

  // One role that can both raise and sign off all three kinds of entry, and holds no override right.
  const role = await t.call(owner, "POST", "/roles", {
    name: "Clerk Who Approves",
    permissions: [
      "expenses.view", "expenses.create", "expenses.edit", "expenses.submit", "expenses.approve",
      "inventory.view", "inventory.create", "inventory.edit", "inventory.approve",
      "hr.view", "hr.create", "hr.edit", "payroll.view", "payroll.create", "payroll.approve",
      "accounts.view", "company.view",
    ],
  });
  expect(role.status, JSON.stringify(role.body)).toBe(201);

  const email = `clerk-${t.run}@test.varchasv.in`;
  const inv = await t.call(owner, "POST", "/invitations", { email, roleId: role.body.id });
  expect(inv.status, JSON.stringify(inv.body)).toBe(201);
  const token = inv.body.inviteUrl.split("/invite/")[1];
  const accept = await t.call("", "POST", "/invitations/accept", { token, name: "Clerk Who Approves", password: "one-pair-of-hands-1" });
  expect(accept.status, JSON.stringify(accept.body)).toBe(200);
  clerk = accept.cookie as string;

  for (const a of (await ownerGet("/accounts")) as { id: string; key: string | null }[]) if (a.key) id[a.key] = a.id;
  id.hotel = ((await ownerGet("/expenses/categories")) as { id: string; name: string }[]).find((x) => x.name === "Hotel stay")!.id;
  const setup = await ownerGet("/inventory/setup");
  id.warehouse = setup.warehouses[0].id;
  // A count needs something in scope to count.
  const item = await t.call(owner, "POST", "/items", { name: "Counted Cloth", hsn: "5208", gstRate: "5", uomId: setup.uoms.find((u: { code: string }) => u.code === "PCS").id, rate: "100" });
  expect(item.status, JSON.stringify(item.body)).toBe(201);
  id.item = item.body.id;
  id.emp = (await t.call(owner, "POST", "/employees", {
    name: "Reimbursed Person", gender: "female", joinedOn: "2026-09-01", workState: "27",
    components: [{ code: "BASIC", name: "Basic", monthly: "20000", pfWage: true }],
  })).body.id;
});
afterAll(() => t.close());

const raiseClaim = async (cookie: string, title: string) => {
  const made = await t.call(cookie, "POST", "/expenses/claims", {
    employeeId: id.emp, date: "2026-10-10", title, submit: true,
    lines: [{ date: "2026-10-10", categoryId: id.hotel, description: "One night", amount: "500" }],
  });
  expect(made.status, JSON.stringify(made.body)).toBe(201);
  return made.body.id as string;
};

describe("one person cannot be both maker and checker", () => {
  it("refuses an expense claim approved by whoever raised it", async () => {
    const claim = await raiseClaim(clerk, "Claim the clerk raised");
    const self = await t.call(clerk, "POST", `/expenses/claims/${claim}/approve`);
    expect(self.status, JSON.stringify(self.body)).toBe(403);
    expect(self.body.error).toBe("own_claim");

    // A second pair of eyes settles it.
    const other = await t.call(owner, "POST", `/expenses/claims/${claim}/approve`);
    expect(other.status, JSON.stringify(other.body)).toBe(200);
  });

  it("refuses a stock count approved by whoever submitted it", async () => {
    const started = await t.call(clerk, "POST", "/stock-counts", { warehouseId: id.warehouse, name: "Clerk's own count" });
    expect(started.status, JSON.stringify(started.body)).toBe(201);
    expect((await t.call(clerk, "POST", `/stock-counts/${started.body.id}/submit`)).status).toBe(200);
    const self = await t.call(clerk, "POST", `/stock-counts/${started.body.id}/approve`, {});
    expect(self.status, JSON.stringify(self.body)).toBe(403);
    expect(self.body.error).toBe("own_count");

    expect((await t.call(owner, "POST", `/stock-counts/${started.body.id}/approve`, {})).status).toBe(200);
  });

  it("refuses a loan request decided by whoever asked for it", async () => {
    const asked = await t.call(clerk, "POST", `/employees/${id.emp}/loan-requests`, { kind: "advance", amount: "5000", instalment: "1000", reason: "Medical" });
    expect(asked.status, JSON.stringify(asked.body)).toBe(201);
    const self = await t.call(clerk, "POST", `/loan-requests/${asked.body.id}/decide`, { decision: "approve", date: "2026-10-11", accountId: id.cash });
    expect(self.status, JSON.stringify(self.body)).toBe(403);
    expect(self.body.error).toBe("own_request");

    expect((await t.call(owner, "POST", `/loan-requests/${asked.body.id}/decide`, { decision: "approve", date: "2026-10-11", accountId: id.cash })).status).toBe(200);
  });
});

describe("the override exists so a business of one still works", () => {
  it("lets an owner approve their own claim and records that it happened", async () => {
    const claim = await raiseClaim(owner, "Claim the owner raised");
    expect((await t.call(owner, "POST", `/expenses/claims/${claim}/approve`)).status).toBe(200);

    const rows = (await ownerGet("/audit-log?limit=200")) as { entity: string; entityId: string; action: string; after: Record<string, unknown> | null }[];
    const row = rows.find((r) => r.entity === "expense_claim" && r.entityId === claim && r.action === "approve");
    expect(row?.after).toMatchObject({ selfApproved: true });
  });
});
