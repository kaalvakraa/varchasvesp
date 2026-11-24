import { afterAll, beforeAll, describe, expect, it } from "vitest";
import type { Mail, Mailer } from "../src/lib/mailer.js";
import { runDueConsigneeStatements } from "../src/services/consignment.js";
import { testApp } from "./helpers.js";

// C04: when one consignee's statement email fails, another consignee's delivery and its "last sent" marker must stand, the failure must be visible, and a retry
// must not re-send the one that already went while still retrying the one that failed.
let t: Awaited<ReturnType<typeof testApp>>;
let c: string;
const id: Record<string, string> = {};
const get = async (url: string) => (await t.call(c, "GET", url)).body;
const post = (url: string, body: unknown) => t.call(c, "POST", url, body);
const put = (url: string, body: unknown) => t.call(c, "PUT", url, body);

class PickyMailer implements Mailer {
  sent: Mail[] = [];
  rejectOnce = new Set<string>();
  to(addr: string) { return this.sent.filter((m) => m.to === addr).length; }
  async send(mail: Mail) {
    if (this.rejectOnce.has(mail.to)) { this.rejectOnce.delete(mail.to); throw Object.assign(new Error("mailbox_unavailable"), { permanent: true }); }
    this.sent.push(mail);
  }
}

beforeAll(async () => {
  t = await testApp();
  c = (await t.signup("constiso", { gstin: "27AAPFU0939F1ZV" })).cookie as string;
  const groups = (await get("/accounts/groups")) as { id: string; key: string }[];
  const debtors = groups.find((g) => g.key === "sundry_debtors")!.id;
  id.mall = (await post("/accounts", { name: "Iso Mall", groupId: debtors, stateCode: "27" })).body.id;
  id.hub = (await post("/accounts", { name: "Iso Hub", groupId: debtors, stateCode: "27" })).body.id;
  // Unique addresses so these assertions count only this run's consignees; the scheduler scans every business in the shared test database.
  id.mallMail = `mall-${t.run}@example.test`;
  id.hubMail = `hub-${t.run}@example.test`;
  expect((await put(`/consignees/${id.mall}/terms`, { settlementDays: 30, statementFrequency: "weekly", statementEmail: id.mallMail })).status).toBe(200);
  expect((await put(`/consignees/${id.hub}/terms`, { settlementDays: 30, statementFrequency: "weekly", statementEmail: id.hubMail })).status).toBe(200);
});
afterAll(() => t.close());

describe("one consignee failing does not take down the others (C04)", () => {
  it("delivers and records the healthy consignee, surfaces the failure, and retries only the failed one", async () => {
    const mailer = new PickyMailer();
    mailer.rejectOnce.add(id.hubMail);
    const day1 = new Date("2026-11-20T05:00:00Z");
    // The run surfaces the partial failure rather than swallowing it.
    await expect(runDueConsigneeStatements(t.appDb.db, mailer, day1)).rejects.toThrow(/consignee_statements_partial/);
    expect(mailer.to(id.mallMail)).toBe(1); // the healthy consignee was delivered
    expect(mailer.to(id.hubMail)).toBe(0);  // the failed one was not

    // Same day retry: the mall was already delivered and marked, so it is not sent again; the hub's rejection is retryable and now goes through.
    await runDueConsigneeStatements(t.appDb.db, mailer, day1);
    expect(mailer.to(id.mallMail)).toBe(1); // not re-sent
    expect(mailer.to(id.hubMail)).toBe(1);  // retried and delivered
  });

  it("a later run on the same day does not re-send this run's consignees: both are within the weekly gap", async () => {
    const mailer = new PickyMailer();
    await runDueConsigneeStatements(t.appDb.db, mailer, new Date("2026-11-20T09:00:00Z")).catch(() => {}); // other tenants' outcomes are not this test's concern
    expect(mailer.to(id.mallMail)).toBe(0);
    expect(mailer.to(id.hubMail)).toBe(0);
  });
});
