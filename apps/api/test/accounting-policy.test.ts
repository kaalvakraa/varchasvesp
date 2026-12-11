import {afterAll, beforeAll, expect, it} from "vitest";
import {testApp} from "./helpers.js";
import {withTenant} from "@varchasv/db";
import {ensureTemplateAccounts} from "../src/services/accounting.js";

let t: Awaited<ReturnType<typeof testApp>>, cookie: string;
const ids: Record<string, string> = {};
const get = async (url: string) => (await t.call(cookie, "GET", url)).body;
const post = (url: string, body: unknown) => t.call(cookie, "POST", url, body);
beforeAll(async () => {
  t = await testApp();
  cookie = (await t.signup("accounting-policy")).cookie;
  const groups = await get("/accounts/groups");
  ids.stock = (await post("/accounts", {name: "Legacy stock", groupId: groups.find((g: {key: string}) => g.key === "stock_in_hand").id, openingBalance: "100"})).body.id;
  for (const a of await get("/accounts")) if (a.key) ids[a.key] = a.id;
  await t.call(cookie, "PATCH", `/accounts/${ids.owners_capital}`, {openingBalance: "-100"});
  const setup = await get("/inventory/setup");
  ids.wh = setup.warehouses[0].id;
  ids.item = (await post("/items", {name: "Adopted stock", uomId: setup.uoms[0].id, gstRate: "5"})).body.id;
});
afterAll(async () => {if (t) await t.close();});

it("keeps ledger stock and flags adoption when the first register movement has no opening bridge", async () => {
  const old = await get("/reports/balance-sheet?asOf=2026-09-30");
  expect(old).toMatchObject({totalAssets: "100.00", totalLiabilities: "100.00", difference: "0.00"});
  expect((await post("/stock-journals", {kind: "adjustment", date: "2026-10-01", lines: [{itemId: ids.item, warehouseId: ids.wh, qty: "1", rate: "10", direction: "in"}]})).status).toBe(201);
  const after = await get("/reports/balance-sheet?asOf=2026-10-01");
  expect(after).toMatchObject({totalAssets: "100.00", totalLiabilities: "100.00", difference: "0.00", stockPolicy: {basis: "ledger", reviewRequired: true}});
  expect((await get("/reports/balance-sheet?asOf=2026-09-30"))).toMatchObject({totalAssets: old.totalAssets, totalLiabilities: old.totalLiabilities, profitAndLoss: old.profitAndLoss});
});

it("requires an evidenced equal bridge before approving a dated register transition", async () => {
  const body = {effectiveFrom: "2026-10-02", reason: "Reviewed opening register and stock ledger bridge"};
  expect((await post("/accounts/stock-reporting-policy", body)).body.error).toBe("accounting_policy_bridge_required");
  // Staging a complete register opening equal to the existing stock ledger is
  // an operational correction; the reporting basis still needs explicit approval.
  expect((await post("/stock-journals", {kind: "adjustment", date: "2026-10-01", lines: [{itemId: ids.item, warehouseId: ids.wh, qty: "9", rate: "10", direction: "in"}]})).status).toBe(201);
  const approved = await post("/accounts/stock-reporting-policy", body);
  expect(approved.status, JSON.stringify(approved.body)).toBe(201);
  expect(approved.body).toMatchObject({basis: "register", effectiveFrom: "2026-10-02", ledgerOpening: "100.00", registerOpening: "100.00"});
  expect((await get("/reports/balance-sheet?asOf=2026-10-02"))).toMatchObject({closingStock: "100.00", totalAssets: "100.00", totalLiabilities: "100.00", difference: "0.00"});
  expect((await get("/reports/trial-balance?asOf=2026-10-02"))).toMatchObject({totalDebit: "100.00", totalCredit: "100.00", openingStock: "0.00"});
  expect((await get("/reports/balance-sheet?asOf=2026-09-30"))).toMatchObject({totalAssets: "100.00", totalLiabilities: "100.00", difference: "0.00"});
});

it("carries the reconciled opening bridge through a report spanning both bases", async () => {
  expect((await post("/stock-journals", {kind: "issue", date: "2026-10-03", lines: [{itemId: ids.item, warehouseId: ids.wh, qty: "1"}]})).status).toBe(201);
  expect((await get("/reports/profit-loss?from=2026-04-01&to=2026-10-03"))).toMatchObject({openingStock: "100.00", closingStock: "90.00", netProfit: "-10.00"});
  expect((await get("/reports/balance-sheet?asOf=2026-10-03"))).toMatchObject({totalAssets: "90.00", totalLiabilities: "90.00", difference: "0.00"});
});

// QA-C-003. The review used to spread `bridge()` into its answer under the names `ledgerOpening` and
// `registerOpening` whatever date was asked about, and `bridge()` measures both sides at the end of the day
// *before* that date. Ask about today and you were told today's two figures were an "opening" - which is how
// a live gap of Rs 12,93,571.95 on the review database read as an approved opening bridge, next to
// `reviewRequired: false`. The figures now say which date they are measured at and name the gap. The
// `reviewRequired` flag is left alone on purpose: it means "the adoption bridge is not approved", it is
// shown on every statement, and a register-basis business differs from its stock ledger by design until a
// closing-stock journal is posted (QA-C-002, which is an owner decision).
it("says which date the two stock figures are measured at, and names the gap between them", async () => {
  const review = await get("/accounts/stock-reporting-policy?effectiveFrom=2026-10-04");
  expect(review).toMatchObject({
    basis: "register", effectiveFrom: "2026-10-02", reviewDate: "2026-10-04", comparedOn: "2026-10-03",
    ledgerValue: "100.00", registerValue: "90.00", difference: "10.00", differs: true,
    // Unapproved adoption is a different question from a live difference, and it is not one.
    reviewRequired: false, bridgeChanged: false,
  });
  // The misleading names are gone rather than kept alongside the honest ones.
  expect(review).not.toHaveProperty("ledgerOpening");
  expect(review).not.toHaveProperty("registerOpening");
  // At the adoption date itself the two agree, which is what approval checked.
  const atAdoption = await get("/accounts/stock-reporting-policy?effectiveFrom=2026-10-02");
  expect(atAdoption).toMatchObject({comparedOn: "2026-10-01", ledgerValue: "100.00", registerValue: "100.00", difference: "0.00", differs: false});
});

it("keeps ledger-only stock-change income before the first zero-bridge adoption", async () => {
  const original = cookie;
  try {
    cookie = (await t.signup("policy-stock-change")).cookie;
    const groups = await get("/accounts/groups");
    const stock = (await post("/accounts", {name: "Prior stock", groupId: groups.find((g: {key: string}) => g.key === "stock_in_hand").id, openingBalance: "100"})).body;
    const capital = (await get("/accounts")).find((a: {key: string}) => a.key === "owners_capital");
    await t.call(cookie, "PATCH", `/accounts/${capital.id}`, {openingBalance: "-100"});
    const identity = await get("/auth/me");
    const company = (await get("/companies"))[0];
    await withTenant(t.appDb.db, identity.tenantId, tx => ensureTemplateAccounts(tx, identity.tenantId, company.id, ["stock_change"]));
    const change = (await get("/accounts")).find((a: {key: string}) => a.key === "stock_change");
    expect((await post("/vouchers", {type: "journal", date: "2026-09-30", narration: "Reviewed disposal of prior ledger-only stock", lines: [{accountId: stock.id, credit: "100"}, {accountId: change.id, debit: "100"}]})).status).toBe(201);
    const setup = await get("/inventory/setup");
    const item = (await post("/items", {name: "New register stock", uomId: setup.uoms[0].id, gstRate: "5"})).body;
    expect((await post("/stock-journals", {kind: "adjustment", date: "2026-10-01", lines: [{itemId: item.id, warehouseId: setup.warehouses[0].id, qty: "1", rate: "10", direction: "in"}]})).status).toBe(201);
    expect(await get("/reports/profit-loss?from=2026-04-01&to=2026-10-01")).toMatchObject({netProfit: "-90.00"});
    expect(await get("/reports/balance-sheet?asOf=2026-10-01")).toMatchObject({totalAssets: "10.00", totalLiabilities: "10.00", difference: "0.00"});
  } finally {cookie = original;}
});

it("invalidates manual bridge evidence if an earlier stock value changes", async () => {
  expect((await post("/stock-journals", {kind: "adjustment", date: "2026-10-01", lines: [{itemId: ids.item, warehouseId: ids.wh, qty: "1", rate: "10", direction: "in"}]})).status).toBe(201);
  expect((await t.call(cookie, "GET", "/reports/balance-sheet?asOf=2026-10-03")).body.error).toBe("accounting_policy_bridge_changed");
});
