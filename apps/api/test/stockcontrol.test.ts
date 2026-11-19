import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { randomUUID } from "node:crypto";
import { businessDate } from "@varchasv/domain";
import { testApp } from "./helpers.js";

process.env.ENABLE_STOCK_CLOSE_JOURNAL = "true";

let t: Awaited<ReturnType<typeof testApp>>;
let owner: string;
let other: string;
const id: Record<string, string> = {};
const today = businessDate();
const addDays = (n: number) => new Date(Date.parse(`${today}T00:00:00Z`) + n * 86_400_000).toISOString().slice(0, 10);

const get = (url: string, cookie = owner) => t.call(cookie, "GET", url);
const post = (url: string, body: unknown = {}, cookie = owner) => t.call(cookie, "POST", url, body);

/** Makes a person with exactly these permissions and returns their session and email. */
async function person(name: string, permissions: string[]) {
  const role = await post("/roles", { name: `Role ${name}`, permissions });
  expect(role.status).toBe(201);
  const email = `${name}-${t.run}@test.varchasv.in`;
  const inv = await post("/invitations", { email, roleId: role.body.id });
  const ok = await t.call("", "POST", "/invitations/accept", { token: inv.body.inviteUrl.split("/invite/")[1], name, password: "ledger-balanced-1" });
  return { cookie: ok.cookie as string, email };
}

const unit = new Map<string, string>();
const item = async (name: string, extra: Record<string, unknown> = {}, cookie = owner) => {
  if (!unit.has(cookie)) unit.set(cookie, ((await get("/inventory/setup", cookie)).body.uoms as { id: string; code: string }[]).find((u) => u.code === "PCS")!.id);
  const r = await post("/items", { name, uomId: unit.get(cookie), hsn: "6205", gstRate: "5", saleRate: "500", purchaseRate: "50", ...extra }, cookie);
  expect(r.status, JSON.stringify(r.body)).toBe(201);
  return r.body.id as string;
};
const receive = (itemId: string, qty: string, rate: string, date: string, extra: Record<string, unknown> = {}, cookie = owner, supplierId = id.supplier) =>
  post("/goods-receipts", { supplierId, date, lines: [{ itemId, qty, rate }], ...extra }, cookie);
const sell = (itemId: string, qty: string) => post("/sales-invoices", { customerId: id.cust, date: today, lines: [{ itemId, qty, rate: "500" }] });

beforeAll(async () => {
  t = await testApp();
  owner = (await t.signup("stockcontrol", { gstin: "27AAPFU0939F1ZV" })).cookie;
  other = (await t.signup("stockcontrol-other", { gstin: "27AAPFU0939F1ZV" })).cookie;
  const groups: { id: string; key: string }[] = (await get("/accounts/groups")).body;
  id.supplier = (await post("/accounts", { name: "Control Mills", groupId: groups.find((g) => g.key === "sundry_creditors")!.id, stateCode: "24" })).body.id;
  id.cust = (await post("/accounts", { name: "Control Retail", groupId: groups.find((g) => g.key === "sundry_debtors")!.id, stateCode: "27" })).body.id;
  const setup = (await get("/inventory/setup")).body;
  id.main = setup.warehouses[0].id;
});
afterAll(() => t.close());

describe("C21 the valuation method", () => {
  it("changes before any stock with a reason, writes it to the log and the audit trail, and needs the approve right", async () => {
    const noReason = await t.call(owner, "PATCH", "/inventory/valuation-method", { method: "average" });
    expect(noReason.status).toBe(400);
    expect(noReason.body.error).toBe("reason_required");
    const same = await t.call(owner, "PATCH", "/inventory/valuation-method", { method: "fifo" });
    expect(same.status).toBe(200);
    expect(same.body).toMatchObject({ method: "fifo", changed: false });   // a new business starts on FIFO
    const viewer = await person("valuation-viewer", ["inventory.view"]);
    expect((await t.call(viewer.cookie, "PATCH", "/inventory/valuation-method", { method: "average", reason: "Because I can" })).status).toBe(403);
    const changed = await t.call(owner, "PATCH", "/inventory/valuation-method", { method: "average", reason: "Accountant advised moving average" });
    expect(changed.status, JSON.stringify(changed.body)).toBe(200);
    expect(changed.body).toMatchObject({ method: "average", changed: true });
    expect((await get("/inventory/setup")).body.valuationMethod).toBe("average");
    const log = (await get("/inventory/valuation-method/log")).body;
    expect(log).toMatchObject([{ from: "fifo", to: "average", reason: "Accountant advised moving average" }]);
    const audited = ((await get("/audit-log?limit=50")).body as { entity: string; after: { valuationMethod?: string; reason?: string } | null }[]).find((e) => e.entity === "company" && e.after?.valuationMethod === "average");
    expect(audited?.after?.reason).toBe("Accountant advised moving average");
  });

  it("is locked once there is stock, and the refused change leaves no log row", async () => {
    const a = await item("Locked shirt");
    expect((await receive(a, "5", "50", "2026-09-01")).status).toBe(201);
    const refused = await t.call(owner, "PATCH", "/inventory/valuation-method", { method: "fifo", reason: "Changed my mind" });
    expect(refused.status).toBe(409);
    expect(refused.body.error).toBe("valuation_method_locked");
    expect((await get("/inventory/valuation-method/log")).body).toHaveLength(1);
    expect((await get("/inventory/setup")).body).toMatchObject({ valuationMethod: "average", valuationMethodLocked: true });
  });

  it("settles a receipt and a change that arrive together without ever changing the method under stock", async () => {
    const racer = (await t.signup("stockcontrol-race", { gstin: "27AAPFU0939F1ZV" })).cookie;
    const groups: { id: string; key: string }[] = (await get("/accounts/groups", racer)).body;
    const supplier = (await post("/accounts", { name: "Race Mills", groupId: groups.find((g) => g.key === "sundry_creditors")!.id, stateCode: "24" }, racer)).body.id;
    const a = await item("Race shirt", {}, racer);
    const [receipt, change] = await Promise.all([
      receive(a, "5", "50", "2026-09-01", {}, racer, supplier),
      t.call(racer, "PATCH", "/inventory/valuation-method", { method: "average", reason: "Racing the first receipt" }),
    ]);
    expect(receipt.status).toBe(201);
    expect([200, 409]).toContain(change.status);
    const after = (await get("/inventory/setup", racer)).body;
    expect(after.valuationMethod).toBe(change.status === 200 ? "average" : "fifo");
    if (change.status === 200) expect((await get("/inventory/valuation-method/log", racer)).body).toHaveLength(1);
    else expect((await get("/inventory/valuation-method/log", racer)).body).toHaveLength(0);
  });
});

describe("C22 the stock-to-ledger tie-out", () => {
  let c2: string;
  let supplier2: string;
  let itemId = "";
  let chargeId = "";

  it("refuses a close while an inward charge has no bill or voucher, unless the approver says to go on", async () => {
    c2 = (await t.signup("stockcontrol-close", { gstin: "27AAPFU0939F1ZV" })).cookie;
    const groups: { id: string; key: string }[] = (await get("/accounts/groups", c2)).body;
    supplier2 = (await post("/accounts", { name: "Close Mills", groupId: groups.find((g) => g.key === "sundry_creditors")!.id, stateCode: "24" }, c2)).body.id;
    itemId = await item("Close shirt", {}, c2);
    const r = await receive(itemId, "5", "100", today, { landedCharges: [{ description: "Inbound freight", sourceDocument: "FRT-CLOSE-1", grossAmount: "62.50", allocationBasis: "units" }] }, c2, supplier2);
    expect(r.status, JSON.stringify(r.body)).toBe(201);
    chargeId = (await get(`/goods-receipts/${r.body.id}`, c2)).body.landedCharges[0].id;
    const report = (await get(`/reports/stock-ledger-reconciliation?asOf=${today}`, c2)).body;
    expect(report.landedChargesWithoutBill).toMatchObject({ count: 1, total: "62.50", items: [{ sourceDocument: "FRT-CLOSE-1", netAmount: "62.50" }] });
    const refused = await post("/inventory/stock-ledger-reconciliations", { asOf: today, reason: "Month-end stock reviewed" }, c2);
    expect(refused.status).toBe(409);
    expect(refused.body.error).toBe("landed_charges_not_booked");
    const knowing = await post("/inventory/stock-ledger-reconciliations", { asOf: today, reason: "Month-end stock reviewed", acknowledgeUnlinked: true }, c2);
    expect(knowing.status, JSON.stringify(knowing.body)).toBe(200);
    expect(knowing.body.difference).toBe("562.50");
    const history = (await get(`/reports/stock-ledger-reconciliation?asOf=${today}`, c2)).body.recentReconciliations as { narration: string }[];
    expect(history[0]!.narration).toContain("1 landed charges, 62.50, without a bill");
  });

  it("links a charge to the voucher it was booked with, after which the close needs no say-so", async () => {
    const accounts = (await get("/accounts", c2)).body as { id: string; key: string | null }[];
    const freight = accounts.find((a) => a.key === "freight_inward")!.id;
    const voucher = await post("/vouchers", { type: "journal", date: today, narration: "Inward freight FRT-CLOSE-1", lines: [{ accountId: freight, debit: "62.50" }, { accountId: supplier2, credit: "62.50" }] }, c2);
    expect(voucher.status, JSON.stringify(voucher.body)).toBe(201);
    const link = (body: unknown, cookie = c2, charge = chargeId) => t.call(cookie, "PUT", `/goods-receipts/landed-charges/${charge}/link`, body);
    expect((await link({ billId: randomUUID(), voucherId: voucher.body.id })).body.error).toBe("link_one_document");
    expect((await link({ voucherId: randomUUID() })).body.error).toBe("unknown_voucher");
    expect((await link({ voucherId: voucher.body.id }, other)).status).toBe(404);
    const spare = await post("/vouchers", { type: "journal", date: today, narration: "Cancelled freight", lines: [{ accountId: freight, debit: "1.00" }, { accountId: supplier2, credit: "1.00" }] }, c2);
    expect((await post(`/vouchers/${spare.body.id}/cancel`, { reason: "Entered in error" }, c2)).status).toBe(200);
    expect((await link({ voucherId: spare.body.id })).body.error).toBe("voucher_cancelled");
    expect((await link({ voucherId: voucher.body.id })).status).toBe(200);
    expect((await get(`/reports/stock-ledger-reconciliation?asOf=${today}`, c2)).body.landedChargesWithoutBill).toMatchObject({ count: 0, total: "0.00" });
    const repeat = await post("/inventory/stock-ledger-reconciliations", { asOf: today, reason: "Month-end stock reviewed again" }, c2);
    expect(repeat.status, JSON.stringify(repeat.body)).toBe(200);
    expect(repeat.body).toMatchObject({ noChange: true });
  });

  it("shows a receipt dated before the close but entered after it as a change since the close", async () => {
    const late = await item("After close shirt", {}, c2);
    expect((await receive(late, "4", "25", addDays(-3), {}, c2, supplier2)).status).toBe(201);
    const items = (await get(`/reports/stock-ledger-reconciliation/items?asOf=${today}`, c2)).body;
    expect(items.since).toBe(today);
    const moved = items.rows.find((r: { item: string }) => r.item === "After close shirt");
    expect(moved).toMatchObject({ valueThen: "0.00", valueNow: "100.00", change: "100.00", flags: ["changed"] });
    expect(items.rows.find((r: { item: string }) => r.item === "Close shirt")).toBeUndefined();
    const total = (await get(`/reports/stock-ledger-reconciliation?asOf=${today}`, c2)).body;
    expect(items.explained).toBe(total.difference);
  });

  it("flags negative stock and stock with no value even when they did not move", async () => {
    const short = await item("Negative shirt", {}, c2);
    expect((await post("/sales-invoices", { customerId: (await post("/accounts", { name: "Neg Buyer", groupId: ((await get("/accounts/groups", c2)).body as { id: string; key: string }[]).find((g) => g.key === "sundry_debtors")!.id, stateCode: "27" }, c2)).body.id, date: today, lines: [{ itemId: short, qty: "2", rate: "500" }] }, c2)).status).toBe(201);
    const free = await item("Free stock shirt", {}, c2);
    expect((await receive(free, "3", "0", addDays(-1), {}, c2, supplier2)).status).toBe(201);
    const items = (await get(`/reports/stock-ledger-reconciliation/items?asOf=${today}`, c2)).body;
    expect(items.rows.find((r: { item: string }) => r.item === "Negative shirt").flags).toContain("negative_stock");
    expect(items.rows.find((r: { item: string }) => r.item === "Free stock shirt").flags).toContain("no_value");
  });

  it("is for the whole company only, and each business sees its own", async () => {
    const clerk = await person("scoped-tieout", ["inventory.view", "reports.view"]);
    const member = ((await get("/members")).body as { id: string; email: string }[]).find((m) => m.email === clerk.email)!;
    expect((await t.call(owner, "PATCH", `/members/${member.id}`, { warehouseScope: [id.main] })).status).toBe(200);
    for (const url of [`/reports/stock-ledger-reconciliation/items?asOf=${today}`, `/reports/restock-suggestions`, `/reports/lot-margins?from=2026-04-01&to=${today}`]) {
      expect((await get(url, clerk.cookie)).body.error, url).toBe("full_company_access_required");
    }
    expect((await get(`/reports/stock-ledger-reconciliation/items?asOf=${today}`, other)).body.rows).toHaveLength(0);
  });
});

describe("C45 what to reorder", () => {
  let r1 = "", r3 = "", r5 = "";

  it("orders enough for the cover period from what sold, less what is free and what is on order, and says why", async () => {
    r1 = await item("Restock fast", { leadTimeDays: 0 });
    r3 = await item("Restock on order");
    const r2 = await item("Restock still");
    const r4 = await item("Restock archived");
    r5 = await item("Restock level", { reorderLevel: "10" });
    for (const [a, qty] of [[r1, "100"], [r3, "100"], [r2, "100"], [r4, "100"], [r5, "5"]] as const) expect((await receive(a, qty, "50", "2026-09-20")).status).toBe(201);
    for (const a of [r1, r3, r4]) expect((await sell(a, "60")).status).toBe(201);
    expect((await post("/purchase-orders", { supplierId: id.supplier, date: today, expectedOn: addDays(10), lines: [{ itemId: r3, qty: "100", rate: "50" }] })).status).toBe(201);
    expect((await t.call(owner, "PATCH", `/items/${r4}`, { archived: true })).status).toBe(200);

    const res = await get("/reports/restock-suggestions?coverDays=30&windowDays=30");
    expect(res.status, JSON.stringify(res.body)).toBe(200);
    const names = res.body.rows.map((r: { name: string }) => r.name);
    expect(names).toContain("Restock fast");
    expect(names).not.toContain("Restock on order");
    expect(names).not.toContain("Restock still");
    expect(names).not.toContain("Restock archived");
    const fast = res.body.rows.find((r: { name: string }) => r.name === "Restock fast");
    expect(fast).toMatchObject({ onHand: "40.0000", soldInWindow: "60.0000", perDay: "2.00", qty: "20", reasonCode: "velocity", unitCost: "50.0000", cashNeeded: "1000.00", supplier: "Control Mills" });
    expect(fast.reason).toContain("Sells about 2.00 a day");
    const level = res.body.rows.find((r: { name: string }) => r.name === "Restock level");
    expect(level).toMatchObject({ qty: "15", reasonCode: "reorder_level", cashNeeded: "750.00" });
    expect(Number(res.body.totalCash)).toBeCloseTo(res.body.rows.reduce((s: number, r: { cashNeeded: string }) => s + Number(r.cashNeeded), 0), 2);
    expect(res.body.bySupplier.find((s: { supplier: string }) => s.supplier === "Control Mills")).toMatchObject({ lines: 2, cash: "1750.00" });
  });

  it("sets aside what orders have reserved and lets the cover days change the answer", async () => {
    const longer = await get("/reports/restock-suggestions?coverDays=60&windowDays=30");
    expect(longer.body.rows.find((r: { name: string }) => r.name === "Restock fast").qty).toBe("80");
    const shorter = await get("/reports/restock-suggestions?coverDays=10&windowDays=30");
    expect(shorter.body.rows.find((r: { name: string }) => r.name === "Restock fast")).toBeUndefined();
  });

  it("refuses silly windows and shows each business only its own items", async () => {
    expect((await get("/reports/restock-suggestions?coverDays=0")).status).toBe(400);
    expect((await get("/reports/restock-suggestions?windowDays=3")).status).toBe(400);
    const theirs = await get("/reports/restock-suggestions", other);
    expect(theirs.body.rows).toHaveLength(0);
    expect(theirs.body.totalCash).toBe("0.00");
    void r1; void r5;
  });
});
