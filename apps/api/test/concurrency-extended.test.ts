import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { businessDate } from "@varchasv/domain";
import { SIMULATOR_OTP } from "../src/integrations/gsp.js";
import { testApp } from "./helpers.js";

// Phase 1 exhaustive-concurrency extension: real parallel races against the lock-bearing mutation families that the high-risk
// matrix (concurrency-sweep / -highrisk / -bank-approve) did not yet cover. Each fires simultaneous requests with Promise.all
// against the real database and asserts (a) no request 5xx's and (b) the guarded source is never over-consumed or double-posted.
// The families here are: a serial-tracked unit (conservation of one physical piece), a GST return period (filed once / one ARN),
// a payroll run finalize (finalized once, loan recovered once), and an approval memo (goods-out billed at most once).

let t: Awaited<ReturnType<typeof testApp>>;
const today = businessDate();
const ok2xx = (s: number) => s >= 200 && s < 300;
const no5xx = (rs: { status: number }[]) => expect(rs.every((r) => r.status < 500), `no request 5xx'd (${rs.map((r) => r.status).join(",")})`).toBe(true);

beforeAll(async () => {
  t = await testApp();
});
afterAll(() => t.close());

describe("race: a serial-tracked unit is sold to exactly one bill", () => {
  const id: Record<string, string> = {};
  let c = "";
  beforeAll(async () => {
    c = (await t.signup("ccserial", { gstin: "27AAPFU0939F1ZV" })).cookie as string;
    const get = async (url: string) => (await t.call(c, "GET", url)).body;
    const post = (url: string, body: unknown) => t.call(c, "POST", url, body);
    const groups: { id: string; key: string }[] = await get("/accounts/groups");
    id.sup = (await post("/accounts", { name: "Phone Distributor", groupId: groups.find((g) => g.key === "sundry_creditors")!.id, stateCode: "27" })).body.id;
    const setup = await get("/inventory/setup");
    id.main = setup.warehouses[0].id;
    id.phone = (await post("/items", { name: "Phone R", uomId: setup.uoms[0].id, gstRate: "18", saleRate: "12000", purchaseRate: "9000", mrp: "12000" })).body.id;
    await t.call(c, "PUT", "/pos/settings", { pricesIncludeTax: true });
    await t.call(c, "PUT", `/items/${id.phone}/track-serials`, { value: true });
    expect((await post("/goods-receipts", { supplierId: id.sup, date: today, lines: [{ itemId: id.phone, qty: "1", rate: "9000", serials: ["SN-RACE-1"] }] })).status).toBe(201);
    id.till = (await post("/pos/terminals", { name: "Counter", warehouseId: id.main })).body.id;
    await post("/pos/sessions", { terminalId: id.till, openingCash: "0" });
  });

  it("two simultaneous bills for the same serial: one sells, the other is refused, the piece ends sold once", async () => {
    const sell = () => t.call(c, "POST", "/pos/bills", { terminalId: id.till, lines: [{ itemId: id.phone, qty: "1", serials: ["SN-RACE-1"] }], payments: [{ mode: "cash", amount: "12000" }] });
    const rs = await Promise.all([sell(), sell()]);
    no5xx(rs);
    expect(rs.filter((r) => ok2xx(r.status)).length, "exactly one bill takes the piece").toBe(1);
    const refused = rs.find((r) => !ok2xx(r.status))!;
    expect(refused.body.error).toBe("serial_not_in_stock");
    const look = (await t.call(c, "GET", "/serials/lookup?serial=SN-RACE-1")).body;
    expect(look[0].status, "piece is sold").toBe("sold");
    expect(look[0].soldBill, "sold against exactly one bill").toEqual(expect.any(String));
  });
});

describe("race: a GST return period is filed exactly once", () => {
  let c = "";
  const period = { returnType: "GSTR3B", period: "092026" };
  beforeAll(async () => {
    c = (await t.signup("ccgstfile", { gstin: "27AAPFU0939F1ZV" })).cookie as string;
    expect((await t.call(c, "POST", "/gst/portal/otp", { username: "seller.gst" })).status).toBe(200);
    expect((await t.call(c, "POST", "/gst/portal/connect", { username: "seller.gst", otp: SIMULATOR_OTP })).status).toBe(200);
    expect((await t.call(c, "POST", "/gst/filings/upload", period)).body).toMatchObject({ status: "uploaded" });
    expect((await t.call(c, "POST", "/gst/filings/otp", period)).status).toBe(200);
  });

  it("two simultaneous file calls: one files with an ARN, the other sees it already filed", async () => {
    const file = () => t.call(c, "POST", "/gst/filings/file", { ...period, otp: SIMULATOR_OTP });
    const rs = await Promise.all([file(), file()]);
    no5xx(rs);
    const filed = rs.filter((r) => r.body?.status === "filed");
    expect(filed.length, "exactly one file succeeds").toBe(1);
    expect(filed[0]!.body.arn, "one ARN issued").toMatch(/^AA27/);
    const other = rs.find((r) => r.body?.status !== "filed")!;
    expect(other.body.error).toBe("return_already_filed");
    const list = (await t.call(c, "GET", "/gst/filings")).body as { returnType: string; status: string }[];
    expect(list.filter((f) => f.returnType === "GSTR3B" && f.status === "filed").length, "the period is filed once in the register").toBe(1);
  });
});

describe("race: a payroll run is finalized once and the loan recovered once", () => {
  let c = "";
  const id: Record<string, string> = {};
  let runId = "";
  const num = (v: unknown) => Number(v ?? 0);
  beforeAll(async () => {
    c = (await t.signup("ccpayroll", { gstin: "27AAPFU0939F1ZV" })).cookie as string;
    const get = async (url: string) => (await t.call(c, "GET", url)).body;
    const post = (url: string, body: unknown) => t.call(c, "POST", url, body);
    for (const a of (await get("/accounts")) as { id: string; key: string | null }[]) if (a.key) id[a.key] = a.id;
    id.emp = (await post("/employees", {
      name: "Race Worker", gender: "male", joinedOn: "2026-04-01", workState: "27", pan: "abcpk1234f",
      components: [{ code: "basic", name: "Basic", monthly: "20000", pfWage: true }, { code: "SPECIAL", name: "Special", monthly: "10000" }],
    })).body.id;
    id.loan = (await post(`/employees/${id.emp}/loans`, { kind: "advance", date: "2026-09-01", amount: "5000", instalment: "1000", startPeriod: "2026-09", accountId: id.cash })).body.id;
    runId = (await post("/payroll-runs", { period: "2026-09" })).body.id;
  });

  it("two simultaneous finalize calls: one finalizes, the other is refused, loan recovered exactly one instalment", async () => {
    const fin = () => t.call(c, "POST", `/payroll-runs/${runId}/finalize`, {});
    const rs = await Promise.all([fin(), fin()]);
    no5xx(rs);
    expect(rs.filter((r) => r.body?.status === "finalized").length, "exactly one finalize wins").toBe(1);
    const refused = rs.find((r) => r.body?.status !== "finalized")!;
    expect(refused.status >= 400 && refused.status < 500, `second finalize refused (${refused.status})`).toBe(true);
    const loans = (await t.call(c, "GET", `/employees/${id.emp}/loans`)).body as { id: string; recovered: string }[];
    expect(num(loans.find((l) => l.id === id.loan)!.recovered), "exactly one 1,000 instalment recovered, not two").toBeCloseTo(1000, 2);
    const run = (await t.call(c, "GET", `/payroll-runs/${runId}`)).body;
    expect(run.status, "run finalized once").toBe("finalized");
  });
});

describe("race: an approval memo never bills more pieces than were taken out", () => {
  let c = "";
  const id: Record<string, string> = {};
  beforeAll(async () => {
    c = (await t.signup("ccmemo", { gstin: "27AAPFU0939F1ZV" })).cookie as string;
    const get = async (url: string) => (await t.call(c, "GET", url)).body;
    const post = (url: string, body: unknown) => t.call(c, "POST", url, body);
    const setup = await get("/inventory/setup");
    id.store = setup.warehouses[0].id;
    id.shirt = (await post("/items", { name: "Memo Race Shirt", uomId: setup.uoms[0].id, gstRate: "5", saleRate: "1000", purchaseRate: "400", mrp: "1000" })).body.id;
    await post("/stock-journals", { kind: "opening", lines: [{ itemId: id.shirt, warehouseId: id.store, qty: "50", rate: "400" }] });
    await t.call(c, "PUT", "/pos/settings", { pricesIncludeTax: true });
    id.till = (await post("/pos/terminals", { name: "Counter", warehouseId: id.store })).body.id;
    await post("/pos/sessions", { terminalId: id.till, openingCash: "0" });
    id.memo = (await post("/approval-memos", { warehouseId: id.store, date: today, customerName: "Kavita", customerPhone: "9822211100", dueBack: today, lines: [{ itemId: id.shirt, qty: "5" }] })).body.memo.id;
  });

  it("two simultaneous bills of 3 against a 5-piece memo: the memo contributes at most its 5 pieces", async () => {
    const bill = () => t.call(c, "POST", "/pos/bills", { terminalId: id.till, memoId: id.memo, lines: [{ itemId: id.shirt, qty: "3" }], payments: [{ mode: "cash", amount: "3000" }] });
    const rs = await Promise.all([bill(), bill()]);
    no5xx(rs);
    const memo = (await t.call(c, "GET", `/approval-memos/${id.memo}`)).body;
    const line = memo.lines[0];
    expect(Number(line.billedQty), "memo never bills more than the 5 pieces taken out").toBeLessThanOrEqual(5);
    expect(Number(line.billedQty) + Number(line.returnedQty), "pieces out are conserved (billed + returned <= taken)").toBeLessThanOrEqual(Number(line.qty));
  });
});
