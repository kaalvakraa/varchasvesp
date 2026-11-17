import postgres from "postgres";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { businessDate } from "@varchasv/domain";
import { ALL_CHECKS } from "../src/services/checks.js";
import { ANOMALY_CHECKS } from "../src/services/anomalychecks.js";
import { OWNER_URL, testApp } from "./helpers.js";

let t: Awaited<ReturnType<typeof testApp>>;
let sql: ReturnType<typeof postgres>;
let owner: string;
let other: string;
const id: Record<string, string> = {};
const today = businessDate();
const shift = (d: string, n: number) => new Date(Date.parse(`${d}T00:00:00Z`) + n * 86_400_000).toISOString().slice(0, 10);

const get = async (cookie: string, url: string) => (await t.call(cookie, "GET", url)).body;
const post = (cookie: string, url: string, body: unknown) => t.call(cookie, "POST", url, body);
const voucher = (type: string, date: string, lines: { accountId: string; debit?: string; credit?: string }[]) => post(owner, "/vouchers", { type, date, lines });
interface R { key: string; severity: string; ok: boolean; count: number; items: { ref: string; detail: string; amount?: string }[] }
const one = async (cookie: string, key: string) => ((await get(cookie, "/reports/checks")).checks as R[]).find((x) => x.key === key)!;

beforeAll(async () => {
  t = await testApp();
  sql = postgres(OWNER_URL, { max: 1 });
  owner = (await t.signup("anom")).cookie;
  other = (await t.signup("anomother")).cookie;
  const groups: { id: string; key: string }[] = await get(owner, "/accounts/groups");
  const group = (k: string) => groups.find((g) => g.key === k)!.id;
  id.supplier = (await post(owner, "/accounts", { name: "Anand Dairy", groupId: group("sundry_creditors"), stateCode: "27" })).body.id;
  id.other = (await post(owner, "/accounts", { name: "Other Supplier", groupId: group("sundry_creditors"), stateCode: "27" })).body.id;
  id.office = (await post(owner, "/accounts", { name: "Office Expense", groupId: group("indirect_expenses") })).body.id;
  id.bank = (await post(owner, "/accounts", { name: "Anomaly Bank", groupId: group("bank_accounts"), openingBalance: "1000000" })).body.id;
  id.cash = ((await get(owner, "/accounts")) as { id: string; key: string | null }[]).find((a) => a.key === "cash")!.id;
});
afterAll(async () => { await sql.end(); await t.close(); });

describe("anomaly checks in the registry", () => {
  it("sits in the shared registry with unique keys, all as warnings", () => {
    const keys = ANOMALY_CHECKS.map((c) => c.key);
    expect(keys).toEqual(["duplicatePayments", "backdatedEntries", "numberGaps", "amountOutliers", "negativeCash"]);
    for (const k of keys) expect(ALL_CHECKS.filter((c) => c.key === k)).toHaveLength(1);
    expect(ANOMALY_CHECKS.every((c) => c.severity === "warn")).toBe(true);
  });

  it("finds nothing on a business with nothing unusual", async () => {
    for (const c of ANOMALY_CHECKS) expect((await one(owner, c.key)).count, c.key).toBe(0);
  });
});

describe("duplicate payments", () => {
  it("flags the same amount to the same party within three days, and not a different amount or party", async () => {
    await voucher("payment", shift(today, -10), [{ accountId: id.supplier!, debit: "5000" }, { accountId: id.bank!, credit: "5000" }]);
    await voucher("payment", shift(today, -9), [{ accountId: id.supplier!, debit: "5000" }, { accountId: id.bank!, credit: "5000" }]);
    await voucher("payment", shift(today, -9), [{ accountId: id.supplier!, debit: "5100" }, { accountId: id.bank!, credit: "5100" }]);
    await voucher("payment", shift(today, -9), [{ accountId: id.other!, debit: "5000" }, { accountId: id.bank!, credit: "5000" }]);
    const r = await one(owner, "duplicatePayments");
    expect(r.count).toBe(1);
    expect(r.items[0]).toMatchObject({ amount: "5000.00" });
    expect(r.items[0]!.detail).toContain("Anand Dairy");
  });
});

describe("backdated entries", () => {
  it("flags an entry dated more than 30 days before it was made, not a recent one", async () => {
    await voucher("journal", shift(today, -45), [{ accountId: id.office!, debit: "300" }, { accountId: id.other!, credit: "300" }]);
    await voucher("journal", shift(today, -5), [{ accountId: id.office!, debit: "310" }, { accountId: id.other!, credit: "310" }]);
    const r = await one(owner, "backdatedEntries");
    expect(r.count).toBe(1);
    expect(r.items[0]!.detail).toContain("45 days later");
  });
});

describe("number gaps", () => {
  it("lists a number skipped in a series", async () => {
    const made = [];
    for (let i = 0; i < 3; i++) made.push((await voucher("receipt", today, [{ accountId: id.bank!, debit: `${100 + i}` }, { accountId: id.other!, credit: `${100 + i}` }])).body);
    const last = made[2]!;
    const tail = Number(String(last.number).match(/(\d+)$/)![1]);
    const renumbered = String(last.number).replace(/\d+$/, String(tail + 3).padStart(String(last.number).match(/(\d+)$/)![1]!.length, "0"));
    await sql`update vouchers set number = ${renumbered} where id = ${last.id}`;
    const r = await one(owner, "numberGaps");
    expect(r.count).toBeGreaterThan(0);
    expect(r.items.some((i) => i.ref === "receipt" && /missing/.test(i.detail))).toBe(true);
  });
});

describe("expenses far above the usual", () => {
  it("flags a large debit against a ledger with a steady history, and nothing without history", async () => {
    expect((await one(owner, "amountOutliers")).count).toBe(0);
    const base = shift(today, -150);
    const amounts = [1000, 1100, 900, 1050, 950, 1000, 1020, 980, 1010];
    for (const [i, amount] of amounts.entries()) {
      await voucher("journal", shift(base, i * 5), [{ accountId: id.office!, debit: `${amount}` }, { accountId: id.other!, credit: `${amount}` }]);
    }
    expect((await one(owner, "amountOutliers")).count).toBe(0);
    await voucher("journal", shift(today, -2), [{ accountId: id.office!, debit: "50000" }, { accountId: id.other!, credit: "50000" }]);
    const r = await one(owner, "amountOutliers");
    expect(r.count).toBe(1);
    expect(r.items[0]).toMatchObject({ amount: "50000.00" });
    expect(r.items[0]!.detail).toContain("Office Expense");
  });
});

describe("cash below zero", () => {
  it("flags a cash ledger that went negative", async () => {
    expect((await one(owner, "negativeCash")).count).toBe(0);
    await voucher("payment", shift(today, -3), [{ accountId: id.other!, debit: "700" }, { accountId: id.cash!, credit: "700" }]);
    const r = await one(owner, "negativeCash");
    expect(r.count).toBe(1);
    expect(r.items[0]!.amount).toBe("-700.00");
  });
});

describe("another business", () => {
  it("sees none of it", async () => {
    for (const c of ANOMALY_CHECKS) expect((await one(other, c.key)).count, c.key).toBe(0);
  });
});
