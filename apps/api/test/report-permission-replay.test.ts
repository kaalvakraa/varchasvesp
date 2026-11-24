import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { businessDate } from "@varchasv/domain";
import { runDueReports } from "../src/services/reportbuilder.js";
import { testApp } from "./helpers.js";

// C01: a report run carrying an idempotency key must re-check dataset permission on replay, not serve cached data to a now-revoked user.
// C02: a due scheduled report must stop sending once the creator's export (or dataset) permission is revoked.
let t: Awaited<ReturnType<typeof testApp>>;
let owner: string;
let reporter: string;
let roleId: string;
const today = businessDate();
const post = (cookie: string, url: string, body: unknown) => t.call(cookie, "POST", url, body);
const get = (cookie: string, url: string) => t.call(cookie, "GET", url);
const config = { dataset: "sales", groupBy: ["customer"], measures: ["taxable", "total"], period: { preset: "custom", from: `${today.slice(0, 7)}-01`, to: today } };

const keyed = async (cookie: string, url: string, body: unknown, key: string) => {
  const res = await t.app.inject({ method: "POST", url, headers: { cookie, "idempotency-key": key }, payload: body } as Parameters<typeof t.app.inject>[0]);
  return { status: res.statusCode, body: res.body ? (res.headers["content-type"]?.toString().includes("json") ? res.json() : res.body) : undefined };
};
const setPerms = (permissions: string[]) => t.call(owner, "PATCH", `/roles/${roleId}`, { permissions });

beforeAll(async () => {
  t = await testApp();
  owner = (await t.signup("reportperm", { gstin: "27AAPFU0939F1ZV" })).cookie as string;
  const role = await post(owner, "/roles", { name: "Reporter", permissions: ["sales.view", "reports.view", "reports.export"] });
  roleId = role.body.id;
  const inv = await post(owner, "/invitations", { email: `reporter-${t.run}@test.varchasv.in`, roleId });
  reporter = (await post("", "/invitations/accept", { token: inv.body.inviteUrl.split("/invite/")[1], name: "Reporter", password: "ledger-balanced-1" })).cookie as string;
});
afterAll(() => t.close());
beforeEach(() => setPerms(["sales.view", "reports.view", "reports.export"])); // a mid-test throw must not leave the next test revoked

describe("report replay re-checks permission (C01)", () => {
  it("refuses the original key and a fresh key once the dataset permission is revoked, then allows again when restored", async () => {
    const first = await keyed(reporter, "/reports/builder/run", config, "report-key-c01-1");
    expect(first.status, JSON.stringify(first.body)).toBe(200);
    expect((await setPerms(["reports.view", "reports.export"])).status).toBe(200); // sales.view removed
    const replay = await keyed(reporter, "/reports/builder/run", config, "report-key-c01-1");
    expect([replay.status, replay.body.error]).toEqual([400, "missing_permission"]);
    const fresh = await keyed(reporter, "/reports/builder/run", config, "report-key-c01-2");
    expect([fresh.status, fresh.body.error]).toEqual([400, "missing_permission"]);
    expect((await setPerms(["sales.view", "reports.view", "reports.export"])).status).toBe(200);
    expect((await keyed(reporter, "/reports/builder/run", config, "report-key-c01-3")).status).toBe(200);
  });

  it("applies the same to the CSV route", async () => {
    const first = await keyed(reporter, "/reports/builder/csv", { ...config, name: "sales" }, "report-csv-c01-1");
    expect(first.status).toBe(200);
    await setPerms(["reports.view", "reports.export"]);
    const replay = await keyed(reporter, "/reports/builder/csv", { ...config, name: "sales" }, "report-csv-c01-1");
    expect(replay.status).toBe(400);
    await setPerms(["sales.view", "reports.view", "reports.export"]);
  });

  it("an authorized member keeps replaying the same key", async () => {
    const a = await keyed(reporter, "/reports/builder/run", config, "report-key-c01-keep");
    const b = await keyed(reporter, "/reports/builder/run", config, "report-key-c01-keep");
    expect([a.status, b.status]).toEqual([200, 200]);
  });
});

describe("scheduled report stops after permission revoked (C02)", () => {
  async function dueReport() {
    const saved = await post(reporter, "/reports/saved", { name: `Sched ${Math.random().toString(36).slice(2, 7)}`, config, schedule: { frequency: "daily", hour: 6, recipients: [`sched-${t.run}@test.varchasv.in`] } });
    expect(saved.status, JSON.stringify(saved.body)).toBe(201);
    return new Date(Date.parse(`${saved.body.nextRunAt}`) + 60_000); // just after it is due
  }
  const tenantId = () => (t.app as unknown as { tenantId?: string });

  it("sends while permitted, and nothing once reports.export is revoked", async () => {
    await setPerms(["sales.view", "reports.view", "reports.export"]);
    const when = await dueReport();
    const tid = (await get(owner, "/companies")).body[0] ? undefined : undefined; void tid; void tenantId;
    const before = t.mailer.sent.length;
    const sent1 = await runDueReports(t.appDb.db, t.mailer, when);
    expect(sent1).toBeGreaterThanOrEqual(1);
    expect(t.mailer.sent.length).toBeGreaterThan(before);

    const when2 = await dueReport();
    await setPerms(["sales.view", "reports.view"]); // export right removed, dataset kept
    const before2 = t.mailer.sent.length;
    await runDueReports(t.appDb.db, t.mailer, when2);
    expect(t.mailer.sent.length, "no email after export revoked").toBe(before2);
  });

  it("sends nothing when the dataset permission is revoked", async () => {
    await setPerms(["sales.view", "reports.view", "reports.export"]);
    const when = await dueReport();
    await setPerms(["reports.view", "reports.export"]); // dataset removed
    const before = t.mailer.sent.length;
    await runDueReports(t.appDb.db, t.mailer, when);
    expect(t.mailer.sent.length).toBe(before);
    await setPerms(["sales.view", "reports.view", "reports.export"]);
  });
});
