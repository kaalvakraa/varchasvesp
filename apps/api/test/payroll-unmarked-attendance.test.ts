import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { testApp } from "./helpers.js";

/**
 * QA-D-008. A payroll run for a month with no attendance pays everybody a full month and says nothing.
 *
 * Loss of pay is counted from attendance rows, and a business that marks attendance by hand stores only
 * exceptions - marking somebody present deletes their row - so for that business no row means present and
 * a full month is the right answer. A business whose attendance comes from a punch machine is the
 * opposite: every day somebody attends writes a row, so a working day with no row means nobody was
 * recorded as coming in at all, and paying it in full is a guess dressed as a fact.
 *
 * The draft run now reports those days. It does not change the money: whoever runs the payroll decides
 * whether they were leave, absence or simply unrecorded, and the loss-of-pay field is theirs to set.
 */
let t: Awaited<ReturnType<typeof testApp>>;
let c: string;
let employeeId = "";
let deviceId = "";
// The serial index is global, not per business, so each run needs its own.
const serial = `UNMARKED${Date.now()}`;

const get = async (url: string) => (await t.call(c, "GET", url)).body;
const post = (url: string, body: unknown) => t.call(c, "POST", url, body);

beforeAll(async () => {
  t = await testApp();
  c = (await t.signup("unmarked", { gstin: "27AAPFU0939F1ZV" })).cookie;
  const e = await post("/employees", {
    name: "Sunil Jadhav", gender: "male", joinedOn: "2026-04-01", workState: "27",
    components: [{ code: "BASIC", name: "Basic", monthly: "20000", pfWage: true }, { code: "HRA", name: "HRA", monthly: "10000", hra: true }],
  });
  expect(e.status).toBe(201);
  employeeId = e.body.id;
});
afterAll(() => t.close());

describe("a payroll run says when nobody's attendance was recorded", () => {
  it("says nothing to a business that marks attendance by hand", async () => {
    const run = await post("/payroll-runs", { period: "2026-09" });
    expect(run.status).toBe(201);
    const detail = await get(`/payroll-runs/${run.body.id}`);
    // Cancelled before the assertions so a failure here cannot leave an open earlier month, which the
    // next case would then be refused for ("earlier_run_open").
    expect((await post(`/payroll-runs/${run.body.id}/cancel`, { reason: "test fixture cleanup" })).status).toBe(200);
    // No machine, so no row means present by design. Full month, and no warning to nag anyone with.
    expect(detail.unmarkedAttendance).toEqual([]);
    expect(detail.payslips[0]).toMatchObject({ lopDays: "0.0", paidDays: "30.0" });
  });

  it("names the days nobody punched once attendance comes from a machine", async () => {
    const d = await post("/attendance/devices", { name: "Factory gate", serial });
    expect(d.status).toBe(201);
    deviceId = d.body.id;
    await post("/holidays", { date: "2026-10-02", name: "Gandhi Jayanti" });

    const run = await post("/payroll-runs", { period: "2026-10" });
    expect(run.status).toBe(201);
    const detail = await get(`/payroll-runs/${run.body.id}`);
    // October 2026 has 31 days, 4 Sundays (4, 11, 18, 25) and one holiday on the 2nd: 26 working days.
    expect(detail.unmarkedAttendance).toEqual([{ code: "E0001", name: "Sunil Jadhav", days: 26 }]);
    // The money is deliberately unchanged - the warning informs, it does not deduct.
    expect(detail.payslips[0]).toMatchObject({ lopDays: "0.0", paidDays: "31.0" });
  });

  it("drops a day from the list once it is accounted for", async () => {
    const run = (await get("/payroll-runs")).find((r: { period: string }) => r.period === "2026-10");
    expect(run).toBeTruthy();
    expect((await t.call(c, "PUT", "/attendance", { entries: [{ employeeId, date: "2026-10-05", status: "absent" }] })).status).toBe(200);
    expect((await get(`/payroll-runs/${run.id}`)).unmarkedAttendance).toEqual([{ code: "E0001", name: "Sunil Jadhav", days: 25 }]);
    // That one marked day is now a real deduction, which is the point of asking for it. The draft holds
    // the figures it was built with until it is refreshed.
    expect((await get(`/payroll-runs/${run.id}`)).payslips[0].lopDays).toBe("0.0");
    expect((await post(`/payroll-runs/${run.id}/refresh`, {})).status).toBe(200);
    expect((await get(`/payroll-runs/${run.id}`)).payslips[0]).toMatchObject({ lopDays: "1.0", paidDays: "30.0" });
  });

  it("stops asking once the machine is switched off and its records are old", async () => {
    const run = (await get("/payroll-runs")).find((r: { period: string }) => r.period === "2026-10");
    expect((await t.call(c, "PATCH", `/attendance/devices/${deviceId}`, { active: false })).status).toBe(200);
    // The manual row is source "manual", so with no live machine and no device-written row the business
    // reads as hand-marked again and the warning goes quiet.
    expect((await get(`/payroll-runs/${run.id}`)).unmarkedAttendance).toEqual([]);
  });

  it("is not computed for a run that is already final", async () => {
    const run = (await get("/payroll-runs")).find((r: { period: string }) => r.period === "2026-10");
    expect((await t.call(c, "PATCH", `/attendance/devices/${deviceId}`, { active: true })).status).toBe(200);
    // QA-D-005 / QA-D-008 (owner decision 8 Dec 2026): unmarked days now block finalizing until an approver says why.
    const blocked = await post(`/payroll-runs/${run.id}/finalize`, {});
    expect(blocked.status).toBe(409);
    expect(blocked.body.error).toBe("attendance_unmarked");
    expect((await post(`/payroll-runs/${run.id}/finalize`, { overrideReason: "Checked against the gate register by hand." })).status).toBe(200);
    const detail = await get(`/payroll-runs/${run.id}`);
    expect(detail.status).toBe("finalized");
    expect(detail.unmarkedAttendance).toEqual([]);
  });
});
