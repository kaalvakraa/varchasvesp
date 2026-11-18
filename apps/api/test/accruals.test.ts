import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { testApp } from "./helpers.js";

let t: Awaited<ReturnType<typeof testApp>>;
let owner: string;
let viewer: string;
let other: string;
const id: Record<string, string> = {};

const get = async (cookie: string, url: string) => (await t.call(cookie, "GET", url)).body;
const post = (cookie: string, url: string, body: unknown) => t.call(cookie, "POST", url, body);
const tb = async (key: string) => ((await get(owner, "/reports/trial-balance?asOf=2030-12-31")).rows as { accountId: string; dr: string; cr: string }[]).find((r) => r.accountId === id[key]) ?? { dr: "0.00", cr: "0.00" };
type Sched = { id: string; name: string; status: string; due: number; remaining: string | null; postedAmount: string; postings: { id: string; role: string; postOn: string; amount: string; status: string; voucherId: string | null }[] };
const schedules = async () => (await get(owner, "/accruals")) as Sched[];

async function invite(roleKey: string, tag: string) {
  const roles = (await get(owner, "/roles")) as { id: string; key: string }[];
  const inv = await post(owner, "/invitations", { email: `${tag}-${t.run}@test.varchasv.in`, roleId: roles.find((r) => r.key === roleKey)!.id });
  return (await post("", "/invitations/accept", { token: inv.body.inviteUrl.split("/invite/")[1], name: `Person ${tag}`, password: "ledger-balanced-1" })).cookie;
}

beforeAll(async () => {
  t = await testApp();
  owner = (await t.signup("ac")).cookie;
  other = (await t.signup("acother")).cookie;
  viewer = await invite("viewer", "acviewer");
  const groups: { id: string; key: string }[] = await get(owner, "/accounts/groups");
  const group = (k: string) => groups.find((g) => g.key === k)!.id;
  id.rent = (await post(owner, "/accounts", { name: "Rent Expense", groupId: group("indirect_expenses") })).body.id;
  id.provision = (await post(owner, "/accounts", { name: "Provision For Expenses", groupId: group("current_liabilities") })).body.id;
  id.insurance = (await post(owner, "/accounts", { name: "Insurance Expense", groupId: group("indirect_expenses") })).body.id;
  id.prepaid = (await post(owner, "/accounts", { name: "Prepaid Insurance", groupId: group("current_assets") })).body.id;
  id.cash = ((await get(owner, "/accounts")) as { id: string; key: string | null }[]).find((a) => a.key === "cash")!.id;
});
afterAll(() => t.close());

describe("accruals", () => {
  it("plans an accrual and its reversal before anything is posted", async () => {
    const r = await post(owner, "/accruals", { kind: "accrual", name: "October rent", expenseAccountId: id.rent, balanceAccountId: id.provision, total: "20000", startDate: "2026-10-31" });
    expect(r.status).toBe(201);
    const s = (await schedules()).find((x) => x.name === "October rent")!;
    expect(s.postings.map((p) => `${p.role} ${p.postOn} ${p.amount}`)).toEqual(["accrue 2026-10-31 20000.00", "reverse 2026-11-01 20000.00"]);
    expect((await tb("rent")).dr).toBe("0.00");
  });

  it("refuses bad input", async () => {
    const base = { kind: "accrual", name: "Bad one", expenseAccountId: id.rent, balanceAccountId: id.provision, total: "100", startDate: "2026-10-31" };
    expect((await post(owner, "/accruals", { ...base, balanceAccountId: id.rent })).body.error).toBe("same_account");
    expect((await post(owner, "/accruals", { ...base, total: "0" })).body.error).toBe("amount_required");
    expect((await post(owner, "/accruals", { ...base, expenseAccountId: "00000000-0000-4000-8000-000000000000" })).body.error).toBe("unknown_account");
    expect((await post(owner, "/accruals", { ...base, name: "october RENT" })).body.error).toBe("name_taken");
    expect((await post(owner, "/accruals", { ...base, kind: "prepaid", months: 0 })).status).toBe(400);
    expect((await post(owner, "/accruals", { ...base, kind: "prepaid" })).body.error).toBe("invalid_months");
  });

  it("posts what is due, once, and the reversal cancels the accrual", async () => {
    const run = await post(owner, "/accruals/post-due", {});
    expect(run.body.failed).toEqual([]);
    expect(run.body.posted.map((p: { role: string }) => p.role)).toEqual(["accrue", "reverse"]);
    // The trial balance shows the net: the reversal cancels the accrual, so both ledgers are back to nothing.
    expect(await tb("rent")).toMatchObject({ dr: "0.00", cr: "0.00" });
    expect(await tb("provision")).toMatchObject({ dr: "0.00", cr: "0.00" });
    // Pressing it again posts nothing more.
    expect((await post(owner, "/accruals/post-due", {})).body.posted).toEqual([]);
    expect((await tb("rent")).dr).toBe("0.00");
    const s = (await schedules()).find((x) => x.name === "October rent")!;
    expect(s.status).toBe("finished");
    expect(s.postings.every((p) => p.status === "posted" && p.voucherId)).toBe(true);
  });
});

describe("prepayments", () => {
  let sid = "";

  it("spreads a prepaid amount over month ends, to the paisa", async () => {
    const r = await post(owner, "/accruals", { kind: "prepaid", name: "Annual insurance", expenseAccountId: id.insurance, balanceAccountId: id.prepaid, total: "10000", startDate: "2026-04-01", months: 3, narration: "Fire policy" });
    expect(r.status).toBe(201);
    sid = r.body.id;
    const s = (await schedules()).find((x) => x.id === sid)!;
    expect(s.postings.map((p) => `${p.postOn} ${p.amount}`)).toEqual(["2026-04-30 3333.34", "2026-05-31 3333.33", "2026-06-30 3333.33"]);
    expect(s.remaining).toBe("10000.00");
  });

  it("charges the expense and clears the prepaid asset as each month passes", async () => {
    const run = await post(owner, "/accruals/post-due", {});
    expect(run.body.posted).toHaveLength(3);
    expect((await tb("insurance")).dr).toBe("10000.00");
    expect((await tb("prepaid")).cr).toBe("10000.00");
    expect((await schedules()).find((x) => x.id === sid)).toMatchObject({ status: "finished", remaining: "0.00" });
  });

  it("can be cancelled with what is left, keeping what was posted", async () => {
    const r = await post(owner, "/accruals", { kind: "prepaid", name: "Licence", expenseAccountId: id.insurance, balanceAccountId: id.prepaid, total: "1200", startDate: "2031-01-01", months: 12 });
    expect((await post(owner, `/accruals/${r.body.id}/cancel`, {})).status).toBe(200);
    const s = (await schedules()).find((x) => x.id === r.body.id)!;
    expect(s.status).toBe("cancelled");
    expect(s.postings.every((p) => p.status === "cancelled")).toBe(true);
    expect((await post(owner, `/accruals/${r.body.id}/cancel`, {})).body.error).toBe("not_active");
    expect((await post(owner, "/accruals/post-due", {})).body.posted).toEqual([]);
  });

  it("reports a posting that cannot be made, and keeps the schedule waiting", async () => {
    const groups: { id: string; key: string }[] = await get(owner, "/accounts/groups");
    const gone = (await post(owner, "/accounts", { name: "Closed Provision", groupId: groups.find((g) => g.key === "current_liabilities")!.id })).body.id;
    const r = await post(owner, "/accruals", { kind: "accrual", name: "Blocked accrual", expenseAccountId: id.rent, balanceAccountId: gone, total: "700", startDate: "2020-04-30" });
    expect(r.status).toBe(201);
    expect((await t.call(owner, "PATCH", `/accounts/${gone}`, { archived: true })).status).toBe(200);
    const run = await post(owner, "/accruals/post-due", {});
    expect(run.body.posted).toEqual([]);
    expect(run.body.failed).toHaveLength(1);
    expect(run.body.failed[0]).toMatchObject({ name: "Blocked accrual", role: "accrue" });
    const s = (await schedules()).find((x) => x.id === r.body.id)!;
    expect(s.status).toBe("active");
    expect(s.postings.map((p) => p.status)).toEqual(["scheduled", "scheduled"]);
  });
});

describe("voucher templates", () => {
  let tplId = "";

  it("saves a two-ledger template and posts it for an amount on a date", async () => {
    const r = await post(owner, "/voucher-templates", { name: "Pay office rent", type: "payment", narration: "Monthly rent", lines: [{ accountId: id.rent, debit: "1" }, { accountId: id.cash, credit: "1" }] });
    expect(r.status).toBe(201);
    tplId = r.body.id;
    expect((await post(owner, "/voucher-templates", { name: "PAY office RENT", type: "payment", lines: [{ accountId: id.rent, debit: "1" }, { accountId: id.cash, credit: "1" }] })).body.error).toBe("name_taken");
    const v = await post(owner, `/voucher-templates/${tplId}/post`, { date: "2026-11-05", amount: "15000" });
    expect(v.status).toBe(201);
    expect(v.body.type).toBe("payment");
    expect((await tb("rent")).dr).toBe("15000.00");
  });

  it("refuses an unbalanced template, an unknown ledger and an amount for a many-line template", async () => {
    expect((await post(owner, "/voucher-templates", { name: "Unbalanced", type: "journal", lines: [{ accountId: id.rent, debit: "5" }, { accountId: id.cash, credit: "4" }] })).body.error).toBe("voucher_not_balanced");
    expect((await post(owner, "/voucher-templates", { name: "Ghost", type: "journal", lines: [{ accountId: "00000000-0000-4000-8000-000000000000", debit: "5" }, { accountId: id.cash, credit: "5" }] })).body.error).toBe("unknown_account");
    const three = await post(owner, "/voucher-templates", { name: "Split", type: "journal", lines: [{ accountId: id.rent, debit: "5" }, { accountId: id.insurance, debit: "5" }, { accountId: id.cash, credit: "10" }] });
    expect((await post(owner, `/voucher-templates/${three.body.id}/post`, { date: "2026-11-05", amount: "50" })).body.error).toBe("amount_needs_two_lines");
    expect((await post(owner, `/voucher-templates/${three.body.id}/post`, { date: "2026-11-05" })).status).toBe(201);
  });

  it("is made from a posted voucher, and removed", async () => {
    const posted = (await post(owner, "/vouchers", { type: "journal", date: "2026-11-06", lines: [{ accountId: id.insurance, debit: "250" }, { accountId: id.cash, credit: "250" }] })).body;
    const made = await post(owner, "/voucher-templates/from-voucher", { voucherId: posted.id, name: "Insurance top-up" });
    expect(made.status).toBe(201);
    expect(made.body.lines).toHaveLength(2);
    expect((await t.call(owner, "DELETE", `/voucher-templates/${made.body.id}`)).status).toBe(200);
    expect((await t.call(owner, "DELETE", `/voucher-templates/${made.body.id}`)).status).toBe(404);
  });

  it("is closed to a person who may only look, and to another business", async () => {
    expect((await post(viewer, `/voucher-templates/${tplId}/post`, { date: "2026-11-05" })).status).toBe(403);
    expect((await post(viewer, "/accruals/post-due", {})).status).toBe(403);
    expect((await get(viewer, "/voucher-templates")).length).toBeGreaterThan(0);
    expect(await get(other, "/voucher-templates")).toEqual([]);
    expect(await get(other, "/accruals")).toEqual([]);
    expect((await post(other, `/voucher-templates/${tplId}/post`, { date: "2026-11-05" })).status).toBe(404);
  });
});
