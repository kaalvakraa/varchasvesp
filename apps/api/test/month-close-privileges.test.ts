import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { sql } from "drizzle-orm";
import { withTenant } from "@varchasv/db";
import { testApp } from "./helpers.js";

// `month_closes` is the row the period lock reads: while it holds an unreopened close for a month, the
// posting trigger refuses entries dated in that month. The application database role held
// SELECT, INSERT, UPDATE and DELETE on it, so anyone reaching the database as that role — a SQL console,
// an injection, a stray script — could unlock a closed month by deleting the row or stamping
// `reopened_at`, leaving no reason and no audit row behind. The routes ask for a reason and write an audit
// row (services/close.ts reopenMonth); the database now holds those same conditions, so raw SQL cannot do
// what the route will not.

let t: Awaited<ReturnType<typeof testApp>>;
let tenantId = "";
let companyId = "";

const asApp = <T>(fn: (tx: Parameters<Parameters<typeof withTenant>[2]>[0]) => Promise<T>) => withTenant(t.appDb.db, tenantId, fn) as Promise<T>;

beforeAll(async () => {
  t = await testApp();
  const signup = await t.signup("monthclosepriv");
  tenantId = signup.body.tenantId;
  companyId = await asApp(async (tx) => (await tx.execute<{ id: string }>(sql`select id from companies limit 1`))[0]!.id);
  await asApp((tx) => tx.execute(sql`insert into month_closes (tenant_id, company_id, period) values (${tenantId}::uuid, ${companyId}::uuid, '2026-11')`));
});
afterAll(() => t?.close());

describe("the application role cannot quietly unlock a closed month", () => {
  it("refuses to delete a close row", async () => {
    await expect(asApp((tx) => tx.execute(sql`delete from month_closes where company_id = ${companyId}::uuid`)))
      .rejects.toMatchObject({ cause: expect.objectContaining({ code: "42501" }) });
    const [left] = await asApp((tx) => tx.execute<{ n: string }>(sql`select count(*)::text as n from month_closes where company_id = ${companyId}::uuid`));
    expect(left!.n).toBe("1");
  });

  it("refuses to reopen a month without a reason", async () => {
    await expect(asApp((tx) => tx.execute(sql`update month_closes set reopened_at = now() where company_id = ${companyId}::uuid`)))
      .rejects.toMatchObject({ cause: expect.objectContaining({ message: "month_close_reopen_reason_required" }) });
    await expect(asApp((tx) => tx.execute(sql`update month_closes set reopened_at = now(), reopen_reason = '   ' where company_id = ${companyId}::uuid`)))
      .rejects.toMatchObject({ cause: expect.objectContaining({ message: "month_close_reopen_reason_required" }) });
  });

  it("refuses to move a close row to another company or month", async () => {
    await expect(asApp((tx) => tx.execute(sql`update month_closes set period = '2026-10' where company_id = ${companyId}::uuid`)))
      .rejects.toMatchObject({ cause: expect.objectContaining({ message: "month_close_identity_immutable" }) });
  });

  it("still allows a reopen that carries a reason, which is what the route does", async () => {
    await asApp((tx) => tx.execute(sql`update month_closes set reopened_at = now(), reopen_reason = 'Audit adjustment' where company_id = ${companyId}::uuid`));
    const [row] = await asApp((tx) => tx.execute<{ reopen_reason: string }>(sql`select reopen_reason from month_closes where company_id = ${companyId}::uuid`));
    expect(row!.reopen_reason).toBe("Audit adjustment");
  });

  it("still allows closing the month again, which clears the reopening", async () => {
    await asApp((tx) => tx.execute(sql`update month_closes set closed_at = now(), reopened_at = null, reopen_reason = null where company_id = ${companyId}::uuid`));
    const [row] = await asApp((tx) => tx.execute<{ reopened_at: string | null }>(sql`select reopened_at from month_closes where company_id = ${companyId}::uuid`));
    expect(row!.reopened_at).toBeNull();
  });
});
