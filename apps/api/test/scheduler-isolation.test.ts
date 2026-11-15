import { afterAll, beforeAll, expect, test } from "vitest";
import { runDueScheduledChanges } from "../src/services/scheduledchanges.js";
import { runDueReports } from "../src/services/reportbuilder.js";
import { testApp } from "./helpers.js";
let t: Awaited<ReturnType<typeof testApp>>;
beforeAll(async () => { t = await testApp(); });
afterAll(async () => { await t.close(); });

test("a scoped scheduler leaves another business's changes and report delivery untouched", async () => {
  const businesses = [];
  const effectiveFrom = new Date(Date.now() + 5 * 86_400_000).toISOString().slice(0, 10);
  for (const tag of ["scheduler-scope-a", "scheduler-scope-b"]) {
    const signup = await t.signup(tag);
    expect(signup.status).toBe(201);
    const cookie = signup.cookie;
    const me = (await t.call(cookie, "GET", "/auth/me")).body;
    const accounts = (await t.call(cookie, "GET", "/accounts")).body;
    const cash = accounts.find((a: { key: string }) => a.key === "cash");
    const change = await t.call(cookie, "POST", "/config/changes", { entity: "account", entityId: cash.id, field: "creditDays", value: "10", effectiveFrom });
    expect(change.status).toBe(201);
    const report = await t.call(cookie, "POST", "/reports/saved", {
      name: `${tag}-${t.run}`, config: { dataset: "sales", groupBy: ["customer"], measures: ["total"], period: { preset: "custom", from: "2026-10-01", to: "2026-10-31" } },
      schedule: { frequency: "daily", hour: 9, recipients: ["scheduler@example.test"] },
    });
    expect(report.status).toBe(201);
    businesses.push({ cookie, tenantId: me.tenantId, reportId: report.body.id, changeId: change.body.id });
  }
  const first = businesses[0]!, second = businesses[1]!, future = new Date(Date.now() + 7 * 86_400_000);
  expect(await runDueScheduledChanges(t.appDb.db, future, first.tenantId)).toBe(1);
  expect(await runDueReports(t.appDb.db, t.mailer, future, first.tenantId)).toBe(1);
  const changes = (await t.call(second.cookie, "GET", "/config/changes")).body;
  expect(changes.find((r: { id: string }) => r.id === second.changeId).status).toBe("pending");
  const reports = (await t.call(second.cookie, "GET", "/reports/saved")).body;
  expect(reports.find((r: { id: string }) => r.id === second.reportId).lastRunAt).toBeNull();
  expect(await runDueScheduledChanges(t.appDb.db, future, second.tenantId)).toBe(1);
  expect(await runDueReports(t.appDb.db, t.mailer, future, second.tenantId)).toBe(1);
});
