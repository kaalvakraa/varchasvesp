import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { businessDate } from "@varchasv/domain";
import { testApp } from "./helpers.js";

// Rule 42 wiring (CA review Q26): the ITC split is supplied; exempt (E) and total (F) turnover are read from the
// period's outward supplies (so they tie to GSTR-3B 3.1), and the reversal is the statutory formula.
let t: Awaited<ReturnType<typeof testApp>>;
let c: string;
const id: Record<string, string> = {};
const YM = businessDate().slice(0, 7);
const FP = `${YM.slice(5, 7)}${YM.slice(0, 4)}`;
const D1 = `${YM}-01`;
const post = (url: string, body: unknown = {}) => t.call(c, "POST", url, body);

beforeAll(async () => {
  t = await testApp();
  c = (await t.signup("rule42", { gstin: "27AAPFU0939F1ZV" })).cookie;
  const groups: { id: string; key: string }[] = (await t.call(c, "GET", "/accounts/groups")).body;
  id.cust = (await post("/accounts", { name: "Buyer", groupId: groups.find((g) => g.key === "sundry_debtors")!.id, stateCode: "27" })).body.id;
  const setup = (await t.call(c, "GET", "/inventory/setup")).body;
  id.main = setup.warehouses[0].id;
  const pcs = setup.uoms.find((u: { code: string }) => u.code === "PCS").id;
  id.shirt = (await post("/items", { name: "Taxable shirt", hsn: "6105", gstRate: "5", gstTreatment: "taxable", uomId: pcs, saleRate: "1000" })).body.id;
  id.exempt = (await post("/items", { name: "Exempt goods", hsn: "0701", gstRate: "0", gstTreatment: "exempt", uomId: pcs, saleRate: "2000" })).body.id;
  await post("/stock-journals", { kind: "opening", lines: [id.shirt, id.exempt].map((itemId) => ({ itemId, warehouseId: id.main, qty: "50", rate: "100" })) });
  // Taxable 10,000 + exempt 4,000 in the period -> F = 14,000, E = 4,000.
  await post("/sales-invoices", { customerId: id.cust, date: D1, lines: [{ itemId: id.shirt, qty: "10", rate: "1000" }, { itemId: id.exempt, qty: "2", rate: "2000" }] });
});
afterAll(() => t.close());

describe("Rule 42 common-credit reversal working", () => {
  it("reads E and F from the period's supplies and applies the statutory formula", async () => {
    const r = (await post("/gst/rule42", { period: FP, totalItc: "18000", nonBusinessExclusive: "0", exemptExclusive: "0", blocked: "0", taxableExclusive: "0" })).body;
    expect(r.exemptTurnover, "nil+exempt+non-GST turnover from the books").toBe("4000.00");
    expect(r.totalTurnover, "taxable + zero-rated + exempt").toBe("14000.00");
    expect(r.commonCredit, "C2 = T - T1 - T2 - T3 - T4").toBe("18000.00");
    // D1 = (4000 / 14000) x 18000 = 5142.86; no non-business use so reversal = D1.
    expect(r.reversal).toBe("5142.86");
    expect(r.ratioPeriod).toBe(FP);
  });

  // Proviso to Rule 42(1)(d) and Rule 43(1)(g): a period with no turnover takes E/F from the last earlier period that had turnover.
  // Worked example: next month has no sales; T = 9,000 of common credit, so D1 = (4,000 / 14,000) x 9,000 = 2,571.43 (it was 0.00 before).
  it("takes E/F from the last period with turnover when the period has none", async () => {
    const m = Number(FP.slice(0, 2)), y = Number(FP.slice(2));
    const next = m === 12 ? `01${y + 1}` : `${String(m + 1).padStart(2, "0")}${y}`;
    const r = (await post("/gst/rule42", { period: next, totalItc: "9000", nonBusinessExclusive: "0", exemptExclusive: "0", blocked: "0", taxableExclusive: "0" })).body;
    expect(r.ratioPeriod).toBe(FP);
    expect([r.exemptTurnover, r.totalTurnover, r.reversal]).toEqual(["4000.00", "14000.00", "2571.43"]);
    // Rule 43: Tc 60,000 -> Tm 1,000 a month; Te = 4,000 / 14,000 x 1,000 = 285.71.
    const c43 = (await post("/gst/rule43", { period: next, commonCapitalItc: "60000" })).body;
    expect([c43.ratioPeriod, c43.monthlyCredit, c43.reversal]).toEqual([FP, "1000.00", "285.71"]);
  });
});
