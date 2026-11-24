import {it, expect} from "vitest";
import {sql} from "drizzle-orm";
import {testApp} from "./helpers.js";

it("does not cancel an untaxed instalment underlying a later annual catch-up", async () => {
  const t = await testApp();
  try {
    const cookie = (await t.signup("annual-tds-dependency")).cookie;
    const post = (url: string, body: unknown) => t.call(cookie, "POST", url, body);
    const groups = (await t.call(cookie, "GET", "/accounts/groups")).body;
    const payee = (await post("/accounts", {name: "Annual contractor", pan: "ABCPK1234F", groupId: groups.find((g: {key: string}) => g.key === "sundry_creditors").id})).body;
    const deductions = [];
    for (let i=0;i<5;i++) {
      const result = await post("/tds/deductions", {deducteeId: payee.id, section: "194C", date: "2026-09-10", base: "25000"});
      expect(result.status).toBe(201);
      deductions.push(result.body);
    }
    expect(deductions[4].taxableBase).toBe("125000.00");
    const refused = await post(`/tds/deductions/${deductions[0].id}/cancel`, {reason: "Earlier payment correction"});
    expect(refused.status).toBe(409);
    expect(refused.body.error).toBe("tax_basis_dependency");
    expect((await post(`/tds/deductions/${deductions[4].id}/cancel`, {reason: "Latest payment correction"})).status).toBe(200);
  } finally {await t.close();}
});

it("blocks an inconsistent annual taxed basis instead of producing negative tax", async () => {
  const t = await testApp();
  try {
    const cookie = (await t.signup("annual-tds-damaged-basis")).cookie;
    const groups = (await t.call(cookie, "GET", "/accounts/groups")).body;
    const payee = (await t.call(cookie, "POST", "/accounts", {name: "Damaged contractor", pan: "ABCPK1234F", groupId: groups.find((g: {key: string}) => g.key === "sundry_creditors").id})).body;
    const first = await t.call(cookie, "POST", "/tds/deductions", {deducteeId: payee.id, section: "194C", date: "2026-09-10", base: "110000"});
    expect(first.status).toBe(201);
    await t.ownerDb.db.execute(sql`update tds_deductions set taxable_base=200000 where id=${first.body.id}`);
    const next = await t.call(cookie, "POST", "/tds/deductions", {deducteeId: payee.id, section: "194C", date: "2026-09-11", base: "1000"});
    expect(next.status).toBe(409);
    expect(next.body.error).toBe("tax_basis_review_required");
  } finally {await t.close();}
});
