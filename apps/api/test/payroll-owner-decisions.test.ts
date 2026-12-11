import { sql } from "drizzle-orm";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { testApp } from "./helpers.js";

/**
 * Owner decisions of 8 Dec 2026 on payroll (pending the CA's sign-off):
 * QA-D-005/008 finalize is blocked on unmarked attendance unless an approver gives a written reason;
 * QA-D-017 the 50% deduction cap leaves statutory deductions out; QA-D-020 earnings in paise, net pay rounded,
 * the difference posted to Round Off; DEV-028 ECR whole rupees half-up; QA-D-022 payslip mail goes through the
 * outbox; V-5 the viewer does not read payroll, a payroll viewer does.
 */
let t: Awaited<ReturnType<typeof testApp>>;
let owner: string;
const id: Record<string, string> = {};
let runId = "";
const serial = `OWNERDEC${Date.now()}`;

const get = async (cookie: string, url: string) => (await t.call(cookie, "GET", url)).body;
const post = (cookie: string, url: string, body: unknown) => t.call(cookie, "POST", url, body);
const patch = (cookie: string, url: string, body: unknown) => t.call(cookie, "PATCH", url, body);
const slipOf = async (code: string) => (await get(owner, `/payroll-runs/${runId}`)).payslips.find((p: { code: string }) => p.code === code);
const tb = async (key: string) => ((await get(owner, "/reports/trial-balance?asOf=2026-10-31")).rows as { accountId: string; dr: string; cr: string }[]).find((r) => r.accountId === id[key]) ?? { dr: "0.00", cr: "0.00" };

async function invite(roleKey: string, tag: string) {
  const roles = (await get(owner, "/roles")) as { id: string; key: string }[];
  const inv = await post(owner, "/invitations", { email: `${tag}-${t.run}@test.varchasv.in`, roleId: roles.find((r) => r.key === roleKey)!.id });
  return (await post("", "/invitations/accept", { token: inv.body.inviteUrl.split("/invite/")[1], name: `Person ${tag}`, password: "ledger-balanced-1" })).cookie;
}

beforeAll(async () => {
  t = await testApp();
  owner = (await t.signup("ownerdec", { gstin: "27AAPFU0939F1ZV" })).cookie;
  id.asha = (await post(owner, "/employees", {
    name: "Asha Pawar", gender: "female", joinedOn: "2026-04-01", workState: "27", email: "asha@example.test",
    components: [{ code: "BASIC", name: "Basic", monthly: "20000", pfWage: true }, { code: "HRA", name: "HRA", monthly: "10000", hra: true }],
  })).body.id;
  id.vikram = (await post(owner, "/employees", {
    name: "Vikram Shah", gender: "male", joinedOn: "2026-04-01", workState: "27", pan: "ABCPS1234K", uan: "100200300499",
    components: [{ code: "BASIC", name: "Basic", monthly: "100000", pfWage: true }, { code: "HRA", name: "HRA", monthly: "100000", hra: true }],
  })).body.id;
  runId = (await post(owner, "/payroll-runs", { period: "2026-10" })).body.id;
  for (const a of await get(owner, "/accounts") as { id: string; key: string | null }[]) if (a.key) id[a.key] = a.id;
});
afterAll(() => t.close());

describe("QA-D-017: statutory deductions are not part of the 50% deduction cap", () => {
  it("allows non-statutory deductions up to half of gross even when PF, PT and TDS take the total past it", async () => {
    const v = await slipOf("E0002");
    // Gross 2,00,000: cap 1,00,000. A 98,000 recovery is within it; PF, PT and TDS on top would not be.
    const ok = await patch(owner, `/payroll-runs/${runId}/payslips/${v.id}`, { otherDeductions: [{ name: "Laptop recovery", amount: "98000", kind: "recovery" }] });
    expect(ok.status).toBe(200);
    const after = await slipOf("E0002");
    expect(Number(after.totalDeductions)).toBeGreaterThan(100000);
    const over = await patch(owner, `/payroll-runs/${runId}/payslips/${v.id}`, { otherDeductions: [{ name: "Laptop recovery", amount: "100000.01", kind: "recovery" }] });
    expect(over.status).toBe(400);
    expect(over.body.error).toBe("deduction_cap_exceeded");
    expect((await patch(owner, `/payroll-runs/${runId}/payslips/${v.id}`, { otherDeductions: [], extraEarnings: [{ code: "OT", name: "Overtime", amount: "100.50" }] })).status).toBe(200);
  });
});

describe("QA-D-020: earnings stay in paise, only net pay is rounded", () => {
  it("prorates each component to the paisa and rounds the net pay to the rupee", async () => {
    const a = await slipOf("E0001");
    expect((await patch(owner, `/payroll-runs/${runId}/payslips/${a.id}`, { lopDays: "0.5" })).status).toBe(200);
    const slip = await get(owner, `/payslips/${a.id}`);
    // October has 31 days: 20,000 x 30.5 / 31 = 19,677.42 and 10,000 x 30.5 / 31 = 9,838.71.
    expect(slip.detail.earnings.map((e: { earned: string }) => e.earned)).toEqual(["19677.42", "9838.71"]);
    expect(slip.gross).toBe("29516.13");
    expect(slip.netPay).toMatch(/\.00$/);
    expect(Number(slip.gross) - Number(slip.totalDeductions) + Number(slip.detail.roundOff)).toBeCloseTo(Number(slip.netPay), 2);
    expect(slip.detail.roundOff).not.toBe("0.00");
  });
});

describe("QA-D-005 / QA-D-008: unmarked attendance blocks finalizing", () => {
  it("refuses to finalize a run with unmarked working days", async () => {
    expect((await post(owner, "/attendance/devices", { name: "Gate", serial })).status).toBe(201);
    expect((await get(owner, `/payroll-runs/${runId}`)).unmarkedAttendance.length).toBe(2);
    const r = await post(owner, `/payroll-runs/${runId}/finalize`, {});
    expect(r.status).toBe(409);
    expect(r.body.error).toBe("attendance_unmarked");
    expect((await get(owner, `/payroll-runs/${runId}`)).status).toBe("draft");
  });

  it("needs a written reason of at least 10 characters to override", async () => {
    const r = await post(owner, `/payroll-runs/${runId}/finalize`, { overrideReason: "ok fine" });
    expect(r.status).toBe(400);
    expect(r.body.error).toBe("validation");
  });

  it("an approver overrides with a reason, and the override is audited", async () => {
    const reason = "Machine was down in October; attendance checked against the paper register.";
    const r = await post(owner, `/payroll-runs/${runId}/finalize`, { overrideReason: reason });
    expect(r.status).toBe(200);
    expect(r.body.status).toBe("finalized");
    const log = (await get(owner, "/audit-log?limit=50")) as { action: string; entity: string; entityId: string; after: Record<string, unknown> | null }[];
    const o = log.find((e) => e.entity === "payroll_run" && e.entityId === runId && e.action === "override");
    expect(o?.after).toMatchObject({ check: "attendance_unmarked", reason, unmarked: [expect.objectContaining({ code: "E0001" }), expect.objectContaining({ code: "E0002" })] });
  });

  it("posts the net-pay rounding to Round Off so the salary voucher balances", async () => {
    const run = await get(owner, `/payroll-runs/${runId}`);
    const roundOff = await Promise.all(run.payslips.map(async (p: { id: string }) => Number((await get(owner, `/payslips/${p.id}`)).detail.roundOff)));
    const total = roundOff.reduce((s: number, v: number) => s + v, 0);
    const ro = await tb("round_off");
    expect(Number(ro.dr) - Number(ro.cr)).toBeCloseTo(total, 2);
    expect((await tb("salary_payable")).cr).toBe(run.netPay);
  });
});

describe("DEV-028: the ECR carries whole rupees, 50 paise going up", () => {
  it("rounds gross pay 2,00,100.50 up to 2,00,101", async () => {
    const ecr = await get(owner, `/payroll-runs/${runId}/ecr`);
    const line = (ecr.content as string).split("\n").find((l) => l.startsWith("100200300499"))!;
    // UAN, name, gross, EPF/EPS/EDLI wages (ceiling 25,000), employee 3,000, EPS 2,083 (8.33% of 25,000), EPF diff 917.
    expect(line).toBe("100200300499#~#VIKRAM SHAH#~#200101#~#25000#~#25000#~#25000#~#3000#~#2083#~#917#~#0#~#0");
  });
});

describe("QA-D-022: payslip mail goes through the outbox", () => {
  it("queues the mails, marks the run emailed, and sends nothing inside the request", async () => {
    const before = t.mailer.sent.length;
    const r = await post(owner, `/payroll-runs/${runId}/email`, {});
    expect(r.status).toBe(200);
    expect(r.body).toEqual({ sent: 1, skipped: ["E0002"] });
    expect(t.mailer.sent.length, "nothing is mailed from inside the transaction").toBe(before);
    expect((await get(owner, `/payroll-runs/${runId}`)).emailedAt).toBeTruthy();
    const queued = (await get(owner, "/comms/outbox?channel=email")) as { event: string; to: string; status: string }[];
    expect(queued.filter((m) => m.event === "payslip")).toEqual([expect.objectContaining({ to: "asha@example.test", status: "queued" })]);
    expect((await post(owner, "/comms/process", {})).status).toBe(200);
    expect(t.mailer.sent.length).toBe(before + 1);
    const mail = t.mailer.sent.at(-1)!;
    expect(mail.to).toBe("asha@example.test");
    expect(mail.text).toContain("Net pay:");
  });

  it("still refuses a repeat send that is not asked for", async () => {
    const again = await post(owner, `/payroll-runs/${runId}/email`, {});
    expect(again.status).toBe(409);
    expect(again.body.error).toBe("already_emailed");
    expect((await post(owner, `/payroll-runs/${runId}/email`, { again: true })).body).toEqual({ sent: 1, skipped: ["E0002"] });
  });
});

describe("V-5: payroll is read through its own role", () => {
  it("the viewer gets 403 on payroll reads, and cannot read a payslip mail in the outbox", async () => {
    const viewer = await invite("viewer", "odviewer");
    const slip = await slipOf("E0001");
    for (const url of ["/payroll-runs", `/payroll-runs/${runId}`, `/payslips/${slip.id}`, `/employees/${id.asha}/payslips`, "/statutory/dues?fy=2026-27", `/employees/${id.asha}`]) {
      expect((await t.call(viewer, "GET", url)).status, url).toBe(403);
    }
    const outbox = (await get(viewer, "/comms/outbox?channel=email")) as { event: string; body: string; restricted: boolean }[];
    const payslips = outbox.filter((m) => m.event === "payslip");
    expect(payslips.length).toBeGreaterThan(0);
    for (const m of payslips) expect(m).toMatchObject({ body: "", restricted: true });
  });

  it("after migration 0212 no business's viewer role holds payroll or hr rights, and every business has a payroll viewer", async () => {
    const [r] = await t.ownerDb.db.execute<{ leaky: number; missing: number; owners: number }>(sql`
      select (select count(*)::int from roles where key = 'owner' and system) as owners,
             (select count(*)::int from roles where key = 'viewer' and system and exists (select 1 from unnest(permissions) p where p like 'payroll.%' or p like 'hr.%')) as leaky,
             (select count(*)::int from roles o where o.key = 'owner' and o.system and not exists (select 1 from roles v where v.tenant_id = o.tenant_id and v.key = 'payroll_viewer')) as missing`);
    expect(r!.owners, "the owner connection sees every business").toBeGreaterThan(1);
    expect({ leaky: r!.leaky, missing: r!.missing }).toEqual({ leaky: 0, missing: 0 });
  });

  it("a payroll viewer gets 200 on payroll reads and cannot change anything", async () => {
    const pv = await invite("payroll_viewer", "odpayview");
    const slip = await slipOf("E0001");
    for (const url of ["/payroll-runs", `/payroll-runs/${runId}`, `/payslips/${slip.id}`, `/employees/${id.asha}/payslips`, "/statutory/dues?fy=2026-27"]) {
      expect((await t.call(pv, "GET", url)).status, url).toBe(200);
    }
    expect((await post(pv, "/payroll-runs", { period: "2026-11" })).status).toBe(403);
    expect((await t.call(pv, "GET", `/payroll-runs/${runId}/ecr`)).status, "bank and statutory files are an export, not a read").toBe(403);
  });
});
