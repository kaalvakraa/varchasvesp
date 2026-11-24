import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { testApp } from "./helpers.js";
import { sql } from "drizzle-orm";

// A sign-off is a review of particular findings. It stops counting when the findings change, and the earlier review stays on record.
let t: Awaited<ReturnType<typeof testApp>>;
let c: string;
const id: Record<string, string> = {};
const PERIOD = "2026-10";

const get = async (url: string) => (await t.call(c, "GET", url)).body;
const post = (url: string, body: unknown = {}) => t.call(c, "POST", url, body);
type Item = { key: string; count: number; amount: string | null; clear: boolean; signed: { note: string | null } | null; staleSignoff: { note: string | null } | null };
const item = async (key: string) => ((await get(`/close/checklist?period=${PERIOD}`)).items as Item[]).find((i) => i.key === key)!;
const ready = async () => (await get(`/close/checklist?period=${PERIOD}`)).ready as boolean;
const toSuspense = async (amount: string, account = id.suspense, date = "2026-10-12") => (await post("/vouchers", { type: "receipt", date, lines: [{ accountId: id.cash, debit: amount }, { accountId: account, credit: amount }] })).body.id as string;
const audits = async () => ((await get("/audit-log?limit=200")) as { entity: string; before: Record<string, unknown> | null; after: Record<string, unknown> | null }[]).filter((e) => e.entity === "close_signoff");

beforeAll(async () => {
  t = await testApp();
  c = (await t.signup("closesignoff")).cookie;
  const groups: { id: string; key: string }[] = await get("/accounts/groups");
  const suspenseGroup = groups.find((g) => g.key === "suspense")!.id;
  id.suspense = (await post("/accounts", { name: "Unknown Receipts", groupId: suspenseGroup })).body.id;
  id.suspense2 = (await post("/accounts", { name: "Unknown Payments", groupId: suspenseGroup })).body.id;
  id.suspense3 = (await post("/accounts", { name: "Unidentified Transfers", groupId: suspenseGroup })).body.id;
  id.cash = ((await get("/accounts")) as { id: string; key: string | null }[]).find((a) => a.key === "cash")!.id;
});


afterAll(() => t.close());

describe("a sign-off holds only for the findings it was given for", () => {
  let second = "";
  it("clears a finding that has been reviewed and signed", async () => {
    await toSuspense("700");
    expect((await item("suspense")).clear).toBe(false);
    expect((await post("/close/signoff", { period: PERIOD, key: "suspense", note: "Customer to identify next week" })).status).toBe(200);
    expect(await item("suspense")).toMatchObject({ count: 1, clear: true, signed: { note: "Customer to identify next week" }, staleSignoff: null });
    expect(await ready()).toBe(true);
  });

  it("stops counting when another finding appears under the same check, and the month cannot close until it is reviewed again", async () => {
    second = await toSuspense("300", id.suspense2);
    const after = await item("suspense");
    expect(after).toMatchObject({ count: 2, clear: false, signed: null, staleSignoff: { note: "Customer to identify next week" } });
    expect(await ready()).toBe(false);
    expect((await post("/close/month", { period: PERIOD })).body.error).toBe("checklist_open");
  });

  it("is reviewed again as a new entry that keeps the earlier one on record", async () => {
    expect((await post("/close/signoff", { period: PERIOD, key: "suspense", note: "Both are from the same customer" })).status).toBe(200);
    expect(await item("suspense")).toMatchObject({ clear: true, signed: { note: "Both are from the same customer" } });
    const entries = await audits();
    expect(entries.map((e) => e.after?.note)).toEqual(expect.arrayContaining(["Customer to identify next week", "Both are from the same customer"]));
    const renewed = entries.find((e) => e.after?.note === "Both are from the same customer");
    expect(renewed).toMatchObject({ before: { note: "Customer to identify next week" }, after: { count: 2, renewed: true } });
    expect(renewed?.after?.fingerprint).toMatch(/^[0-9a-f]{64}$/);
  });

  it("does not hold when one finding is swapped for another of the same size and amount", async () => {
    expect((await post(`/vouchers/${second}/cancel`, { reason: "Posted to the wrong ledger" })).status).toBe(200);
    expect(await item("suspense")).toMatchObject({ count: 1, clear: false, signed: null });       // fewer findings: not what was reviewed
    await toSuspense("300", id.suspense3, "2026-10-14");                                           // back to two findings and the same total, but a different ledger
    expect(await item("suspense")).toMatchObject({ count: 2, amount: expect.any(String), clear: false, signed: null, staleSignoff: expect.anything() });
  });

  it("closes once the new findings are reviewed, and a finding that is gone needs no sign-off at all", async () => {
    expect((await post("/close/signoff", { period: PERIOD, key: "suspense", note: "Reviewed again with the swap" })).status).toBe(200);
    expect(await ready()).toBe(true);
    expect((await post("/close/month", { period: PERIOD })).status).toBe(200);
  });
});

it("binds signoff to every bank exception beyond display and former query limits", async () => {
  await t.call(c, "POST", "/close/reopen", {period: PERIOD, reason: "Full evidence regression"});
  const [company] = await t.ownerDb.db.execute<{id: string; tenant_id: string}>(sql`select company_id as id, tenant_id from accounts where id = ${id.cash}`);
  const statement = crypto.randomUUID();
  await t.ownerDb.db.execute(sql`insert into bank_statements(id, tenant_id, company_id, account_id, source, from_date, to_date, line_count) values (${statement}, ${company!.tenant_id}, ${company!.id}, ${id.cash}, 'upload', '2026-09-01', '2026-10-31', 501)`);
  await t.ownerDb.db.execute(sql`insert into bank_lines(tenant_id, company_id, account_id, statement_id, date, description, credit, fingerprint) select ${company!.tenant_id}::uuid, ${company!.id}::uuid, ${id.cash}::uuid, ${statement}::uuid, case when n = 501 then '2026-09-01'::date else '2026-10-10'::date end, 'Exception ' || n, 100, 'full-evidence-' || n from generate_series(1,501) n`);
  expect((await item("unmatchedBank")).count).toBe(501);
  expect((await post("/close/signoff", {period: PERIOD, key: "unmatchedBank", note: "Reviewed all 501"})).status).toBe(200);
  expect((await item("unmatchedBank")).clear).toBe(true);
  await t.ownerDb.db.execute(sql`update bank_lines set credit = 900 where statement_id = ${statement} and fingerprint = 'full-evidence-501'`);
  expect(await item("unmatchedBank")).toMatchObject({count: 501, clear: false, signed: null});
});
