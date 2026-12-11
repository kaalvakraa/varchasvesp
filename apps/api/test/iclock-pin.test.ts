import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { testApp } from "./helpers.js";

// QA-D-002: an attendance machine authenticates by nothing but its serial number, which is printed on the
// machine. ADMS machines cannot send a secret, so the control that works with real machines is to pin a machine
// to the network address it pushes from. It is opt-in per machine (a machine with no pin keeps working exactly as
// before), and every stored batch is audited with the address it came from.

let t: Awaited<ReturnType<typeof testApp>>;
let c: string;
let SN = "";
let deviceId = "";
let empId = "";

const HOME = "10.1.1.5";
const STRANGER = "10.9.9.9";

const get = async (url: string) => (await t.call(c, "GET", url)).body;
const machine = (method: "GET" | "POST", url: string, ip: string, payload?: string) =>
  t.app.inject({ method, url, remoteAddress: ip, headers: { "content-type": "text/plain" }, ...(payload !== undefined ? { payload } : {}) } as never);
const push = (log: string, ip: string) => machine("POST", `/iclock/cdata?SN=${SN}&table=ATTLOG&Stamp=9${Date.now() % 1000}`, ip, log);
const dayOf = async (date: string) => {
  const r = await get(`/attendance?period=${date.slice(0, 7)}`);
  const e = (r.employees as { id: string; days: Record<string, { status: string; in: string | null }> }[]).find((x) => x.id === empId);
  return e?.days[date];
};
const device = async () => ((await get("/attendance/devices")) as { id: string; lastIp: string | null; allowedIp: string | null }[]).find((d) => d.id === deviceId)!;

beforeAll(async () => {
  t = await testApp();
  SN = `PIN${t.run}`.slice(0, 30).toUpperCase();
  c = (await t.signup("iclockpin")).cookie;
  const e = (await t.call(c, "POST", "/employees", { name: "Pinned Punch", gender: "female", joinedOn: "2026-01-01", workState: "27", components: [{ code: "BASIC", name: "Basic", monthly: "15000", pfWage: true }], punchPin: "41" })).body as { id: string };
  empId = e.id;
  await t.call(c, "POST", "/shifts", { name: "Day", startTime: "09:30", endTime: "18:00", graceMinutes: 10, fullDayMinutes: 480, halfDayMinutes: 240, isDefault: true });
  const d = await t.call(c, "POST", "/attendance/devices", { name: "Gate", serial: SN });
  expect(d.status).toBe(201);
  deviceId = (d.body as { id: string }).id;
});
afterAll(() => t.close());

describe("attendance machine pinned to its address (QA-D-002)", () => {
  it("a machine with no pin works as before, and the stored batch is audited with the address it came from", async () => {
    expect((await device()).allowedIp).toBeNull();
    const r = await push("41\t2026-10-05 09:12:00\t0\t1", STRANGER);
    expect(r.body).toBe("OK: 1");
    const trail = (await t.call(c, "GET", "/audit-log?limit=20")).body as { action: string; entity: string; entityId: string; userId: string | null; after: Record<string, unknown> | null }[];
    const batch = trail.find((a) => a.entity === "attendance_punches" && a.entityId === deviceId);
    expect(batch).toMatchObject({ action: "import", userId: null, after: { serial: SN, ip: STRANGER, received: 1, stored: 1 } });
  });

  it("refuses an address that is not one", async () => {
    expect((await t.call(c, "PATCH", `/attendance/devices/${deviceId}`, { allowedIp: "not-an-ip" })).status).toBe(400);
  });

  it("once pinned, a push from another address stores nothing and does not move the machine's last address", async () => {
    expect((await t.call(c, "PATCH", `/attendance/devices/${deviceId}`, { allowedIp: HOME })).status).toBe(200);
    await machine("GET", `/iclock/getrequest?SN=${SN}`, HOME);
    expect((await device()).lastIp).toBe(HOME);

    const r = await push("41\t2026-10-06 09:05:00\t0\t1\n41\t2026-10-06 18:10:00\t1\t1", STRANGER);
    expect(r.statusCode).toBe(200);
    expect(r.body).toBe("OK: 0");
    expect(await dayOf("2026-10-06")).toBeUndefined();
    expect((await device()).lastIp).toBe(HOME);
  });

  it("once pinned, the hello from another address gets no settings", async () => {
    const hello = await machine("GET", `/iclock/cdata?SN=${SN}&options=all`, STRANGER);
    expect(hello.body).toBe("OK");
    expect((await device()).lastIp).toBe(HOME);
  });

  it("the pinned machine itself still pushes", async () => {
    const r = await push("41\t2026-10-07 09:05:00\t0\t1", HOME);
    expect(r.body).toBe("OK: 1");
    expect((await dayOf("2026-10-07"))?.in).toBe("09:05");
  });

  it("clearing the pin lets any address push again", async () => {
    expect((await t.call(c, "PATCH", `/attendance/devices/${deviceId}`, { allowedIp: null })).status).toBe(200);
    expect((await push("41\t2026-10-08 09:05:00\t0\t1", STRANGER)).body).toBe("OK: 1");
  });

  it("pinning and unpinning are audited", async () => {
    const trail = (await t.call(c, "GET", "/audit-log?limit=50")).body as { entity: string; entityId: string; after: Record<string, unknown> | null }[];
    const changes = trail.filter((a) => a.entity === "attendance_device" && a.entityId === deviceId && a.after && "allowedIp" in a.after).map((a) => a.after!.allowedIp);
    expect(changes).toEqual([null, HOME]); // newest first
  });
});
