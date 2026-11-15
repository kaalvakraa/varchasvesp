import { afterAll, beforeAll, expect, test } from "vitest";
import { testApp } from "./helpers.js";
let t: Awaited<ReturnType<typeof testApp>>;
let cookie: string, partyId: string;
beforeAll(async () => {
  t = await testApp(); cookie = (await t.signup("ledger-export")).cookie;
  const get = async (url: string) => (await t.call(cookie, "GET", url)).body;
  const groups = await get("/accounts/groups");
  const party = await t.call(cookie, "POST", "/accounts", { name: "=SUM(1,2)", groupId: groups.find((g: { key: string }) => g.key === "sundry_debtors").id, openingBalance: "100", stateCode: "27" });
  expect(party.status).toBe(201); partyId = party.body.id;
  const accounts = await get("/accounts");
  const cash = accounts.find((a: { key: string }) => a.key === "cash");
  const capital = accounts.find((a: { key: string }) => a.key === "owners_capital");
  for (const [amount, narration] of [["0.10", "Goods"], ["0.20", "Freight"]]) {
    expect((await t.call(cookie, "POST", "/vouchers", { type: "journal", date: "2026-10-01", narration, lines: [{ accountId: partyId, debit: amount }, { accountId: capital.id, credit: amount }] })).status).toBe(201);
  }
  expect((await t.call(cookie, "POST", "/vouchers", { type: "receipt", date: "2026-11-01", narration: "Payment", lines: [{ accountId: cash.id, debit: "20" }, { accountId: partyId, credit: "20" }] })).status).toBe(201);
});
afterAll(async () => { await t.close(); });
const url = () => `/reports/ledger/${partyId}?from=2026-10-01&to=2026-11-30`;

test("exports the requested entry view with exact period totals and original book balances", async () => {
  const json = await t.call(cookie, "GET", url());
  expect(json.body).toMatchObject({ opening: "100.00", closing: "80.30" });
  const res = await t.app.inject({ method: "GET", url: `${url()}&format=csv&q=Freight&side=debit`, headers: { cookie } });
  expect(res.statusCode).toBe(200);
  expect(res.headers["content-type"]).toContain("text/csv");
  expect(res.headers["content-disposition"]).toContain("attachment");
  expect(res.body).toContain("Closing balance (full period),80.30");
  expect(res.body).toContain("Filtered debit,0.20");
  expect(res.body).toContain("100.30,Dr");
  expect(res.body).toContain("'=SUM");
  expect(res.body).not.toContain(",Payment,");
});
test("refuses invalid periods and export filters", async () => {
  expect((await t.call(cookie, "GET", `/reports/ledger/${partyId}?from=2026-11-30&to=2026-10-01&format=csv`)).status).toBe(400);
  expect((await t.call(cookie, "GET", `/reports/ledger/${partyId}?from=2026-02-31&to=2026-11-30&format=csv`)).status).toBe(400);
  expect((await t.call(cookie, "GET", `${url()}&format=csv&side=bad`)).status).toBe(400);
});
test("CSV keeps the same authentication and tenant boundary as the ledger", async () => {
  expect((await t.call("", "GET", `${url()}&format=csv`)).status).toBe(401);
  const other = (await t.signup("ledger-export-other")).cookie;
  expect((await t.call(other, "GET", `${url()}&format=csv`)).status).toBe(404);
});
