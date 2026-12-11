import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { businessDate } from "@varchasv/domain";
import { testApp } from "./helpers.js";

let t: Awaited<ReturnType<typeof testApp>>;
let c: string;
let other: string;
const id: Record<string, string> = {};
const today = businessDate();
const FROM = "2026-04-01";

const get = async (url: string, cookie = c) => (await t.call(cookie, "GET", url)).body;
const post = (url: string, body: unknown = {}, cookie = c) => t.call(cookie, "POST", url, body);

/** Makes a person with exactly these permissions and returns their session. */
async function person(name: string, permissions: string[]) {
  const role = await post("/roles", { name: `Role ${name}`, permissions });
  expect(role.status).toBe(201);
  const inv = await post("/invitations", { email: `${name}-${t.run}@test.varchasv.in`, roleId: role.body.id });
  const ok = await t.call("", "POST", "/invitations/accept", { token: inv.body.inviteUrl.split("/invite/")[1], name, password: "ledger-balanced-1" });
  return ok.cookie as string;
}

let pcs = "";
const item = async (name: string, extra: Record<string, unknown> = {}) => {
  const r = await post("/items", { name, uomId: pcs, hsn: "6205", gstRate: "5", saleRate: "500", purchaseRate: "100", ...extra });
  expect(r.status, JSON.stringify(r.body)).toBe(201);
  return r.body.id as string;
};
const receive = (itemId: string, qty: string, rate: string, date: string, extra: Record<string, unknown> = {}, line: Record<string, unknown> = {}) =>
  post("/goods-receipts", { supplierId: id.supplier, date, lines: [{ itemId, qty, rate, ...line }], ...extra });
const lots = async (itemId: string, cookie = c) => (await get(`/reports/lot-margins?from=${FROM}&to=${today}&itemId=${itemId}&pageSize=100`, cookie)).rows as {
  receipt: string | null; batchNo: string | null; warehouse: string; qtyReceived: string; unitCost: string; landedTotal: string; totalCost: string; qtyRemaining: string; soldQty: string; costOfSold: string; revenue: string;
}[];
const profit = async (costing: string, cookie = c) => get(`/reports/profitability?from=${FROM}&to=${today}&by=item&costing=${costing}`, cookie);
const row = (r: { rows: { name: string }[] }, name: string) => r.rows.find((x) => x.name === name)!;

beforeAll(async () => {
  t = await testApp();
  c = (await t.signup("landedlots", { gstin: "27AAPFU0939F1ZV" })).cookie;
  // C24 compares lot cost with FIFO cost of goods; a new business starts on moving average (CA-009), so this one chooses FIFO before any stock.
  expect((await t.call(c, "PATCH", "/inventory/valuation-method", { method: "fifo", reason: "Testing FIFO lot costing" })).status).toBe(200);
  other = (await t.signup("landedlots-other", { gstin: "27AAPFU0939F1ZV" })).cookie;
  const groups: { id: string; key: string }[] = await get("/accounts/groups");
  id.supplier = (await post("/accounts", { name: "Lot Mills", groupId: groups.find((g) => g.key === "sundry_creditors")!.id, stateCode: "24" })).body.id;
  id.cust = (await post("/accounts", { name: "Lot Retail", groupId: groups.find((g) => g.key === "sundry_debtors")!.id, stateCode: "27" })).body.id;
  const setup = await get("/inventory/setup");
  id.main = setup.warehouses[0].id;
  pcs = setup.uoms.find((u: { code: string }) => u.code === "PCS").id;
});
afterAll(() => t.close());

describe("C23 landed charges are split by the server, exact to the paisa", () => {
  it("splits by weight from the item master, and refuses a typed split that differs", async () => {
    const a = await item("Weight shirt", { weightG: "200" });
    const b = await item("Weight trouser", { weightG: "600" });
    const base = {
      supplierId: id.supplier, date: "2026-09-01", lines: [{ itemId: a, qty: "10", rate: "50" }, { itemId: b, qty: "5", rate: "80" }],
    };
    const charge = { description: "Inbound freight", sourceDocument: "FRT-W-1", grossAmount: "118", recoverableGst: "18", allocationBasis: "weight" };
    const differs = await post("/goods-receipts", { ...base, landedCharges: [{ ...charge, allocations: [{ lineIndex: 0, amount: "50" }, { lineIndex: 1, amount: "50" }] }] });
    expect(differs.status).toBe(400);
    expect(differs.body.error).toBe("landed_cost_allocation_differs");
    const typed = await post("/goods-receipts", { ...base, landedCharges: [{ ...charge, allocations: [{ lineIndex: 0, amount: "40" }, { lineIndex: 1, amount: "60" }] }] });
    expect(typed.status, JSON.stringify(typed.body)).toBe(201);
    const worked = await post("/goods-receipts", { ...base, date: "2026-09-02", landedCharges: [charge] });
    expect(worked.status, JSON.stringify(worked.body)).toBe(201);
    const saved = await get(`/goods-receipts/${worked.body.id}`);
    expect(saved.landedCharges[0].allocations.map((x: { allocatedAmount: string }) => x.allocatedAmount)).toEqual(["40.00", "60.00"]);
    expect(saved.lines.map((l: { landedTotal: string }) => l.landedTotal)).toEqual(["40.00", "60.00"]);
    expect(saved.lines.map((l: { landedCostPerUnit: string }) => l.landedCostPerUnit)).toEqual(["4.0000", "12.0000"]);
  });

  it("needs weight on the items when the basis is weight, and volume when it is volume", async () => {
    const plain = await item("No weight shirt");
    const r = await receive(plain, "4", "10", "2026-09-03", { landedCharges: [{ description: "Freight", sourceDocument: "F1", grossAmount: "20", allocationBasis: "weight" }] });
    expect(r.status).toBe(400);
    expect(r.body.error).toBe("landed_cost_weight_missing");
    const v = await receive(plain, "4", "10", "2026-09-03", { landedCharges: [{ description: "Freight", sourceDocument: "F1", grossAmount: "20", allocationBasis: "volume" }] });
    expect(v.body.error).toBe("landed_cost_volume_missing");
  });

  it("direct puts the whole charge on the one line named", async () => {
    const a = await item("Direct A"), b = await item("Direct B");
    const lines = [{ itemId: a, qty: "2", rate: "10" }, { itemId: b, qty: "3", rate: "10" }];
    const charge = { description: "Loading", sourceDocument: "L1", grossAmount: "30", allocationBasis: "direct" };
    expect((await post("/goods-receipts", { supplierId: id.supplier, date: "2026-09-04", lines, landedCharges: [charge] })).body.error).toBe("landed_cost_allocation_required");
    expect((await post("/goods-receipts", { supplierId: id.supplier, date: "2026-09-04", lines, landedCharges: [{ ...charge, allocations: [{ lineIndex: 0, amount: "10" }, { lineIndex: 1, amount: "20" }] }] })).body.error).toBe("landed_cost_direct_single_line");
    const ok = await post("/goods-receipts", { supplierId: id.supplier, date: "2026-09-04", lines, landedCharges: [{ ...charge, allocations: [{ lineIndex: 1, amount: "30" }] }] });
    expect(ok.status, JSON.stringify(ok.body)).toBe(201);
    expect((await get(`/goods-receipts/${ok.body.id}`)).lines.map((l: { landedTotal: string }) => l.landedTotal)).toEqual(["0.00", "30.00"]);
  });

  it("refuses a zero net charge, GST above the gross, and typed costs mixed with charges", async () => {
    const a = await item("Amount shirt");
    const charge = { description: "Freight", sourceDocument: "A1", allocationBasis: "units" };
    expect((await receive(a, "2", "10", "2026-09-05", { landedCharges: [{ ...charge, grossAmount: "10", recoverableGst: "10" }] })).body.error).toBe("landed_cost_amount_invalid");
    expect((await receive(a, "2", "10", "2026-09-05", { landedCharges: [{ ...charge, grossAmount: "10", recoverableGst: "20" }] })).body.error).toBe("landed_cost_amount_invalid");
    expect((await receive(a, "2", "10", "2026-09-05", { landedCharges: [{ ...charge, grossAmount: "0" }] })).body.error).toBe("landed_cost_amount_invalid");
    const mixed = await receive(a, "2", "10", "2026-09-05", { landedCharges: [{ ...charge, grossAmount: "10" }] }, { landedCostPerUnit: "1", landedCostNote: "typed freight" });
    expect(mixed.body.error).toBe("landed_cost_method_conflict");
  });

  it("shares a charge over the pieces on hold too, not just the accepted ones", async () => {
    const a = await item("Hold share A"), b = await item("Hold share B");
    const r = await post("/goods-receipts", {
      supplierId: id.supplier, date: "2026-09-06",
      lines: [{ itemId: a, qty: "4", hold: "6", rate: "10" }, { itemId: b, qty: "10", rate: "10" }],
      landedCharges: [{ description: "Freight", sourceDocument: "H1", grossAmount: "100", allocationBasis: "units" }],
    });
    expect(r.status, JSON.stringify(r.body)).toBe(201);
    const saved = await get(`/goods-receipts/${r.body.id}`);
    expect(saved.lines.map((l: { landedTotal: string; landedCostPerUnit: string }) => [l.landedTotal, l.landedCostPerUnit])).toEqual([["50.00", "5.0000"], ["50.00", "5.0000"]]);
  });

  it("ties the lots on a line to the charge to the paisa, even when a pro-rata split does not divide evenly", async () => {
    const a = await item("Tie shirt");
    const r = await post("/goods-receipts", {
      supplierId: id.supplier, date: "2026-09-07", lines: [{ itemId: a, qty: "3", hold: "2", rate: "100" }],
      landedCharges: [{ description: "Freight", sourceDocument: "T1", grossAmount: "100.01", allocationBasis: "direct", allocations: [{ lineIndex: 0, amount: "100.01" }] }],
    });
    expect(r.status, JSON.stringify(r.body)).toBe(201);
    const found = await lots(a);
    expect(found).toHaveLength(2);
    expect(found.reduce((s, l) => s + Math.round(Number(l.landedTotal) * 100), 0), JSON.stringify(found.map((l) => [l.warehouse, l.qtyReceived, l.landedTotal, l.totalCost]))).toBe(10001);
    const stockLot = found.find((l) => l.warehouse !== "Quality hold")!;
    expect(stockLot.landedTotal).toBe("60.01");
    expect(stockLot.totalCost).toBe("360.01");
  });

  it("adds a late freight bill to a posted receipt: stock value, lots and the receipt all move", async () => {
    const a = await item("Late freight shirt");
    const r = await receive(a, "10", "100", "2026-09-08");
    const body = { landedCharges: [{ description: "Late freight", sourceDocument: "LATE-1", grossAmount: "50", allocationBasis: "direct", allocations: [{ lineIndex: 0, amount: "50" }] }] };
    const late = await post(`/goods-receipts/${r.body.id}/landed-charges`, body);
    expect(late.status, JSON.stringify(late.body)).toBe(201);
    expect(late.body).toMatchObject({ charged: "50.00", revalued: "50.00", notInStock: "0.00" });
    const stock = ((await get("/reports/stock-summary?asOf=2026-12-31")).rows as { itemId: string; value: string; rate: string }[]).find((x) => x.itemId === a);
    expect(stock).toMatchObject({ value: "1050.00", rate: "105.00" });
    const saved = await get(`/goods-receipts/${r.body.id}`);
    expect(saved.landedCharges[0]).toMatchObject({ addedLate: true, netAmount: "50.00" });
    expect(saved.lines[0]).toMatchObject({ landedTotal: "50.00", landedCostPerUnit: "5.0000" });
    const found = await lots(a);
    expect(found.filter((l) => Number(l.qtyRemaining) > 0)).toMatchObject([{ qtyReceived: "10.0000", unitCost: "105.0000", totalCost: "1050.00", receipt: saved.number }]);
  });

  it("refuses late charges on a cancelled receipt, on a receipt costed per piece, from someone without purchase rights, and across businesses", async () => {
    const a = await item("Late refused shirt");
    const cancelled = await receive(a, "2", "10", "2026-09-09");
    expect((await post(`/goods-receipts/${cancelled.body.id}/cancel`, { reason: "Entered twice" })).status).toBe(200);
    const body = { landedCharges: [{ description: "Late freight", sourceDocument: "L2", grossAmount: "20", allocationBasis: "units" }] };
    expect((await post(`/goods-receipts/${cancelled.body.id}/landed-charges`, body)).body.error).toBe("already_cancelled");
    const manual = await receive(a, "2", "10", "2026-09-09", {}, { landedCostPerUnit: "2", landedCostNote: "typed per piece" });
    expect((await post(`/goods-receipts/${manual.body.id}/landed-charges`, body)).body.error).toBe("landed_cost_method_conflict");
    const fresh = await receive(a, "2", "10", "2026-09-10");
    const viewer = await person("viewer-late", ["purchase.view"]);
    expect((await post(`/goods-receipts/${fresh.body.id}/landed-charges`, body, viewer)).status).toBe(403);
    expect((await post(`/goods-receipts/${fresh.body.id}/landed-charges`, body, other)).status).toBe(404);
  });

  it("takes a cancelled receipt's charges and lots out of the reports", async () => {
    const a = await item("Cancel charge shirt");
    const before = (await get(`/reports/stock-ledger-reconciliation?asOf=${today}`)).landedChargesWithoutBill.count as number;
    const r = await receive(a, "5", "10", "2026-09-11", { landedCharges: [{ description: "Freight", sourceDocument: "C1", grossAmount: "25", allocationBasis: "units" }] });
    expect(r.status).toBe(201);
    expect((await get(`/reports/stock-ledger-reconciliation?asOf=${today}`)).landedChargesWithoutBill.count).toBe(before + 1);
    expect(await lots(a)).toHaveLength(1);
    expect((await post(`/goods-receipts/${r.body.id}/cancel`, { reason: "Wrong supplier" })).status).toBe(200);
    expect((await get(`/reports/stock-ledger-reconciliation?asOf=${today}`)).landedChargesWithoutBill.count).toBe(before);
    expect(await lots(a)).toHaveLength(0);
  });
});

describe("C24 lots feed the margin", () => {
  it("costs a sale from the oldest lot, which is how FIFO costs it, so the actual cost and the lot cost agree", async () => {
    const a = await item("Fifo shirt");
    await receive(a, "10", "100", "2026-09-01");
    await receive(a, "10", "200", "2026-09-15");
    expect((await post("/sales-invoices", { customerId: id.cust, date: today, lines: [{ itemId: a, qty: "10", rate: "500" }] })).status).toBe(201);
    expect(row(await profit("actual"), "Fifo shirt")).toMatchObject({ costOfGoods: "1000.00" });   // FIFO is the default; the moving average would blend to 1500
    const byLot = row(await profit("lot"), "Fifo shirt");
    expect(byLot).toMatchObject({ costOfGoods: "1000.00", cogsActual: "1000.00", cogsEstimated: "0.00" });
    const found = await lots(a);
    expect(found.map((l) => [l.unitCost, l.soldQty, l.qtyRemaining])).toEqual([["200.0000", "0.0000", "10.0000"], ["100.0000", "10.0000", "0.0000"]]);
    expect(found.find((l) => Number(l.soldQty) > 0)).toMatchObject({ costOfSold: "1000.00", revenue: "5000.00" });
  });

  it("takes from the batch the sale names", async () => {
    const a = await item("Batch shirt", { trackBatches: true });
    await receive(a, "5", "10", "2026-09-01", {}, { batchNo: "A" });
    await receive(a, "5", "20", "2026-09-02", {}, { batchNo: "B" });
    const inv = await post("/sales-invoices", { customerId: id.cust, date: today, lines: [{ itemId: a, qty: "3", rate: "100", batchNo: "B" }] });
    expect(inv.status, JSON.stringify(inv.body)).toBe(201);
    const found = await lots(a);
    expect(found.find((l) => l.batchNo === "B")).toMatchObject({ soldQty: "3.0000", costOfSold: "60.00", qtyRemaining: "2.0000" });
    expect(found.find((l) => l.batchNo === "A")).toMatchObject({ soldQty: "0.0000", qtyRemaining: "5.0000" });
  });

  it("puts a return back at what the sale cost, not at today's cost", async () => {
    const a = await item("Return shirt");
    await receive(a, "10", "100", "2026-09-01");
    await receive(a, "10", "300", "2026-09-10");
    const inv = await post("/sales-invoices", { customerId: id.cust, date: today, lines: [{ itemId: a, qty: "4", rate: "500" }] });
    const line = (await get(`/sales-invoices/${inv.body.id}`)).lines[0];
    expect((await post("/credit-notes", { invoiceId: inv.body.id, date: today, reason: "Returned", lines: [{ invoiceLineId: line.id, qty: "2" }] })).status).toBe(201);
    const found = await lots(a);
    const returned = found.find((l) => l.receipt === null)!;
    expect(returned).toMatchObject({ qtyReceived: "2.0000", unitCost: "100.0000", totalCost: "200.00" });
  });

  it("carries a lot's cost across a transfer between stores", async () => {
    const a = await item("Transfer shirt");
    const store = (await post("/warehouses", { name: "Lot Store B" })).body.id as string;
    await receive(a, "10", "100", "2026-09-01");
    const moved = await post("/stock-journals", { kind: "transfer", date: "2026-09-05", lines: [{ itemId: a, warehouseId: id.main, toWarehouseId: store, qty: "4" }] });
    expect(moved.status, JSON.stringify(moved.body)).toBe(201);
    const found = await lots(a);
    expect(found.map((l) => [l.warehouse, l.qtyReceived, l.unitCost, l.qtyRemaining]).sort()).toEqual([["Lot Store B", "4.0000", "100.0000", "4.0000"], ["Main store", "10.0000", "100.0000", "6.0000"]]);
  });

  it("re-draws the lots when a receipt is back-dated behind a sale already made", async () => {
    const a = await item("Backdate shirt");
    await receive(a, "10", "200", "2026-09-15");
    expect((await post("/sales-invoices", { customerId: id.cust, date: today, lines: [{ itemId: a, qty: "10", rate: "500" }] })).status).toBe(201);
    expect(row(await profit("lot"), "Backdate shirt").costOfGoods).toBe("2000.00");
    await receive(a, "10", "100", "2026-09-01");
    expect(row(await profit("lot"), "Backdate shirt").costOfGoods).toBe("1000.00");
  });

  it("does not count a sale from a zero-cost lot as costed", async () => {
    const a = await item("Free sample shirt", { purchaseRate: "80" });
    await receive(a, "5", "0", "2026-09-01");
    expect((await post("/sales-invoices", { customerId: id.cust, date: today, lines: [{ itemId: a, qty: "2", rate: "500" }] })).status).toBe(201);
    for (const costing of ["actual", "lot"]) {
      const r = await profit(costing);
      expect(row(r, "Free sample shirt")).toMatchObject({ costCoverage: 0, cogsActual: "0.00", cogsEstimated: "160.00" });
    }
  });

  it("marks stock that went out before it came in, and covers it from the next receipt", async () => {
    const a = await item("Short shirt");
    await receive(a, "2", "100", "2026-09-01");
    const inv = await post("/sales-invoices", { customerId: id.cust, date: today, lines: [{ itemId: a, qty: "5", rate: "500" }] });
    expect(inv.status, JSON.stringify(inv.body)).toBe(201);
    expect((await get(`/reports/lot-margins?from=${FROM}&to=${today}`)).uncostedQty).toBe("3.0000");
    await receive(a, "10", "120", "2026-09-20");
    const found = await lots(a);
    expect(found.find((l) => l.unitCost === "120.0000")).toMatchObject({ soldQty: "3.0000", costOfSold: "360.00", qtyRemaining: "7.0000" });
  });

  it("pages the lot report and keeps one business's lots from another", async () => {
    const page = await get(`/reports/lot-margins?from=${FROM}&to=${today}&page=1&pageSize=2`);
    expect(page.rows).toHaveLength(2);
    expect(page.total).toBeGreaterThan(2);
    const empty = await get(`/reports/lot-margins?from=${FROM}&to=${today}`, other);
    expect(empty.total).toBe(0);
    expect((await t.call(c, "GET", `/reports/lot-margins?from=${today}&to=${FROM}`)).status).toBe(400);
  });
});

describe("C44 the margin bridge says what is booked and what is estimated", () => {
  it("splits cost of goods into actual and estimated, labels each row, and shows the bridge", async () => {
    const a = await item("Bridge costed", { purchaseRate: "50" }), b = await item("Bridge uncosted", { purchaseRate: "70" });
    await receive(a, "10", "100", "2026-09-01");
    expect((await post("/sales-invoices", { customerId: id.cust, date: today, lines: [{ itemId: a, qty: "2", rate: "500" }, { itemId: b, qty: "3", rate: "500" }] })).status).toBe(201);
    const r = await profit("lot");
    expect(row(r, "Bridge costed")).toMatchObject({ cogsActual: "200.00", cogsEstimated: "0.00", costCoverage: 100, basis: { costOfGoods: "direct" } });
    expect(row(r, "Bridge uncosted")).toMatchObject({ cogsActual: "0.00", cogsEstimated: "210.00", costCoverage: 0, basis: { costOfGoods: "estimated" } });
    expect(Number(r.total.cogsActual) + Number(r.total.cogsEstimated)).toBeCloseTo(Number(r.total.costOfGoods), 2);
    expect(r.costCoverage).toBeLessThan(100);
    expect(r.basis.costOfGoods).toBe("estimated");
    expect(r.bridge.map((s: { key: string }) => s.key)).toEqual(["grossSales", "discounts", "returns", "netSales", "cogsActual", "cogsEstimated", "grossMargin", "freight", "commission", "contribution", "overhead", "operatingProfit"]);
    const std = await profit("standard");
    expect(std.costCoverage).toBeNull();
    expect(std.total.cogsActual).toBe("0.00");
  });

  it("shows how much of the period's sales has freight on a lorry receipt, below 100 when some has none", async () => {
    const before = await get(`/reports/profitability?from=${today}&to=${today}&by=item&costing=standard`);
    expect(before.freight.coveragePct === null || before.freight.coveragePct <= 100).toBe(true);
    const a = await item("Freight cover shirt");
    await receive(a, "10", "100", "2026-09-01");
    const one = await post("/sales-invoices", { customerId: id.cust, date: today, lines: [{ itemId: a, qty: "1", rate: "1000" }] });
    const two = await post("/sales-invoices", { customerId: id.cust, date: today, lines: [{ itemId: a, qty: "1", rate: "1000" }] });
    expect(one.status).toBe(201);
    expect(two.status).toBe(201);
    const solo = await post("/lr-entries", { date: today, transporter: "Lot Carrier", lrNumber: `LC-${t.run}`, invoiceId: one.body.id, packages: 1, freight: "120", freightBy: "paid" });
    expect(solo.status, JSON.stringify(solo.body)).toBe(201);
    const r = await get(`/reports/profitability?from=${today}&to=${today}&by=item&costing=standard`);
    expect(r.freight.deducted).toBe(true);
    expect(Number(r.freight.recorded)).toBeGreaterThanOrEqual(120);
    expect(r.freight.coveragePct).toBeGreaterThan(0);
    expect(r.freight.coveragePct).toBeLessThan(100);
    expect(r.notCaptured).not.toContain("freight");
    // The freight we paid comes off the contribution: the bridge carries it between gross margin and commission.
    expect(Number(r.total.freight)).toBeGreaterThanOrEqual(120);
    expect(r.bridge.find((s: { key: string }) => s.key === "freight").amount).toBe(r.total.freight);
    expect(Number(r.total.contribution)).toBeCloseTo(Number(r.total.grossMargin) - Number(r.total.commission) - Number(r.total.freight), 2);
  });

  it("nets returns off the sales and keeps another business's figures apart", async () => {
    const a = await item("Bridge return shirt");
    await receive(a, "10", "100", "2026-09-01");
    const inv = await post("/sales-invoices", { customerId: id.cust, date: today, lines: [{ itemId: a, qty: "4", rate: "500" }] });
    const line = (await get(`/sales-invoices/${inv.body.id}`)).lines[0];
    await post("/credit-notes", { invoiceId: inv.body.id, date: today, reason: "Returned", lines: [{ invoiceLineId: line.id, qty: "1" }] });
    const r = await profit("lot");
    expect(row(r, "Bridge return shirt")).toMatchObject({ grossSales: "2000.00", returns: "500.00", netSales: "1500.00" });
    const theirs = await profit("lot", other);
    expect(theirs.rows).toHaveLength(0);
    expect(theirs.total.netSales).toBe("0.00");
  });
});
