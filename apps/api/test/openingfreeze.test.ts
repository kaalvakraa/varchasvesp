import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { testApp } from "./helpers.js";

// Once a month is closed the opening position is frozen: no edit, import, undo or opening-stock change may rewrite it, and history stays as it was.
let t: Awaited<ReturnType<typeof testApp>>;
let c: string;
const id: Record<string, string> = {};
const PERIOD = "2026-10";

const get = async (url: string) => (await t.call(c, "GET", url)).body;
const post = (url: string, body: unknown = {}) => t.call(c, "POST", url, body);
const patch = (url: string, body: unknown) => t.call(c, "PATCH", url, body);
const rows = (...rs: Record<string, string>[]) => rs.map((row, i) => ({ line: i + 2, row }));
// This business is deliberately set up one piece at a time - a party with an opening, then a balances
// sheet, then opening stock - so the openings are out of balance at every step in between. That is the
// ordinary shape of onboarding, and `allowUnbalanced` is how the importer is told the imbalance is known
// about rather than accidental (QA-C-001). The trial balance here is never claimed to balance.
const studio = (target: string, rs: Record<string, string>[]) => post("/import/studio/commit", { target, rows: rows(...rs), allowUnbalanced: true });
const tb = async () => JSON.stringify((await get("/reports/trial-balance?asOf=2026-10-31")).rows.map((x: { accountId: string; closing: string }) => [x.accountId, x.closing]).sort());
const auditRows = async () => { const r = await get("/audit-log?limit=200"); return (Array.isArray(r) ? r : (r.rows ?? r.items ?? r.entries)) as Audit[]; };
type Audit = { entity: string; entityId: string | null; after: Record<string, unknown> | null; before: Record<string, unknown> | null };
const audits = async (entity: string) => (await auditRows()).filter((e) => e.entity === entity);

let batches: Record<string, string> = {};
let openingJournal = "";

beforeAll(async () => {
  t = await testApp();
  c = (await t.signup("openingfreeze", { gstin: "27AAPFU0939F1ZV" })).cookie;
  const groups: { id: string; key: string }[] = await get("/accounts/groups");
  id.debtors = groups.find((g) => g.key === "sundry_debtors")!.id;
  id.capitalGroup = groups.find((g) => g.key === "capital")!.id;
  id.expenseGroup = groups.find((g) => g.key === "indirect_expenses")!.id;
  id.otherExpenseGroup = groups.find((g) => g.key === "direct_expenses")!.id;
  id.customer = (await post("/accounts", { name: "Freeze Customer", groupId: id.debtors, stateCode: "27", openingBalance: "1000" })).body.id;
  id.freezeRent = (await post("/accounts", { name: "Freeze Rent", groupId: id.expenseGroup })).body.id;
  id.freezeFreight = (await post("/accounts", { name: "Freeze Freight", groupId: id.otherExpenseGroup })).body.id;
  id.purchaseGroup = groups.find((g) => g.key === "purchase_accounts")!.id;
  for (const a of (await get("/accounts")) as { id: string; key: string | null }[]) if (a.key) id[a.key] = a.id;
  const setup = await get("/inventory/setup");
  id.main = setup.warehouses[0].id;
  id.item = (await post("/items", { name: "Freeze cloth", hsn: "5208", gstRate: "5", uomId: setup.uoms.find((u: { code: string }) => u.code === "PCS").id, saleRate: "500", purchaseRate: "300" })).body.id;
});
afterAll(() => t.close());

describe("before the first close, the opening position can be set and every amount is on record", () => {
  it("accepts imports and an opening journal, and the audit entries carry the amounts", async () => {
    const parties = await studio("parties", [{ name: "Freeze Buyer", type: "customer", openingBalance: "2500" }]);
    expect(parties.status, JSON.stringify(parties.body)).toBe(201);
    batches.parties = parties.body.id;
    const balances = await studio("opening_balances", [{ name: "Freeze Customer", debit: "1800" }]);
    expect(balances.status, JSON.stringify(balances.body)).toBe(201);
    batches.balances = balances.body.id;
    const stock = await studio("opening_stock", [{ name: "Freeze cloth", qty: "20", rate: "300" }]);
    expect(stock.status, JSON.stringify(stock.body)).toBe(201);
    batches.stock = stock.body.id;
    openingJournal = (((await get("/stock-journals")) as { id: string; kind: string }[]).find((j) => j.kind === "opening")!).id;
    await patch(`/accounts/${id.owners_capital}`, { openingBalance: "-10300.00" });

    const imports = await audits("import");
    expect(imports.find((e) => e.after?.kind === "parties")?.after).toMatchObject({ openings: [{ name: "Freeze Buyer", opening: "2500.00" }] });
    expect(imports.find((e) => e.after?.kind === "opening_balances")?.after).toMatchObject({ lines: [{ name: "Freeze Customer", before: "1000.00", after: "1800.00" }] });
    expect(imports.find((e) => e.after?.kind === "opening_stock")?.after).toMatchObject({ openingStock: [expect.objectContaining({ qty: "20", rate: "300" })] });
    expect((await audits("account")).find((e) => e.after && e.after.name === "Freeze Customer")?.after).toMatchObject({ openingBalance: "1000.00" });
  });
});

describe("after a month is closed", () => {
  let before = "";
  it("closes the month", async () => {
    const r = await post("/close/month", { period: PERIOD });
    expect(r.status, JSON.stringify(r.body)).toBe(200);
    before = await tb();
  });

  it("refuses to change an opening balance by editing the account, and to create an account with one", async () => {
    const r = await patch(`/accounts/${id.customer}`, { openingBalance: "9999.00" });
    expect([r.status, r.body.error]).toEqual([409, "opening_frozen"]);
    expect((await patch(`/accounts/${id.customer}`, { openingBalance: "1800.00" })).status).toBe(200);         // saving the same figure is not a change
    expect((await patch(`/accounts/${id.customer}`, { phone: "9876543210" })).status).toBe(200);                 // other edits are untouched
    const created = await post("/accounts", { name: "Late Opening Account", groupId: id.debtors, openingBalance: "500" });
    expect([created.status, created.body.error]).toEqual([409, "opening_frozen"]);
    expect((await post("/accounts", { name: "Late Plain Account", groupId: id.debtors })).status).toBe(201);
  });

  it("refuses to move an account to a group that reads differently in earlier statements", async () => {
    const r = await patch(`/accounts/${id.freezeRent}`, { groupId: id.capitalGroup });
    expect([r.status, r.body.error]).toEqual([409, "account_group_frozen"]);
    expect((await patch(`/accounts/${id.freezeFreight}`, { groupId: id.purchaseGroup })).status).toBe(200);          // from one trading-account expense group to another: it reads the same in every statement
  });

  it("refuses imports and undo of imports that bring or take back opening figures", async () => {
    const balances = await studio("opening_balances", [{ name: "Freeze Customer", debit: "5" }]);
    expect([balances.status, balances.body.error]).toEqual([409, "opening_frozen"]);
    expect((await post("/import/studio/preview", { target: "opening_balances", rows: rows({ name: "Freeze Customer", debit: "5" }) })).body.error).toBe("opening_frozen");
    const stock = await studio("opening_stock", [{ name: "Freeze cloth", qty: "1", rate: "300" }]);
    expect([stock.status, stock.body.error]).toEqual([409, "opening_frozen"]);
    const party = await post("/import/studio/preview", { target: "parties", rows: rows({ name: "Late Buyer", type: "customer", openingBalance: "100" }, { name: "Late Plain Buyer", type: "customer" }) });
    expect(party.body.rows.map((x: { error: string | null; status: string }) => x.error ?? x.status)).toEqual(["opening_frozen", "create"]);
    for (const key of ["stock", "balances", "parties"]) {
      const undo = await post(`/import/studio/batches/${batches[key]}/undo`, { reason: "Trying to undo after the close" });
      expect([undo.status, undo.body.error]).toEqual([409, "opening_frozen"]);
    }
  });

  it("refuses to post or cancel an opening stock journal", async () => {
    const add = await post("/stock-journals", { kind: "opening", lines: [{ itemId: id.item, warehouseId: id.main, qty: "3", rate: "300" }] });
    expect([add.status, add.body.error]).toEqual([409, "opening_frozen"]);
    const cancel = await post(`/stock-journals/${openingJournal}/cancel`, { reason: "Trying to cancel after the close" });
    expect([cancel.status, cancel.body.error]).toEqual([409, "opening_frozen"]);
  });

  it("leaves every earlier figure as the close saw it", async () => {
    expect(await tb()).toBe(before);
  });

  it("allows a correction only through the audited reopening, and records what changed", async () => {
    expect((await post("/auth/step-up", { password: "correct horse battery" })).status).toBe(200);
    expect((await post("/close/reopen", { period: PERIOD, reason: "Opening balance found wrong" })).status).toBe(200);
    expect((await patch(`/accounts/${id.customer}`, { openingBalance: "1750.00" })).status).toBe(200);
    expect((await patch(`/accounts/${id.owners_capital}`, { openingBalance: "-10250.00" })).status).toBe(200);     // the capital moves with it, so the opening balances still balance
    expect((await audits("account")).find((e) => e.before?.openingBalance === "1800.00" && e.after?.openingBalance === "1750.00")).toBeTruthy();
    expect((await post("/close/month", { period: PERIOD })).status).toBe(200);
    expect(await tb()).not.toBe(before);                                                                          // the restated month is a new version, kept beside the first
    const snaps = (await get(`/close/snapshots?period=${PERIOD}`)).snapshots as { kind: string; version: number }[];
    expect(snaps.filter((s) => s.kind === "trial_balance").map((s) => s.version).sort()).toEqual([1, 2]);
  });
});
