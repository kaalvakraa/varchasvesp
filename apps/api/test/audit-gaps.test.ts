import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { testApp } from "./helpers.js";

// CS-005: write paths that left no audit row. Deleting a holiday changes a payroll input; changing or resetting a
// password changes a credential. (The WhatsApp purchase-approval token is spent inside decidePurchaseOrder, which
// already writes the purchase_order approval row, so that path was covered.)

let t: Awaited<ReturnType<typeof testApp>>, owner: string, email = "";
type Entry = { action: string; entity: string; entityId: string | null; userId: string | null; before: Record<string, unknown> | null; after: Record<string, unknown> | null };
const trail = async (cookie = owner) => (await t.call(cookie, "GET", "/audit-log?limit=50")).body as Entry[];

beforeAll(async () => {
  t = await testApp();
  const s = await t.signup("auditgaps");
  owner = s.cookie;
  email = s.email;
});
afterAll(() => t?.close());

describe("CS-005: changes that must leave an audit row", () => {
  it("deleting a holiday is audited with what was deleted", async () => {
    const h = await t.call(owner, "POST", "/holidays", { date: "2026-12-25", name: "Christmas Audit Day" });
    expect(h.status).toBe(201);
    expect((await t.call(owner, "DELETE", `/holidays/${h.body.id}`)).status).toBe(200);
    const row = (await trail()).find((e) => e.entity === "holiday" && e.action === "delete" && e.entityId === h.body.id);
    expect(row).toBeTruthy();
    expect(row!.before).toMatchObject({ date: "2026-12-25", name: "Christmas Audit Day" });
  });

  it("changing a password is audited, without the hash", async () => {
    const r = await t.call(owner, "POST", "/auth/password", { current: "correct horse battery", next: "a brand new password 1" });
    expect(r.status).toBe(200);
    const row = (await trail()).find((e) => e.entity === "user" && e.after?.password === "changed");
    expect(row).toBeTruthy();
    expect(JSON.stringify(row)).not.toMatch(/scrypt\$/);
  });

  it("resetting a password from an emailed link is audited in the user's business", async () => {
    await t.call("", "POST", "/auth/password/forgot", { email });
    const token = t.mailer.sent.at(-1)!.text.match(/reset-password\/(\S+)/)![1];
    expect((await t.call("", "POST", "/auth/password/reset", { token, password: "a reset password 22" })).status).toBe(200);
    const login = await t.call("", "POST", "/auth/login", { email, password: "a reset password 22" });
    const rows = await trail(login.cookie);
    const row = rows.find((e) => e.entity === "user" && e.after?.password === "reset");
    expect(row).toBeTruthy();
    expect(JSON.stringify(row)).not.toMatch(/scrypt\$/);
  });
});
