import { afterAll, beforeAll, expect, it } from "vitest";
import { testApp } from "./helpers.js";

// UX-7 (CS-011): the dashboard's cash and bank figure comes from the analytics service in exact decimals; the page adds nothing up itself.
let t: Awaited<ReturnType<typeof testApp>>;
beforeAll(async () => { t = await testApp(); });
afterAll(async () => { await t?.close(); });

it("gives the cash and bank total, overdraft included, worked out on the server", async () => {
  const s = await t.signup("ux7-" + Math.random().toString(36).slice(2, 8));
  const c = s.cookie;
  const groups: { id: string; key: string }[] = (await t.call(c, "GET", "/accounts/groups")).body;
  const group = (k: string) => groups.find((g) => g.key === k)!.id;
  for (const [name, key, opening] of [["Bank one", "bank_accounts", "1234567.10"], ["Bank two", "bank_accounts", "0.20"], ["Overdraft", "bank_od", "-50000.05"]] as const) {
    expect((await t.call(c, "POST", "/accounts", { name, groupId: group(key), openingBalance: opening })).status).toBe(201);
  }
  const d = await t.call(c, "GET", "/analytics/dashboard?date=2026-12-13");
  expect(d.status).toBe(200);
  const rows = d.body.money.cashBank as { balance: string }[];
  const paise = rows.reduce((sum, r) => sum + BigInt(r.balance.replace(".", "")), 0n);
  expect(d.body.money.cashBankTotal).toBe(`${paise / 100n}.${String(paise % 100n).padStart(2, "0")}`);
  expect(d.body.money.cashBankTotal).toBe("1184567.25");
});
