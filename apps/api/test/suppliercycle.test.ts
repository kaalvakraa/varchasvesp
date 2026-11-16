import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { testApp } from "./helpers.js";

let t: Awaited<ReturnType<typeof testApp>>;
let owner: string, buyer: string, viewer: string, admin: string, other: string;
const id: Record<string, string> = {};

const call = (c: string, m: string, u: string, b?: unknown) => t.call(c, m, u, b);
const get = async (c: string, u: string) => (await call(c, "GET", u)).body;

async function invite(role: string, tag: string) {
  const roles = (await call(owner, "GET", "/roles")).body as { id: string; key: string }[];
  const inv = await call(owner, "POST", "/invitations", { email: `${tag}-${t.run}@test.varchasv.in`, roleId: roles.find((r) => r.key === role)!.id });
  return (await call("", "POST", "/invitations/accept", { token: inv.body.inviteUrl.split("/invite/")[1], name: tag, password: "ledger-balanced-1" })).cookie as string;
}

async function supplier(c: string, name: string) {
  const groups = (await call(c, "GET", "/accounts/groups")).body as { id: string; key: string }[];
  return (await call(c, "POST", "/accounts", { name, groupId: groups.find((g) => g.key === "sundry_creditors")!.id, gstin: "29AAGCB7383J1Z4" })).body.id as string;
}

async function item(c: string, name: string) {
  const setup = (await call(c, "GET", "/inventory/setup")).body;
  return (await call(c, "POST", "/items", { name, hsn: "6205", gstRate: "5", uomId: setup.uoms.find((u: { code: string }) => u.code === "PCS").id, purchaseRate: "300" })).body.id as string;
}

/** An approved order and the id of its first line. */
async function order(c: string, supplierId: string, itemId: string, qty: string, date: string, extra: Record<string, unknown> = {}) {
  const r = await call(c, "POST", "/purchase-orders", { supplierId, date, lines: [{ itemId, qty, rate: "300" }], ...extra });
  expect(r.status, JSON.stringify(r.body)).toBe(201);
  const lineId = (await get(c, `/purchase-orders/${r.body.id}`)).lines[0].id as string;
  return { id: r.body.id as string, lineId, body: r.body };
}

const grn = (c: string, supplierId: string, orderId: string, lines: Record<string, unknown>[], date = "2026-06-05", extra: Record<string, unknown> = {}) =>
  call(c, "POST", "/goods-receipts", { supplierId, orderId, date, lines, ...extra });

beforeAll(async () => {
  t = await testApp();
  owner = (await t.signup("suppcycle")).cookie as string;
  other = (await t.signup("suppcycleother")).cookie as string;
  buyer = await invite("purchase", "scbuyer");
  viewer = await invite("viewer", "scviewer");
  admin = await invite("admin", "scadmin");
  id.sup = await supplier(owner, "Cycle Supplier");
  id.otherSup = await supplier(other, "Other Tenant Supplier");
  id.shirt = await item(owner, "Cycle Shirt");
  id.blouse = await item(owner, "Cycle Blouse");
});
afterAll(() => t.close());

describe("C37 supplier profile", () => {
  it("enforces both supplier minimums before GST, including the exact boundary", async () => {
    const sid = await supplier(owner, "Minimum Supplier");
    expect((await call(owner, "PUT", `/suppliers/${sid}/profile`, { minOrderValue: "1000", moq: "10" })).status).toBe(200);
    const make = (qty: string, rate: string) => call(owner, "POST", "/purchase-orders", { supplierId: sid, date: "2026-07-01", lines: [{ itemId: id.shirt, qty, rate }] });
    expect((await make("10", "99.99")).body.error).toBe("supplier_minimum_not_met");
    expect((await make("9", "200")).body.error).toBe("supplier_minimum_not_met");
    expect((await make("10", "100")).status).toBe(201);
  });
  it("is empty until set, takes terms from a buyer, and refuses a viewer, bad terms and another business's supplier", async () => {
    expect((await call(owner, "GET", `/suppliers/${id.sup}/profile`)).body).toMatchObject({ leadDays: null, paymentTermsDays: null, freightTerms: null });
    const put = await call(buyer, "PUT", `/suppliers/${id.sup}/profile`, { leadDays: 10, paymentTermsDays: 30, freightTerms: "paid", freightPerUnit: "4", minOrderValue: "5000", moq: "50", notes: "Net 30" });
    expect(put.status, JSON.stringify(put.body)).toBe(200);
    expect(put.body).toMatchObject({ leadDays: 10, paymentTermsDays: 30, freightTerms: "paid", minOrderValue: "5000.00", moq: "50.0000", freightPerUnit: "4.0000" });
    expect((await call(viewer, "PUT", `/suppliers/${id.sup}/profile`, { leadDays: 1 })).status).toBe(403);
    expect((await call(owner, "PUT", `/suppliers/${id.sup}/profile`, { freightTerms: "teleport" })).status).toBe(400);
    expect((await call(owner, "GET", `/suppliers/${id.otherSup}/profile`)).body.error).toBe("unknown_supplier");
    expect((await call(other, "GET", `/suppliers/${id.sup}/profile`)).status).toBe(400);
  });

  it("sets the expected date of an order from the lead time and the due date of a bill from the payment terms, unless one is typed", async () => {
    const small = await call(buyer, "POST", "/purchase-orders", { supplierId: id.sup, date: "2026-07-01", lines: [{ itemId: id.shirt, qty: "10", rate: "300" }] });
    expect(small.status).toBe(400);
    expect(small.body.error).toBe("supplier_minimum_not_met");
    // The remaining scenarios exercise dates and approvals, with no supplier minimum.
    expect((await call(buyer, "PUT", `/suppliers/${id.sup}/profile`, { leadDays: 10, paymentTermsDays: 30, freightTerms: "paid", freightPerUnit: "4" })).status).toBe(200);
    const o = await order(buyer, id.sup, id.shirt, "10", "2026-07-01");
    expect(o.body.expectedOn).toBe("2026-07-11");
    const typed = await order(buyer, id.sup, id.shirt, "10", "2026-07-01", { expectedOn: "2026-07-03" });
    expect(typed.body.expectedOn).toBe("2026-07-03");
    const bill = await call(buyer, "POST", "/purchase-bills", { supplierId: id.sup, date: "2026-07-06", supplierInvoiceNo: "TERMS/1", supplierInvoiceDate: "2026-07-05", lines: [{ itemId: id.shirt, qty: "1", rate: "300" }] });
    expect(bill.body.dueOn).toBe("2026-08-04");
    const typedBill = await call(buyer, "POST", "/purchase-bills", { supplierId: id.sup, date: "2026-07-06", supplierInvoiceNo: "TERMS/2", supplierInvoiceDate: "2026-07-05", dueOn: "2026-07-20", lines: [{ itemId: id.shirt, qty: "1", rate: "300" }] });
    expect(typedBill.body.dueOn).toBe("2026-07-20");
  });
});

describe("C38 confirmation, revised dates and late orders", () => {
  it("records the supplier's reference and date, needs one of them, and keeps a history of every date change", async () => {
    const o = await order(buyer, id.sup, id.shirt, "100", "2026-07-01", { expectedOn: "2026-07-10" });
    id.late = o.id;
    expect((await call(buyer, "POST", `/purchase-orders/${o.id}/confirm`, {})).body.error).toBe("confirmation_needs_reference_or_date");
    expect((await call(buyer, "POST", `/purchase-orders/${o.id}/confirm`, { supplierRef: "SUP-9", confirmedOn: "2026-06-01" })).body.error).toBe("confirmed_before_order");
    const ok = await call(buyer, "POST", `/purchase-orders/${o.id}/confirm`, { supplierRef: "SUP-9", confirmedOn: "2026-07-20", promisedOn: "2026-07-18" });
    expect(ok.status, JSON.stringify(ok.body)).toBe(200);
    expect((await get(buyer, `/purchase-orders/${o.id}`))).toMatchObject({ supplierRef: "SUP-9", confirmedOn: "2026-07-20", promisedOn: "2026-07-18" });
    expect((await call(buyer, "POST", `/purchase-orders/${o.id}/eta`, { newDate: "2026-07-28", reason: "x" })).status).toBe(400);
    expect((await call(buyer, "POST", `/purchase-orders/${o.id}/eta`, { newDate: "2026-07-28", reason: "Mill strike" })).status).toBe(200);
    const history = await get(buyer, `/purchase-orders/${o.id}/eta-history`);
    expect(history.map((h: { kind: string }) => h.kind)).toEqual(["confirmed", "promised", "confirmed"]);
    expect(history[2]).toMatchObject({ from: "2026-07-20", to: "2026-07-28", reason: "Mill strike" });
    expect((await call(viewer, "POST", `/purchase-orders/${o.id}/confirm`, { supplierRef: "X" })).status).toBe(403);
  });

  it("lists an open order only once the date it is due, confirmed or asked, has passed, and not cancelled, received or unapproved ones", async () => {
    const dated = await order(buyer, id.sup, id.blouse, "40", "2026-07-01", { expectedOn: "2026-07-05" });
    const cancelled = await order(buyer, id.sup, id.blouse, "40", "2026-07-01", { expectedOn: "2026-07-05" });
    await call(owner, "POST", `/purchase-orders/${cancelled.id}/cancel`);
    const received = await order(buyer, id.sup, id.blouse, "40", "2026-07-01", { expectedOn: "2026-07-05" });
    expect((await grn(buyer, id.sup, received.id, [{ itemId: id.blouse, qty: "40", orderLineId: received.lineId }], "2026-07-04")).status).toBe(201);
    const asOf = (d: string) => get(buyer, `/purchase/late-orders?asOf=${d}`);
    const ids = (rows: { orderId: string }[]) => rows.map((r) => r.orderId);
    const late = await asOf("2026-07-15");
    expect(ids(late)).toContain(dated.id);
    expect(ids(late)).not.toContain(cancelled.id);
    expect(ids(late)).not.toContain(received.id);
    // The order with a revised date of 28 July is not late on the 15th, and is five days late on the 2nd of August.
    expect(ids(late)).not.toContain(id.late);
    expect((await asOf("2026-08-02")).find((r: { orderId: string }) => r.orderId === id.late)).toMatchObject({ daysLate: 5, eta: "2026-07-28", openQty: "100.0000", revisions: 3 });
    expect(late.find((r: { orderId: string }) => r.orderId === dated.id)).toMatchObject({ daysLate: 10 });
  });

  it("refuses a receipt on a cancelled or closed order, and a scan check or confirmation on one waiting for approval", async () => {
    const cancelled = await order(buyer, id.sup, id.blouse, "5", "2026-07-01");
    await call(owner, "POST", `/purchase-orders/${cancelled.id}/cancel`);
    const r = await grn(buyer, id.sup, cancelled.id, [{ itemId: id.blouse, qty: "5", orderLineId: cancelled.lineId }]);
    expect(r.status).toBe(409);
    expect(r.body.error).toBe("order_not_open");
    const closed = await order(buyer, id.sup, id.blouse, "5", "2026-07-01");
    await call(owner, "POST", `/purchase-orders/${closed.id}/close`);
    expect((await grn(buyer, id.sup, closed.id, [{ itemId: id.blouse, qty: "5", orderLineId: closed.lineId }])).body.error).toBe("order_not_open");
    await call(owner, "PUT", "/settings/purchase-approval", { limit: "1000" });
    const waiting = await order(buyer, id.sup, id.shirt, "100", "2026-07-01");
    expect(waiting.body.approvalStatus).toBe("pending");
    expect((await call(buyer, "POST", `/purchase-orders/${waiting.id}/confirm`, { supplierRef: "S1" })).body.error).toBe("order_not_approved");
    expect((await call(buyer, "POST", `/purchase-orders/${waiting.id}/receiving-check`, { scans: [] })).body.error).toBe("order_not_approved");
    await call(owner, "PUT", "/settings/purchase-approval", { limit: null });
  });
});

describe("C38 approval limit for a role", () => {
  it("holds an approver to the limit set for their own role, and lets someone without one approve", async () => {
    expect((await call(owner, "PUT", "/settings/purchase-approval-limits", { role: "nobody", limit: "100" })).body.error).toBe("unknown_role");
    expect((await call(buyer, "PUT", "/settings/purchase-approval-limits", { role: "owner", limit: "100" })).status).toBe(403);
    expect((await call(owner, "PUT", "/settings/purchase-approval-limits", { role: "owner", limit: "1000" })).body).toMatchObject({ role: "owner", limit: "1000.00" });
    expect((await get(owner, "/settings/purchase-approval-limits"))).toEqual([{ role: "owner", limit: "1000.00" }]);
    const big = await order(owner, id.sup, id.shirt, "100", "2026-07-02");
    expect(big.body.approvalStatus).toBe("pending");
    const own = await call(owner, "POST", `/purchase-orders/${big.id}/decide`, { decision: "approve" });
    expect(own.status).toBe(403);
    expect(own.body.error).toBe("above_your_approval_limit");
    expect((await call(admin, "POST", `/purchase-orders/${big.id}/decide`, { decision: "approve" })).status).toBe(200);
    const small = await order(owner, id.sup, id.shirt, "2", "2026-07-02");
    expect(small.body.approvalStatus).toBe("approved");
    expect((await call(owner, "PUT", "/settings/purchase-approval-limits", { role: "owner", limit: null })).body.limit).toBeNull();
    expect((await get(owner, "/settings/purchase-approval-limits"))).toEqual([]);
  });
});

describe("C39 receiving at the gate", () => {
  it("refuses more than was ordered unless an approver accepts it, and lists what was accepted over", async () => {
    const o = await order(buyer, id.sup, id.shirt, "100", "2026-07-03");
    const over = (c: string, extra: Record<string, unknown> = {}) => grn(c, id.sup, o.id, [{ itemId: id.shirt, qty: "110", orderLineId: o.lineId, ...extra }]);
    expect((await over(buyer)).body.error).toBe("over_receipt");
    expect((await over(buyer, { acceptOver: true })).status).toBe(403);
    const ok = await over(owner, { acceptOver: true });
    expect(ok.status, JSON.stringify(ok.body)).toBe(201);
    const receipt = await get(owner, `/goods-receipts/${ok.body.id}`);
    expect(receipt.exceptions).toMatchObject([{ kind: "over", qty: "10.0000" }]);
    expect((await get(owner, `/purchase-orders/${o.id}`)).status).toBe("received");
  });

  it("takes a different item in place of the ordered one only with a note and an approver, and keeps what was ordered", async () => {
    const o = await order(buyer, id.sup, id.shirt, "20", "2026-07-03");
    const sub = (c: string, extra: Record<string, unknown> = {}) => grn(c, id.sup, o.id, [{ itemId: id.blouse, qty: "20", orderLineId: o.lineId, ...extra }]);
    expect((await sub(owner)).body.error).toBe("order_line_item_mismatch");
    expect((await sub(buyer, { substituteNote: "Mill sent blouses" })).status).toBe(403);
    const ok = await sub(owner, { substituteNote: "Mill sent blouses" });
    expect(ok.status, JSON.stringify(ok.body)).toBe(201);
    const receipt = await get(owner, `/goods-receipts/${ok.body.id}`);
    expect(receipt.lines[0]).toMatchObject({ itemId: id.blouse, orderedItemId: id.shirt, substituteNote: "Mill sent blouses" });
    expect(receipt.exceptions).toMatchObject([{ kind: "substitute", itemId: id.blouse, qty: "20.0000" }]);
  });

  it("records goods that are not on the order at all, and refuses a stray item that is not an item", async () => {
    const o = await order(buyer, id.sup, id.shirt, "10", "2026-07-03");
    const bad = await grn(buyer, id.sup, o.id, [{ itemId: id.shirt, qty: "10", orderLineId: o.lineId }], "2026-07-04", { exceptions: [{ kind: "not_on_order", itemId: "7b4f2f0e-0000-4000-8000-000000000000", qty: "3" }] });
    expect(bad.body.error).toBe("unknown_item");
    const ok = await grn(buyer, id.sup, o.id, [{ itemId: id.shirt, qty: "10", orderLineId: o.lineId }], "2026-07-04", { exceptions: [{ kind: "not_on_order", itemId: id.blouse, qty: "3", note: "Sent by mistake" }] });
    expect(ok.status, JSON.stringify(ok.body)).toBe(201);
    expect((await get(buyer, `/goods-receipts/${ok.body.id}`)).exceptions).toMatchObject([{ kind: "not_on_order", itemId: id.blouse, qty: "3.0000", note: "Sent by mistake" }]);
  });
});

describe("C40 supplier claims", () => {
  let receiptId: string, billId: string, shortClaim: string, damagedClaim: string, lineId: string, receiptLineId: string;

  it("opens a claim for short and for damaged pieces, valued with GST, owned by whoever received them, and overdue past the deadline", async () => {
    const o = await order(buyer, id.sup, id.shirt, "100", "2026-06-01");
    lineId = o.lineId;
    const r = await grn(buyer, id.sup, o.id, [{ itemId: id.shirt, qty: "90", short: "5", damaged: "5", defectCode: "stitching", orderLineId: o.lineId }], "2026-06-05");
    expect(r.status, JSON.stringify(r.body)).toBe(201);
    receiptId = r.body.id;
    const list = await get(buyer, "/supplier-claims?status=open");
    const mine = list.claims.filter((c: { receipt: string }) => c.receipt === r.body.number);
    expect(mine).toHaveLength(2);
    shortClaim = mine.find((c: { kind: string }) => c.kind === "short").id;
    damagedClaim = mine.find((c: { kind: string }) => c.kind === "damaged").id;
    expect(mine.find((c: { kind: string }) => c.kind === "short")).toMatchObject({ qty: "5", value: "1575.00", deadline: "2026-06-20", state: "overdue", owner: "scbuyer", supplier: "Cycle Supplier" });
    expect(list.open.overdue).toBeGreaterThanOrEqual(2);
    receiptLineId = (await get(buyer, `/goods-receipts/${receiptId}`)).lines[0].id;
  });

  it("is private to the business", async () => {
    expect((await get(other, "/supplier-claims")).claims).toEqual([]);
    expect((await call(other, "POST", `/supplier-claims/${shortClaim}/settle`, {})).status).toBe(404);
    expect((await call(other, "POST", `/supplier-claims/${shortClaim}/waive`, { reason: "nothing" })).status).toBe(404);
  });

  it("raises the debit note for a billed shortage and for damage, settles each claim with it, and clears the bill's hold once debited", async () => {
    expect((await call(buyer, "POST", `/supplier-claims/${shortClaim}/debit-note`, { date: "2026-06-12" })).body.error).toBe("claim_not_billed");
    const bill = await call(buyer, "POST", "/purchase-bills", {
      supplierId: id.sup, date: "2026-06-10", supplierInvoiceNo: "CLM/1", supplierInvoiceDate: "2026-06-09", orderId: undefined,
      lines: [{ itemId: id.shirt, qty: "100", rate: "300", receiptLineId, orderLineId: lineId }],
    });
    expect(bill.status, JSON.stringify(bill.body)).toBe(201);
    billId = bill.body.id;
    // 100 billed against 90 received: the bill does not match and is held for payment.
    expect(bill.body).toMatchObject({ matchStatus: "exception", paymentHold: true });
    const dn1 = await call(buyer, "POST", `/supplier-claims/${shortClaim}/debit-note`, { date: "2026-06-12" });
    expect(dn1.status, JSON.stringify(dn1.body)).toBe(201);
    expect((await get(buyer, `/purchase-bills/${billId}`)).paymentHold).toBe(true);
    const dn2 = await call(buyer, "POST", `/supplier-claims/${damagedClaim}/debit-note`, { date: "2026-06-12" });
    expect(dn2.status, JSON.stringify(dn2.body)).toBe(201);
    const after = await get(buyer, `/purchase-bills/${billId}`);
    expect(after).toMatchObject({ matchStatus: "matched", paymentHold: false });
    expect(after.lines[0].returnedQty).toBe("10.0000");
    const settled = (await get(buyer, "/supplier-claims?status=settled")).claims;
    expect(settled.find((c: { id: string }) => c.id === shortClaim)).toMatchObject({ status: "settled", settledOn: "2026-06-12" });
    expect(settled.find((c: { id: string }) => c.id === damagedClaim).debitNote).toMatch(/^DN\//);
    expect((await call(buyer, "POST", `/supplier-claims/${shortClaim}/settle`, {})).body.error).toBe("claim_closed");
    // A debit note for more than was damaged is refused.
    const more = await call(buyer, "POST", "/purchase-returns", { billId, date: "2026-06-13", reason: "Too many", kind: "damaged", lines: [{ billLineId: after.lines[0].id, qty: "1" }] });
    expect(more.body.error).toBe("over_shortage");
  });

  it("lets a buyer assign and settle a claim but only an approver write it off, with a reason", async () => {
    const o = await order(buyer, id.sup, id.shirt, "10", "2026-06-02");
    const r = await grn(buyer, id.sup, o.id, [{ itemId: id.shirt, qty: "8", short: "2", orderLineId: o.lineId }], "2026-06-06");
    const claim = (await get(buyer, "/supplier-claims?status=open")).claims.find((c: { receipt: string }) => c.receipt === r.body.number).id;
    expect((await call(buyer, "POST", `/supplier-claims/${claim}/owner`, { ownerId: "7b4f2f0e-0000-4000-8000-000000000000" })).body.error).toBe("unknown_owner");
    expect((await call(buyer, "POST", `/supplier-claims/${claim}/waive`, { reason: "Not worth it" })).status).toBe(403);
    expect((await call(owner, "POST", `/supplier-claims/${claim}/waive`, { reason: "no" })).status).toBe(400);
    expect((await call(owner, "POST", `/supplier-claims/${claim}/waive`, { reason: "Small amount, supplier agreed to adjust next order" })).status).toBe(200);
    const waived = (await get(buyer, "/supplier-claims?status=waived")).claims.find((c: { id: string }) => c.id === claim);
    expect(waived).toMatchObject({ status: "waived", note: "Small amount, supplier agreed to adjust next order", state: "closed" });
    expect((await call(buyer, "POST", `/supplier-claims/${claim}/settle`, {})).body.error).toBe("claim_closed");
  });

  it("opens a claim for goods sent back, adds to it, and drops the open claims of a cancelled receipt", async () => {
    const o = await order(buyer, id.sup, id.shirt, "50", "2026-06-02");
    const r = await grn(buyer, id.sup, o.id, [{ itemId: id.shirt, qty: "50", orderLineId: o.lineId }], "2026-06-06");
    const line = (await get(buyer, `/goods-receipts/${r.body.id}`)).lines[0].id;
    for (const qty of ["3", "2"]) expect((await call(buyer, "POST", `/goods-receipts/${r.body.id}/return`, { date: "2026-06-08", reason: "Wrong colour", lines: [{ lineId: line, qty }] })).status).toBe(200);
    const claim = (await get(buyer, "/supplier-claims?status=open")).claims.find((c: { receipt: string; kind: string }) => c.receipt === r.body.number);
    expect(claim).toMatchObject({ kind: "returned", qty: "5" });
    expect((await call(buyer, "POST", `/supplier-claims/${claim.id}/debit-note`, { date: "2026-06-09" })).body.error).toBe("claim_needs_goods_debit_note");
    const so = await order(buyer, id.sup, id.shirt, "10", "2026-06-02");
    const shortRcpt = await grn(buyer, id.sup, so.id, [{ itemId: id.shirt, qty: "9", short: "1", orderLineId: so.lineId }], "2026-06-06");
    expect(shortRcpt.status, JSON.stringify(shortRcpt.body)).toBe(201);
    expect((await get(buyer, "/supplier-claims?status=open")).claims.some((c: { receipt: string }) => c.receipt === shortRcpt.body.number)).toBe(true);
    expect((await call(owner, "POST", `/goods-receipts/${shortRcpt.body.id}/cancel`, { reason: "Entered twice" })).status).toBe(200);
    expect((await get(buyer, "/supplier-claims")).claims.some((c: { receipt: string }) => c.receipt === shortRcpt.body.number)).toBe(false);
  });

  it("refuses the same serial number on two receipts", async () => {
    const setup = (await call(owner, "GET", "/inventory/setup")).body;
    const phone = (await call(owner, "POST", "/items", { name: "Cycle Phone", uomId: setup.uoms[0].id, gstRate: "18", purchaseRate: "9000" })).body.id;
    expect((await call(owner, "PUT", `/items/${phone}/track-serials`, { value: true })).status).toBe(200);
    const take = (serial: string) => call(buyer, "POST", "/goods-receipts", { supplierId: id.sup, date: "2026-06-06", lines: [{ itemId: phone, qty: "1", rate: "9000", serials: [serial] }] });
    expect((await take("CYC-1")).status).toBe(201);
    expect((await take("cyc-1")).body.error).toBe("serial_exists");
  });
});

describe("C41 three-way match of a supplier bill", () => {
  let o: Awaited<ReturnType<typeof order>>, receiptLine: string;
  const bill = async (no: string, rate: string, extra: Record<string, unknown> = {}, qty = "100") =>
    call(buyer, "POST", "/purchase-bills", { supplierId: id.sup, date: "2026-06-20", supplierInvoiceNo: no, supplierInvoiceDate: "2026-06-19", lines: [{ itemId: id.shirt, qty, rate, receiptLineId: receiptLine, orderLineId: o.lineId, ...extra }] });

  it("passes a bill that agrees, ignores a rate difference below a half paisa, and does not check a bill raised on neither order nor receipt", async () => {
    o = await order(buyer, id.sup, id.shirt, "1000", "2026-06-15");
    const r = await grn(buyer, id.sup, o.id, [{ itemId: id.shirt, qty: "1000", orderLineId: o.lineId }], "2026-06-16");
    receiptLine = (await get(buyer, `/goods-receipts/${r.body.id}`)).lines[0].id;
    expect((await bill("M/1", "300")).body).toMatchObject({ matchStatus: "matched", paymentHold: false });
    expect((await bill("M/2", "300.004")).body).toMatchObject({ matchStatus: "matched", paymentHold: false });
    const free = await call(buyer, "POST", "/purchase-bills", { supplierId: id.sup, date: "2026-06-20", supplierInvoiceNo: "M/F", supplierInvoiceDate: "2026-06-19", lines: [{ itemId: id.shirt, qty: "1", rate: "300" }] });
    expect(free.body).toMatchObject({ matchStatus: "unchecked", paymentHold: false });
  });

  it("flags a rate or a tax rate that differs and holds the bill, and the worklist shows the lines at fault", async () => {
    const rate = await bill("M/3", "306");
    expect(rate.body).toMatchObject({ matchStatus: "exception", paymentHold: true });
    expect(rate.body.holdReason).toContain("rate_differs");
    const tax = await bill("M/4", "300", { gstRate: "12" });
    expect(tax.body).toMatchObject({ matchStatus: "exception", paymentHold: true });
    expect(tax.body.holdReason).toContain("tax_rate_differs");
    const list = await get(buyer, "/purchase/match-exceptions?from=2026-06-01&to=2026-06-30");
    const row = list.rows.find((x: { number: string }) => x.number === rate.body.number);
    expect(row.lines[0]).toMatchObject({ flags: ["rate_differs"], rateDifference: "6.00", billedRate: "306.0000", orderRate: "300.0000" });
    expect(list.rows.find((x: { number: string }) => x.number === tax.body.number).lines[0]).toMatchObject({ flags: ["tax_rate_differs"], billedGstRate: "12.00", orderGstRate: "5.00" });
    expect(list.held.count).toBeGreaterThanOrEqual(2);
    expect((await call(viewer, "GET", "/purchase/match-exceptions?from=2026-06-01&to=2026-06-30")).status).toBe(200);
  });

  it("does not let a high line hide behind a low one: each bill line is checked on its own", async () => {
    const o2 = await call(buyer, "POST", "/purchase-orders", { supplierId: id.sup, date: "2026-06-15", lines: [{ itemId: id.shirt, qty: "50", rate: "300" }, { itemId: id.blouse, qty: "50", rate: "300" }] });
    const lines = (await get(buyer, `/purchase-orders/${o2.body.id}`)).lines as { id: string; itemId: string }[];
    const r = await grn(buyer, id.sup, o2.body.id, lines.map((l) => ({ itemId: l.itemId, qty: "50", orderLineId: l.id })), "2026-06-16");
    const rl = (await get(buyer, `/goods-receipts/${r.body.id}`)).lines as { id: string; itemId: string }[];
    const b = await call(buyer, "POST", "/purchase-bills", {
      supplierId: id.sup, date: "2026-06-20", supplierInvoiceNo: "M/5", supplierInvoiceDate: "2026-06-19",
      lines: lines.map((l, i) => ({ itemId: l.itemId, qty: "50", rate: i === 0 ? "310" : "290", orderLineId: l.id, receiptLineId: rl.find((x) => x.itemId === l.itemId)!.id })),
    });
    expect(b.body.matchStatus).toBe("exception");
    const row = (await get(buyer, "/purchase/match-exceptions?from=2026-06-01&to=2026-06-30")).rows.find((x: { number: string }) => x.number === b.body.number);
    expect(row.lines.map((l: { lineNo: number; rateDifference: string }) => [l.lineNo, l.rateDifference])).toEqual([[1, "10.00"], [2, "-10.00"]]);
  });

  it("lets a rate difference through within the tolerance the business set, and holds nothing when holding is turned off", async () => {
    expect((await call(owner, "PUT", "/settings/preferences", { "txn.matchRateTolerancePct": "3" })).status).toBe(200);
    expect((await bill("M/6", "306")).body).toMatchObject({ matchStatus: "matched", paymentHold: false });
    expect((await bill("M/7", "312")).body).toMatchObject({ matchStatus: "exception", paymentHold: true });
    expect((await call(owner, "PUT", "/settings/preferences", { "txn.matchRateTolerancePct": "0", "txn.matchAmountTolerance": "700" })).status).toBe(200);
    expect((await bill("M/8", "306")).body).toMatchObject({ matchStatus: "matched", paymentHold: false });
    expect((await call(owner, "PUT", "/settings/preferences", { "txn.matchAmountTolerance": "0", "txn.holdMismatchedBills": false })).status).toBe(200);
    const open = await bill("M/9", "330");
    expect(open.body).toMatchObject({ matchStatus: "exception", paymentHold: false });
    expect((await call(owner, "PUT", "/settings/preferences", { "txn.holdMismatchedBills": true })).status).toBe(200);
  });

  it("releases a held bill only for an approver with a reason, keeps it released when checked again, and refuses a second release", async () => {
    const held = await bill("M/10", "309");
    expect(held.body.paymentHold).toBe(true);
    expect((await call(buyer, "POST", `/purchase-bills/${held.body.id}/release-hold`, { reason: "Approved by phone" })).status).toBe(403);
    expect((await call(owner, "POST", `/purchase-bills/${held.body.id}/release-hold`, { reason: "no" })).status).toBe(400);
    expect((await call(owner, "POST", `/purchase-bills/${held.body.id}/release-hold`, { reason: "Supplier agreed the new rate" })).status).toBe(200);
    const recheck = await call(buyer, "POST", `/purchase-bills/${held.body.id}/recheck`);
    expect(recheck.body).toMatchObject({ matchStatus: "exception", paymentHold: false });
    expect(await get(owner, `/purchase-bills/${held.body.id}`)).toMatchObject({ paymentHold: false, holdOverrideReason: "Supplier agreed the new rate" });
    expect((await call(owner, "POST", `/purchase-bills/${held.body.id}/release-hold`, { reason: "Again please" })).body.error).toBe("bill_not_on_hold");
    expect((await call(other, "POST", `/purchase-bills/${held.body.id}/release-hold`, { reason: "Not mine to release" })).status).toBe(404);
  });
});

describe("C42 supplier scorecard and C43 quotes", () => {
  it("measures spread of lead time, first receipt, in-full capped per line, damage, open claims, landed cost against the quote and the profile's target", async () => {
    const sup = await supplier(owner, "Scored Supplier");
    const sh = await item(owner, "Scored Shirt");
    expect((await call(owner, "PUT", `/suppliers/${sup}/profile`, { leadDays: 5 })).status).toBe(200);
    expect((await call(owner, "POST", "/purchase/quotes", { supplierId: sup, itemId: sh, rate: "290", extraCost: "5", quotedOn: "2026-05-01" })).status).toBe(201);
    const o1 = await order(owner, sup, sh, "100", "2026-06-01");
    expect((await grn(owner, sup, o1.id, [{ itemId: sh, qty: "100", orderLineId: o1.lineId }], "2026-06-05")).status).toBe(201);
    const o2 = await order(owner, sup, sh, "100", "2026-06-10");
    expect((await grn(owner, sup, o2.id, [{ itemId: sh, qty: "100", orderLineId: o2.lineId }], "2026-06-12")).status).toBe(201);
    expect((await grn(owner, sup, o2.id, [{ itemId: sh, qty: "20", orderLineId: o2.lineId, acceptOver: true, damaged: "4" }], "2026-06-20")).status).toBe(201);
    const card = (await get(owner, "/purchase/supplier-scorecard?from=2026-06-01&to=2026-06-30")).suppliers.find((s: { supplierId: string }) => s.supplierId === sup);
    // Receipts came 4, 2 and 10 days after their orders; the first receipts 4 and 2.
    expect(card).toMatchObject({ receipts: 3, leadDaysAvg: "5.3", leadDaysMax: 10, leadDaysSpread: "4.2", firstLeadDaysAvg: "3.0", targetLeadDays: 5, leadVsTargetDays: "0.3" });
    // 100 + 120 received on 200 ordered, but the extra on the second order cannot count above its 100: both orders are in full, not 110%.
    expect(card.inFullPct).toBe("100.0");
    expect(card.damagedPct).toBe("1.8");
    // Paid 300 on 220 pieces against a quote of 295: dearer by 1.7%.
    expect(card.landedVsQuotePct).toBe("1.7");
    expect(card.openClaims).toBe(1);
  });

  it("ranks by landed cost, puts a quote whose minimum is above the quantity below the others, and uses the supplier's usual freight when the quote gives none", async () => {
    const a = await supplier(owner, "Quote A"), b = await supplier(owner, "Quote B");
    const sh = await item(owner, "Quoted Shirt");
    await call(owner, "PUT", `/suppliers/${b}/profile`, { freightPerUnit: "2", leadDays: 3 });
    await call(owner, "POST", "/purchase/quotes", { supplierId: a, itemId: sh, rate: "100", minQty: "500", leadDays: 5, quotedOn: "2026-06-01" });
    await call(owner, "POST", "/purchase/quotes", { supplierId: b, itemId: sh, rate: "110", minQty: "10", quotedOn: "2026-06-01" });
    const free = await get(buyer, `/purchase/quotes?itemId=${sh}`);
    expect(free.quotes.map((q: { supplier: string }) => q.supplier)).toEqual(["Quote A", "Quote B"]);
    const wanted = await get(buyer, `/purchase/quotes?itemId=${sh}&qty=50`);
    expect(wanted.quotes.map((q: { supplier: string; belowMoq: boolean; cheapest: boolean }) => [q.supplier, q.belowMoq, q.cheapest])).toEqual([["Quote B", false, true], ["Quote A", true, false]]);
    expect(wanted.quotes[0]).toMatchObject({ landed: "112.00", freightEstimated: true });
    id.quoteA = free.quotes.find((q: { supplier: string }) => q.supplier === "Quote A").id;
    id.quoteB = free.quotes.find((q: { supplier: string }) => q.supplier === "Quote B").id;
  });

  it("raises an order from a quote at its rate, refuses a quantity below its minimum, an expired or archived quote, a viewer and another business", async () => {
    const o = await call(buyer, "POST", `/purchase/quotes/${id.quoteB}/order`, { qty: "20", date: "2026-06-10" });
    expect(o.status, JSON.stringify(o.body)).toBe(201);
    expect(o.body).toMatchObject({ quoteId: id.quoteB, expectedOn: "2026-06-13" });
    expect((await get(buyer, `/purchase-orders/${o.body.id}`)).lines[0]).toMatchObject({ qty: "20.0000", rate: "110.0000" });
    expect((await call(buyer, "POST", `/purchase/quotes/${id.quoteA}/order`, { qty: "100", date: "2026-06-10" })).body.error).toBe("below_quote_moq");
    expect((await call(viewer, "POST", `/purchase/quotes/${id.quoteB}/order`, { qty: "20", date: "2026-06-10" })).status).toBe(403);
    expect((await call(other, "POST", `/purchase/quotes/${id.quoteB}/order`, { qty: "20", date: "2026-06-10" })).status).toBe(404);
    expect((await call(other, "POST", `/purchase/quotes/${id.quoteB}/archive`)).status).toBe(404);
    const sup = await supplier(owner, "Short Quote");
    const sh = await item(owner, "Short Quote Shirt");
    const q = await call(owner, "POST", "/purchase/quotes", { supplierId: sup, itemId: sh, rate: "50", quotedOn: "2026-05-01", validUntil: "2026-05-31" });
    expect((await call(buyer, "POST", `/purchase/quotes/${q.body.id}/order`, { qty: "5", date: "2026-06-10" })).body.error).toBe("quote_expired");
    await call(buyer, "POST", `/purchase/quotes/${q.body.id}/archive`);
    expect((await call(buyer, "POST", `/purchase/quotes/${q.body.id}/order`, { qty: "5", date: "2026-05-10" })).body.error).toBe("quote_archived");
  });
});
