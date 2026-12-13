import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { testApp } from "./helpers.js";

// CS-011, owner decision of 8 Dec 2026: statutory deadline reminders, with the due dates as configurable data (statutory_due_rules,
// migration 0230), surfaced through the dashboard alerts. The date arithmetic itself is tested in packages/domain/test/duedates.test.ts.
let t: Awaited<ReturnType<typeof testApp>>;
let c: string;
const id: Record<string, string> = {};
type Alert = { key: string; level: string; params: Record<string, string | number>; href: string };

const get = async (url: string) => (await t.call(c, "GET", url)).body;
const post = (url: string, body: unknown) => t.call(c, "POST", url, body);
const alerts = async (date: string) => ((await get(`/analytics/dashboard?date=${date}`)).alerts as Alert[]);

beforeAll(async () => {
  t = await testApp();
  c = (await t.signup("deadlines", { gstin: "27AAPFU0939F1ZV" })).cookie;
  for (const a of (await get("/accounts")) as { id: string; key: string | null }[]) if (a.key) id[a.key] = a.id;
  await post("/employees", {
    name: "Deadline Worker", gender: "male", joinedOn: "2026-04-01", workState: "27", pan: "abcpk1234f",
    components: [{ code: "basic", name: "Basic", monthly: "15000", pfWage: true }, { code: "SPECIAL", name: "Special", monthly: "5000" }],
  });
  const run = await post("/payroll-runs", { period: "2026-09" });
  expect(run.status, JSON.stringify(run.body)).toBe(201);
  const fin = await post(`/payroll-runs/${run.body.id}/finalize`, {});
  expect(fin.body.status, JSON.stringify(fin.body)).toBe("finalized");
});
afterAll(() => t.close());

describe("the statutory calendar (CS-011)", () => {
  it("lists the rules, confirmed by the CA on 9 Dec 2026 except Assam PT, and what falls due in the window", async () => {
    const cal = await get("/compliance/deadlines?date=2026-12-08");
    expect(cal.rules.map((r: { kind: string }) => r.kind)).toEqual(["gstr1", "gstr3b", "tds_deposit", "tds_return", "tcs_deposit", "tcs_return", "pf", "esi", "pt"]);
    // Migration 0234: everything the CA confirmed is verified; the Assam PT row comes from the Rules text and still awaits the CA.
    expect(cal.rules.filter((r: { verified: boolean }) => !r.verified).map((r: { kind: string }) => r.kind)).toEqual(["pt"]);
    const rule = (k: string) => cal.rules.find((r: { kind: string }) => r.kind === k);
    expect(rule("pt")).toMatchObject({ label: "Professional tax (Assam)", monthsAfter: 1, dueDay: 31 });
    expect(rule("tcs_deposit").overrides).toEqual({ "03": { monthsAfter: 1, dueDay: 30 } }); // March TCS by 30 April (Rule 218(2))
    expect(rule("tcs_return")).toMatchObject({ frequency: "quarterly", dueDay: 31 });
    expect(cal.deadlines.map((d: { kind: string; period: string; dueOn: string; daysLeft: number }) => `${d.kind} ${d.period} ${d.dueOn} ${d.daysLeft}`)).toEqual([
      "gstr1 2026-11 2026-12-11 3", "pf 2026-11 2026-12-15 7", "esi 2026-11 2026-12-15 7",
    ]);
    const wide = await get("/compliance/deadlines?date=2026-12-08&days=40");
    expect(wide.deadlines.map((d: { kind: string }) => d.kind)).toEqual(["gstr1", "pf", "esi", "gstr3b", "pt", "tds_deposit", "tcs_deposit", "gstr1", "pf", "esi"]);
    // Assam PT for November, by the last day of December (Rule 12(1)).
    expect(wide.deadlines.find((d: { kind: string }) => d.kind === "pt")).toMatchObject({ period: "2026-11", dueOn: "2026-12-31" });
  });

  it("refuses a bad date or window", async () => {
    expect((await t.call(c, "GET", "/compliance/deadlines?date=2026-02-30")).status).toBe(400);
    expect((await t.call(c, "GET", "/compliance/deadlines?days=500")).status).toBe(400);
  });
});

describe("deadline reminders on the dashboard (CS-011)", () => {
  it("reminds of PF and ESI for a month whose payroll still owes them, from the configured dates", async () => {
    const due = (await alerts("2026-10-10")).filter((a) => a.key === "statutoryDue");
    expect(due.map((a) => `${a.params.form} ${a.params.period} ${a.params.days}`)).toEqual(["PF contribution and ECR 09/2026 5", "ESI contribution 09/2026 5"]);
    expect(due[0]).toMatchObject({ level: "warning", href: "/hr/statutory" });
    // Two days before: more urgent. After the date: no longer an upcoming reminder.
    expect((await alerts("2026-10-13")).filter((a) => a.key === "statutoryDue").map((a) => a.level)).toEqual(["danger", "danger"]);
    expect((await alerts("2026-10-16")).filter((a) => a.key === "statutoryDue")).toEqual([]);
  });

  it("drops a reminder once the payment is recorded", async () => {
    const dues = await get("/statutory/dues?fy=2026-27");
    const pf = dues.rows.find((r: { period: string; kind: string }) => r.period === "2026-09" && r.kind === "pf");
    expect((await post("/statutory/payments", { kind: "pf", period: "2026-09", amount: pf.due, paidOn: "2026-10-09", accountId: id.cash, reference: "TRRN1234567890" })).status).toBe(201);
    const due = (await alerts("2026-10-10")).filter((a) => a.key === "statutoryDue");
    expect(due.map((a) => a.params.form)).toEqual(["ESI contribution"]);
  });

  it("says nothing about payroll deadlines to a business without payroll", async () => {
    const other = await t.signup("deadlines-none");
    const body = (await t.call(other.cookie, "GET", "/analytics/dashboard?date=2026-10-10")).body as { alerts: Alert[] };
    expect(body.alerts.filter((a) => a.key === "statutoryDue")).toEqual([]);
  });

  it("keeps the GST reminder on the configured GSTR-1 and GSTR-3B dates", async () => {
    const gst = (await alerts("2026-12-08")).filter((a) => a.key === "gstDue");
    expect(gst.map((a) => `${a.params.form} ${a.params.period} ${a.params.days}`)).toEqual(["GSTR1 11/2026 3"]);
  });
});

describe("GST reminders for a quarterly (QRMP) filer in Assam (Notification 76/2020-CT)", () => {
  it("says nothing in a quarter's first two months, and reminds of GSTR-1 on the 13th and GSTR-3B on the 24th after it", async () => {
    const assam = await t.signup("deadlines-assam", { gstin: "18AAPFU0939F1ZU", stateCode: "18" });
    expect((await t.call(assam.cookie, "PUT", "/gst/work/settings", { qrmp: true })).status).toBe(200);
    const gst = async (date: string) => ((await t.call(assam.cookie, "GET", `/analytics/dashboard?date=${date}`)).body.alerts as Alert[])
      .filter((a) => a.key === "gstDue" || a.key === "gstOverdue").map((a) => `${a.key} ${a.params.form} ${a.params.period} ${a.params.days}`);
    expect(await gst("2026-12-08")).toEqual([]); // November is inside the October-December quarter: nothing is due for it
    // December closes the quarter: GSTR-1 by 13 January, GSTR-3B by 24 January (a monthly filer would be told the 11th and the 20th).
    expect(await gst("2027-01-08")).toEqual(["gstDue GSTR1 12/2026 5"]);
    expect(await gst("2027-01-17")).toEqual(["gstOverdue GSTR1 12/2026 4", "gstDue GSTR3B 12/2026 7"]);
    // The filing calendar agrees: every quarterly GSTR-3B falls on the 24th, every GSTR-1 on the 13th.
    const calendar = (await t.call(assam.cookie, "GET", "/gst/work/calendar")).body as { items: { returnType: string; dueOn: string }[] };
    const days = (type: string) => [...new Set(calendar.items.filter((i) => i.returnType === type).map((i) => i.dueOn.slice(8)))];
    expect(days("GSTR3B")).toEqual(["24"]);
    expect(days("GSTR1")).toEqual(["13"]);
  });
});
