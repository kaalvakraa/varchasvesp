import postgres from "postgres";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { businessDate } from "@varchasv/domain";
import { OWNER_URL, testApp } from "./helpers.js";

/**
 * Walks the whole of Part C once, selling side and buying side, and asks the checks engine whether the records still agree. Then it
 * breaks one link at a time and expects the matching check, and only that one, to say so.
 */
let t: Awaited<ReturnType<typeof testApp>>;
let sql: ReturnType<typeof postgres>;
let owner = "";
const id: Record<string, string> = {};
const today = businessDate();

const call = (c: string, m: string, u: string, b?: unknown) => t.call(c, m, u, b);
const post = (u: string, b: unknown = {}) => call(owner, "POST", u, b);
const get = async (u: string) => (await call(owner, "GET", u)).body;
const patch = (u: string, b: unknown = {}) => call(owner, "PATCH", u, b);

interface R { key: string; severity: string; group: string; ok: boolean; count: number; items: { ref: string; detail: string }[] }
const run = async () => (await get("/reports/checks")) as { ok: boolean; checks: R[] };
const failing = async (group?: string) => (await run()).checks.filter((c) => !c.ok && (!group || c.group === group)).map((c) => c.key).sort();
const state = async (key: string) => (await run()).checks.find((c) => c.key === key)!;

/** Everything the walk touches. A check outside this list may fail for reasons the walk does not care about (an unbilled challan is expected). */
const LINKS = ["doublePromises", "reservationIdentity", "staleAvailability", "pickPackVariance", "freightMismatch", "billedNotDispatched", "threeWayBreaks", "stockPosting"] as const;

beforeAll(async () => {
  t = await testApp();
  sql = postgres(OWNER_URL, { max: 1 });
  owner = (await t.signup("chain6", { gstin: "27AAPFU0939F1ZV" })).cookie as string;
  const groups: { id: string; key: string }[] = (await get("/accounts/groups"));
  id.shop = (await post("/accounts", { name: "Chain6 Shop", groupId: groups.find((g) => g.key === "sundry_debtors")!.id, stateCode: "27" })).body.id;
  id.sup = (await post("/accounts", { name: "Chain6 Supplier", groupId: groups.find((g) => g.key === "sundry_creditors")!.id, gstin: "29AAGCB7383J1Z4" })).body.id;
  const setup = await get("/inventory/setup");
  id.main = setup.warehouses[0].id;
  id.uom = setup.uoms.find((u: { code: string }) => u.code === "PCS").id;
});
afterAll(async () => {
  await sql.end();
  await t.close();
});

let openingStockTotal = 0;
async function item(name: string, barcode: string, stock: string) {
  const r = await post("/items", { name, hsn: "6205", gstRate: "5", uomId: id.uom, saleRate: "500", purchaseRate: "300", barcode });
  expect(r.status, JSON.stringify(r.body)).toBe(201);
  if (stock !== "0") {
    await post("/stock-journals", { kind: "opening", lines: [{ itemId: r.body.id, warehouseId: id.main, qty: stock, rate: "300" }] });
    // The opening stock sits in the Closing Stock ledger, so the capital stands behind it for the opening balances to balance.
    openingStockTotal += Number(stock) * 300;
    const capital = ((await get("/accounts")) as { id: string; key: string | null }[]).find((a) => a.key === "owners_capital")!;
    await call(owner, "PATCH", `/accounts/${capital.id}`, { openingBalance: `-${openingStockTotal.toFixed(2)}` });
  }
  return r.body.id as string;
}

describe("the selling side, reservation to proof of delivery", () => {
  it("walks credit check, reserve, pick, scan, pack, challan, LR and a delivery claim, and every link checks out", async () => {
    id.kurta = await item("Chain6 Kurta", "8904000000011", "30");
    expect((await get(`/customers/${id.shop}/credit`))).toHaveProperty("exposure");

    const o = await post("/sales-orders", { customerId: id.shop, date: today, lines: [{ itemId: id.kurta, qty: "6", rate: "500" }] });
    expect(o.status, JSON.stringify(o.body)).toBe(201);
    id.order = o.body.id;
    id.orderNumber = (await get(`/sales-orders/${o.body.id}`)).number;
    id.orderLine = (await get(`/sales-orders/${o.body.id}`)).lines[0].id;
    expect((await post(`/sales-orders/${o.body.id}/reserve`)).status).toBe(200);

    const list = await post("/pick-lists", { orderId: o.body.id, warehouseId: id.main });
    expect(list.status, JSON.stringify(list.body)).toBe(201);
    id.list = list.body.id;
    expect((await post(`/pick-lists/${id.list}/scan`, { code: "8904000000011", qty: 6 })).body.result).toBe("ok");
    expect((await post(`/pick-lists/${id.list}/complete`)).status).toBe(200);

    id.box = (await post("/packing-boxes", {})).body.id;
    expect((await post(`/pick-lists/${id.list}/pack-scan`, { boxId: id.box, code: "8904000000011", qty: 6 })).body.allPacked).toBe(true);
    expect((await post(`/pick-lists/${id.list}/pack/${id.box}/close`)).status).toBe(200);

    const note = await post("/delivery-notes", { customerId: id.shop, date: today, warehouseId: id.main, orderId: o.body.id, transporter: "VRL", lines: [{ itemId: id.kurta, qty: "6", orderLineId: id.orderLine }] });
    expect(note.status, JSON.stringify(note.body)).toBe(201);
    id.note = note.body.id;
    const lr = await post("/lr-entries", { date: today, transporter: "VRL", lrNumber: "C6-1", deliveryNoteId: id.note, packages: 1, freight: "200", freightBy: "paid", freightBilled: "200" });
    expect(lr.status, JSON.stringify(lr.body)).toBe(201);
    id.lr = lr.body.id;
    const noteLine = (await get(`/delivery-notes/${id.note}`)).lines[0].id as string;
    const proof = await post(`/delivery-notes/${id.note}/proof`, { receivedOn: today, receivedBy: "Gita", lines: [{ noteLineId: noteLine, damaged: "1" }] });
    expect(proof.status, JSON.stringify(proof.body)).toBe(201);
    expect((await post(`/delivery-proofs/${proof.body.id}/return`, { date: today })).body.returnNoteId).toBeTruthy();
  });
});

describe("the buying side, profile to matched bill", () => {
  it("walks supplier profile, order, confirmation, a receipt with a short, its claim, and a bill that agrees", async () => {
    id.cloth = await item("Chain6 Cloth", "8904000000028", "0");
    expect((await call(owner, "PUT", `/suppliers/${id.sup}/profile`, { leadDays: 7, paymentTermsDays: 30, freightTerms: "paid" })).status).toBe(200);
    const po = await post("/purchase-orders", { supplierId: id.sup, date: today, lines: [{ itemId: id.cloth, qty: "100", rate: "300" }] });
    expect(po.status, JSON.stringify(po.body)).toBe(201);
    id.po = po.body.id;
    const poDoc = await get(`/purchase-orders/${po.body.id}`);
    id.poLine = poDoc.lines[0].id;
    expect(poDoc.expectedOn).toBeTruthy(); // from the 7-day lead time
    expect((await post(`/purchase-orders/${po.body.id}/confirm`, { supplierRef: "S-C6", confirmedOn: today })).status).toBe(200);

    const grn = await post("/goods-receipts", { supplierId: id.sup, orderId: po.body.id, date: today, lines: [{ itemId: id.cloth, qty: "95", short: "5", orderLineId: id.poLine }] });
    expect(grn.status, JSON.stringify(grn.body)).toBe(201);
    const claims = (await get("/supplier-claims?status=open")).claims as { receipt: string; kind: string }[];
    expect(claims.some((c) => c.receipt === grn.body.number && c.kind === "short")).toBe(true);
    id.receiptLine = (await get(`/goods-receipts/${grn.body.id}`)).lines[0].id;

    const bill = await post("/purchase-bills", { supplierId: id.sup, date: today, supplierInvoiceNo: "C6/1", supplierInvoiceDate: today, lines: [{ itemId: id.cloth, qty: "95", rate: "300", orderLineId: id.poLine, receiptLineId: id.receiptLine }] });
    expect(bill.status, JSON.stringify(bill.body)).toBe(201);
    expect(bill.body).toMatchObject({ matchStatus: "matched", paymentHold: false });
    id.bill = bill.body.id;
  });
});

describe("the checks engine over the whole walk", () => {
  it("finds every link in order: none of the linking checks fail, and no check that is an error fails", async () => {
    const r = await run();
    expect(r.checks.filter((c) => !c.ok && c.severity === "error")).toEqual([]);
    const bad = (await failing()).filter((k) => (LINKS as readonly string[]).includes(k));
    expect(bad).toEqual([]);
    expect(r.ok).toBe(true);
  });

  it("still lists what the walk leaves open on purpose: the challan not yet billed, and the damaged and short claims", async () => {
    const unbilled = await state("unbilledDispatchQty");
    expect(unbilled.ok).toBe(false);
    expect(unbilled.items.some((i) => i.detail.includes("Chain6 Kurta"))).toBe(true);
    expect((await state("supplierClaimsOverdue")).ok).toBe(true); // the 15-day deadline has not passed
  });

  it("fails pickPackVariance, and only the linking check for it, when a pack allocation goes missing", async () => {
    const [saved] = await sql<{ id: string; box_id: string; pick_line_id: string; item_id: string; qty: string }[]>`select id, box_id, pick_line_id, item_id, qty::text from pack_allocations where box_id = ${id.box}::uuid`;
    expect(saved).toBeTruthy();
    await sql`delete from pack_allocations where id = ${saved!.id}::uuid`;
    const links = (await failing()).filter((k) => (LINKS as readonly string[]).includes(k));
    expect(links).toEqual(["pickPackVariance"]);
    const row = (await state("pickPackVariance")).items.find((i) => i.detail.includes("Chain6 Kurta"));
    expect(row!.detail).toBe("Chain6 Kurta: picked 6, packed 0");
    await sql`insert into pack_allocations (id, tenant_id, box_id, pick_line_id, item_id, qty) values (${saved!.id}::uuid, (select tenant_id from packing_boxes where id = ${saved!.box_id}::uuid), ${saved!.box_id}::uuid, ${saved!.pick_line_id}::uuid, ${saved!.item_id}::uuid, ${saved!.qty}::numeric)`;
    expect((await failing()).filter((k) => (LINKS as readonly string[]).includes(k))).toEqual([]);
  });

  it("fails freightMismatch when the freight charged on no longer matches the LR", async () => {
    expect((await patch(`/lr-entries/${id.lr}`, { freightBilled: "50" })).status).toBe(200);
    expect((await failing()).filter((k) => (LINKS as readonly string[]).includes(k))).toEqual(["freightMismatch"]);
    expect((await patch(`/lr-entries/${id.lr}`, { freightBilled: "200" })).status).toBe(200);
    expect((await failing()).filter((k) => (LINKS as readonly string[]).includes(k))).toEqual([]);
  });

  it("fails billedNotDispatched when an order line is billed for more than was sent", async () => {
    await sql`update sales_order_lines set invoiced_qty = delivered_qty + 2 where id = ${id.orderLine}::uuid`;
    expect((await failing()).filter((k) => (LINKS as readonly string[]).includes(k))).toEqual(["billedNotDispatched"]);
    await sql`update sales_order_lines set invoiced_qty = 0 where id = ${id.orderLine}::uuid`;
    expect((await failing()).filter((k) => (LINKS as readonly string[]).includes(k))).toEqual([]);
  });

  it("fails threeWayBreaks when the bill stops agreeing with the order and receipt, and clears when it is put right", async () => {
    await sql`update purchase_bills set match_status = 'exception', payment_hold = true, hold_reason = 'rate_differs' where id = ${id.bill}::uuid`;
    expect((await failing()).filter((k) => (LINKS as readonly string[]).includes(k))).toEqual(["threeWayBreaks"]);
    await sql`update purchase_bills set match_status = 'matched', payment_hold = false, hold_reason = null where id = ${id.bill}::uuid`;
    expect((await failing()).filter((k) => (LINKS as readonly string[]).includes(k))).toEqual([]);
  });

  it("fails doublePromises and staleAvailability together when stock goes missing and a date was given for it", async () => {
    const o = await post("/sales-orders", { customerId: id.shop, date: today, lines: [{ itemId: id.kurta, qty: "20", rate: "500" }] });
    expect((await post(`/sales-orders/${o.body.id}/reserve`)).status).toBe(200);
    const line = (await get(`/sales-orders/${o.body.id}`)).lines[0].id as string;
    await sql`insert into order_line_promises (tenant_id, company_id, order_line_id, promised_on, source, qty)
      select so.tenant_id, so.company_id, ${line}::uuid, '2020-01-01'::date, 'manual', 20 from sales_orders so where so.id = ${o.body.id}::uuid`;
    await sql`insert into stock_ledger (tenant_id, company_id, item_id, warehouse_id, date, qty_in, qty_out, rate, source_type, source_id)
      select tenant_id, company_id, item_id, warehouse_id, date, 0, 15, 0, 'stock_journal', gen_random_uuid() from stock_ledger where item_id = ${id.kurta}::uuid and warehouse_id = ${id.main}::uuid order by id limit 1`;
    expect((await failing()).filter((k) => (LINKS as readonly string[]).includes(k))).toEqual(["doublePromises", "staleAvailability"]);
    expect((await post(`/sales-orders/${o.body.id}/release`, { reason: "Test finished" })).status).toBe(200);
  });
});
