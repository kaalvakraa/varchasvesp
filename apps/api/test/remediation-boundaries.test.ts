import { afterAll, beforeAll, expect, it } from "vitest";
import { tables, withTenant } from "@varchasv/db";
import { testApp } from "./helpers.js";
import { importTally } from "../src/services/importer.js";

let t: Awaited<ReturnType<typeof testApp>>;
let cookie: string, tenantId: string, userId: string, companyId: string, deviceId: string;
const ids: Record<string, string> = {};
const call = (method: string, url: string, payload?: unknown) => t.call(cookie, method, url, payload);
const push = async (kind: string, payload: unknown) => (await call("POST", "/sync/push", {deviceId, ops: [{opId: crypto.randomUUID(), kind, payload}]})).body.results[0];
beforeAll(async () => {
  t = await testApp();
  const s = await t.signup("remediation-boundaries");
  expect(s.status).toBe(201);
  cookie = s.cookie; tenantId = s.body.tenantId;
  userId = (await call("GET", "/auth/me")).body.user.id;
  const snapshot = (await call("GET", "/accounts")).body;
  for (const a of snapshot) { companyId = a.companyId; if (a.key) ids[a.key] = a.id; }
  ids.stock = (await call("GET", "/accounts/groups")).body.find((g: {key: string}) => g.key === "stock_in_hand").id;
  deviceId = (await call("POST", "/devices", {name: "Boundary device", platform: "windows"})).body.id;
});
afterAll(async () => { if (t) await t.close(); });

it("rejects an offline number inconsistent with the registered device series", async () => {
  const r = await push("voucher.create", {id: crypto.randomUUID(), companyId, type: "journal", date: "2026-09-10", number: "JZ9/26-27/00999", seq: 1,
    lines: [{accountId: ids.cash, debit: "10"}, {accountId: ids.owners_capital, credit: "10"}]});
  expect(r).toMatchObject({ok: false, error: "device_number_mismatch"});
});

it("reports a compound cash-credit voucher using only its actual cash movement", async () => {
  const groups = (await call("GET", "/accounts/groups")).body;
  const customer = (await call("POST", "/accounts", {name: "Compound customer", groupId: groups.find((g: {key: string}) => g.key === "sundry_debtors").id})).body.id;
  expect((await call("POST", "/vouchers", {type: "journal", date: "2026-09-11", lines: [
    {accountId: ids.cash, debit: "100"}, {accountId: customer, debit: "50"}, {accountId: ids.sales, credit: "150"}]})).status).toBe(201);
  const r = (await call("GET", "/reports/cash-flow?from=2026-09-11&to=2026-09-11")).body;
  expect([r.moneyIn, r.moneyOut, r.net]).toEqual(["100.00", "0.00", "100.00"]);
});

it("keeps ledger-only stock in trial balance totals", async () => {
  const stock = (await call("POST", "/accounts", {name: "Ledger-only opening stock", groupId: ids.stock, openingBalance: "100"})).body;
  const tb = (await call("GET", "/reports/trial-balance?asOf=2026-09-30")).body;
  expect(tb.rows.some((r: {accountId: string}) => r.accountId === stock.id)).toBe(true);
  const rowDr = tb.rows.reduce((n: number, r: {dr: string}) => n + Number(r.dr), 0);
  expect(Number(tb.totalDebit)).toBe(rowDr + Number(tb.openingStock));
  expect(tb.openingStock).toBe("0.00");
});

it("refuses offline opening changes after a month close", async () => {
  await withTenant(t.appDb.db, tenantId, async tx => {
    await tx.insert(tables.monthCloses).values({tenantId, companyId, period: "2026-08", closedBy: userId});
  });
  const accounts = (await call("GET", "/accounts")).body;
  const cash = accounts.find((a: {id: string}) => a.id === ids.cash);
  const r = await push("account.upsert", {id: cash.id, companyId, groupId: cash.groupId, name: cash.name, openingBalance: "999"});
  expect(r).toMatchObject({ok: false, error: "opening_frozen"});
  expect((await call("GET", "/accounts")).body.find((a: {id: string}) => a.id === cash.id).openingBalance).toBe(cash.openingBalance);
});

it("refuses Tally opening changes after close without partial imports", async () => {
  const xml = '<ENVELOPE><BODY><DATA><TALLYMESSAGE><LEDGER NAME="Cash"><PARENT>Cash-in-Hand</PARENT><OPENINGBALANCE>-2222</OPENINGBALANCE></LEDGER></TALLYMESSAGE></DATA></BODY></ENVELOPE>';
  await expect(withTenant(t.appDb.db, tenantId, tx => importTally(tx, {tenantId, userId}, xml, false, companyId))).rejects.toMatchObject({code: "opening_frozen"});
});
