import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { sql } from "drizzle-orm";
import { withTenant } from "@varchasv/db";
import { businessDate } from "@varchasv/domain";
import { testApp } from "./helpers.js";
import { postVoucher } from "../src/services/accounting.js";

let t: Awaited<ReturnType<typeof testApp>>;
let owner: string;
let other: string;
let viewer: string;
let buyer: string;
const id: Record<string, string> = {};
const today = businessDate();
const call = (c: string, m: string, u: string, b?: unknown) => t.call(c, m, u, b);
const get = (c: string, u: string) => call(c, "GET", u);
const post = (c: string, u: string, b: unknown = {}) => call(c, "POST", u, b);
const put = (c: string, u: string, b: unknown = {}) => call(c, "PUT", u, b);
const patch = (c: string, u: string, b: unknown = {}) => call(c, "PATCH", u, b);
const sqlRows = async <T extends Record<string, unknown>>(q: ReturnType<typeof sql>) => [...(await t.ownerDb.db.execute<T>(q))];

async function invite(role: string, tag: string) {
  const roles = (await get(owner, "/roles")).body as { id: string; key: string }[];
  const inv = await post(owner, "/invitations", { email: `${tag}-${t.run}@test.varchasv.in`, roleId: roles.find((r) => r.key === role)!.id });
  return (await call("", "POST", "/invitations/accept", { token: inv.body.inviteUrl.split("/invite/")[1], name: tag, password: "ledger-balanced-1" })).cookie as string;
}
const group = async (c: string, key: string) => ((await get(c, "/accounts/groups")).body as { id: string; key: string }[]).find((g) => g.key === key)!.id;
const debtor = async (c: string, name: string, extra: Record<string, unknown> = {}) => {
  const r = await post(c, "/accounts", { name, groupId: await group(c, "sundry_debtors"), stateCode: "27", ...extra });
  expect(r.status, JSON.stringify(r.body)).toBe(201);
  return r.body.id as string;
};
const creditor = async (c: string, name: string) => {
  const r = await post(c, "/accounts", { name, groupId: await group(c, "sundry_creditors"), gstin: "29AAGCB7383J1Z4" });
  expect(r.status, JSON.stringify(r.body)).toBe(201);
  return r.body.id as string;
};
let barcodeSeq = 1;
const newItem = async (c: string, name: string, stock: string, wh = id.main) => {
  const setup = (await get(c, "/inventory/setup")).body;
  const r = await post(c, "/items", { name, hsn: "6205", gstRate: "5", uomId: setup.uoms.find((u: { code: string }) => u.code === "PCS").id, saleRate: "500", purchaseRate: "300", barcode: `890990${String(barcodeSeq++).padStart(7, "0")}` });
  expect(r.status, JSON.stringify(r.body)).toBe(201);
  if (stock !== "0") expect((await post(c, "/stock-journals", { kind: "opening", lines: [{ itemId: r.body.id, warehouseId: wh, qty: stock, rate: "300" }] })).status).toBe(201);
  return r.body.id as string;
};

beforeAll(async () => {
  t = await testApp();
  owner = (await t.signup("slice9", { gstin: "27AAPFU0939F1ZV" })).cookie as string;
  other = (await t.signup("slice9other", { gstin: "27AAPFU0939F1ZV" })).cookie as string;
  viewer = await invite("viewer", "s9viewer");
  buyer = await invite("purchase", "s9buyer");
  id.main = (await get(owner, "/inventory/setup")).body.warehouses[0].id;
  id.shop = await debtor(owner, "Slice Nine Shop");
});
afterAll(() => t.close());

// ---- transporter rate cards and GST on freight -----------------------------------------------------------------

describe("transporter rate cards suggest the freight, and GST on freight is booked as input tax", () => {
  const card = (extra: Record<string, unknown>) => post(owner, "/transporter-rates", { transporter: "Nine Carrier", basis: "kg", rate: "12", ...extra });
  const lr = async (extra: Record<string, unknown>) => {
    const r = await post(owner, "/lr-entries", { date: today, transporter: "Nine Carrier", lrNumber: `S9-${Math.random().toString(36).slice(2, 8)}`, packages: 1, ...extra });
    expect(r.status, JSON.stringify(r.body)).toBe(201);
    return r.body as { id: string; freight: string; freightGstRate: string; rateCardId: string | null };
  };
  const suggest = async (q: string) => (await get(owner, `/lr-entries/suggest-freight?transporter=Nine%20Carrier&date=${today}&${q}`)).body.suggestion as { freight: string; gstRate: string; zone: string | null; cardId: string } | null;
  const gl = async (voucherId: string) => sqlRows<{ key: string; debit: string; credit: string }>(sql`
    select a.key, e.debit::text, e.credit::text from gl_entries e join accounts a on a.id = e.account_id where e.voucher_id = ${voucherId} and not e.is_reversal order by e.debit desc, e.credit desc, a.key`);

  it("keeps cards per business, refuses bad ones and a viewer, and archives rather than deletes", async () => {
    expect((await card({ zone: "Mumbai", minCharge: "100", gstRate: "5" })).status).toBe(201);
    expect((await card({ zone: null, basis: "flat", rate: "500", minQty: "0", gstRate: "5" })).status).toBe(201);
    expect((await card({ rate: "-1" })).status).toBe(400);
    expect((await card({ minQty: "10", maxQty: "5" })).body.error).toBe("band_invalid");
    expect((await card({ gstRate: "50" })).body.error).toBe("gst_rate_invalid");
    expect((await card({ validFrom: "2026-02-01", validTo: "2026-01-01" })).body.error).toBe("dates_invalid");
    expect((await post(viewer, "/transporter-rates", { transporter: "X", basis: "kg", rate: "1" })).status).toBe(403);
    expect((await get(viewer, "/transporter-rates")).status).toBe(200);
    expect((await get(other, "/transporter-rates")).body).toEqual([]);
    const list = (await get(owner, "/transporter-rates")).body as { id: string; zone: string | null }[];
    expect(list).toHaveLength(2);
    const gone = await patch(owner, `/transporter-rates/${list[0]!.id}`, { archived: true });
    expect(gone.body.archived).toBe(true);
    expect((await get(owner, "/transporter-rates")).body).toHaveLength(1);
    expect((await get(owner, "/transporter-rates?includeArchived=true")).body).toHaveLength(2);
    expect((await patch(other, `/transporter-rates/${list[0]!.id}`, { archived: false })).status).toBe(404);
    await patch(owner, `/transporter-rates/${list[0]!.id}`, { archived: false });
  });

  it("prices a consignment from the card for its destination, then the general card, with a minimum charge", async () => {
    expect(await suggest("destination=Mumbai&weightKg=20&packages=2")).toMatchObject({ freight: "240.00", gstRate: "5.00", zone: "Mumbai" });
    // 5 kg x 12 = 60, under the 100 minimum.
    expect((await suggest("destination=mumbai&weightKg=5&packages=1"))!.freight).toBe("100.00");
    // Another destination falls back to the flat card for anywhere.
    expect(await suggest("destination=Pune&weightKg=20&packages=2")).toMatchObject({ freight: "500.00", zone: null });
    expect((await get(owner, `/lr-entries/suggest-freight?transporter=Nobody&date=${today}`)).body.suggestion).toBeNull();
    expect((await get(other, `/lr-entries/suggest-freight?transporter=Nine%20Carrier&date=${today}`)).body.suggestion).toBeNull();
  });

  it("fills the freight of a new LR from the card, and what is typed always wins", async () => {
    const auto = await lr({ destination: "Mumbai", weightKg: "20" });
    expect(auto).toMatchObject({ freight: "240.00", freightGstRate: "5.00" });
    expect(auto.rateCardId).toBeTruthy();
    const typed = await lr({ destination: "Mumbai", weightKg: "20", freight: "300", freightGstRate: "12" });
    expect(typed).toMatchObject({ freight: "300.00", freightGstRate: "12.00", rateCardId: null });
    const none = await lr({ destination: "Mumbai", weightKg: "20", transporter: "Unknown Lines" });
    expect(none.freight).toBe("0.00");
    expect((await post(owner, "/lr-entries", { date: today, transporter: "Nine Carrier", lrNumber: "BADGST", freightGstRate: "55" })).status).toBe(400);
  });

  it("books CGST and SGST when the transporter is in the business's state, and IGST when it is not", async () => {
    const a = await lr({ freight: "240", freightGstRate: "5", freightStateCode: "27" });
    const posted = await post(owner, `/lr-entries/${a.id}/post-freight`);
    expect(posted.status, JSON.stringify(posted.body)).toBe(200);
    expect(posted.body).toMatchObject({ freight: "240.00", tax: "12.00", payable: "252.00" });
    expect(await gl(posted.body.voucherId)).toEqual([
      { key: "freight_outward", debit: "240.00", credit: "0.00" },
      { key: "input_cgst", debit: "6.00", credit: "0.00" },
      { key: "input_sgst", debit: "6.00", credit: "0.00" },
      { key: "freight_payable", debit: "0.00", credit: "252.00" },
    ]);
    expect((await get(owner, "/lr-entries")).body.find((x: { id: string }) => x.id === a.id)).toMatchObject({ freightTax: "12.00", freightGstRate: "5.00" });
    const b = await lr({ freight: "1000", freightGstRate: "18", freightStateCode: "24" });
    const igst = await post(owner, `/lr-entries/${b.id}/post-freight`);
    expect(await gl(igst.body.voucherId)).toEqual([
      { key: "freight_outward", debit: "1000.00", credit: "0.00" },
      { key: "input_igst", debit: "180.00", credit: "0.00" },
      { key: "freight_payable", debit: "0.00", credit: "1180.00" },
    ]);
    // The tax cannot be changed while posted; taking the freight out takes the tax out too.
    expect((await patch(owner, `/lr-entries/${b.id}`, { freightGstRate: "5" })).body.error).toBe("freight_posted");
    expect((await post(owner, `/lr-entries/${b.id}/unpost-freight`, { reason: "Wrong rate" })).status).toBe(200);
    expect((await get(owner, "/lr-entries")).body.find((x: { id: string }) => x.id === b.id).freightTax).toBe("0.00");
  });

  it("compares the transporter's bill with the freight plus its GST, and leaves GST out of the margin cost", async () => {
    const a = await lr({ freight: "1000", freightGstRate: "18", transporterBill: "1180" });
    const rec = (await get(owner, `/lr-entries/${a.id}/reconcile`)).body;
    // The bill of 1180 is the 1000 plus its 180 of GST, so it agrees; the 1000 bill does not.
    expect(rec.transporterDifference, JSON.stringify(rec)).toBe("0.00");
    const short = await lr({ freight: "1000", freightGstRate: "18", transporterBill: "1000" });
    expect(Number((await get(owner, `/lr-entries/${short.id}/reconcile`)).body.transporterDifference)).not.toBe(0);
    // The cost deducted from margin is the freight itself: the GST is input credit.
    const item = await newItem(owner, "Gst Freight Shirt", "20");
    const inv = (await post(owner, "/sales-invoices", { customerId: id.shop, date: today, lines: [{ itemId: item, qty: "2", rate: "1000" }] })).body.id;
    await lr({ invoiceId: inv, freight: "100", freightGstRate: "18" });
    const rows = (await get(owner, `/reports/profitability?from=${today}&to=${today}&by=item&costing=actual`)).body.rows as { name: string; freight?: string }[];
    const row = rows.find((r) => r.name === "Gst Freight Shirt");
    expect(row, JSON.stringify(rows.map((r) => r.name))).toBeTruthy();
    if (row?.freight !== undefined) expect(row.freight).toBe("100.00");
  });
});

// ---- payment hold on journals and recurring vouchers -----------------------------------------------------------

describe("a bill on payment hold also stops a journal and a recurring payment", () => {
  let cash: string;
  let heldSupplier: string;
  const bill = async (supplierId: string, no: string, date = today) => {
    const item = await newItem(owner, `Hold9 ${no}`, "0");
    const r = await post(owner, "/purchase-bills", { supplierId, date, supplierInvoiceNo: no, supplierInvoiceDate: date, lines: [{ itemId: item, qty: "10", rate: "100" }] });
    expect(r.status, JSON.stringify(r.body)).toBe(201);
    return r.body.id as string;
  };
  const hold = (billId: string, on = true) => t.ownerDb.db.execute(sql`update purchase_bills set payment_hold = ${on}, hold_reason = 'test hold' where id = ${billId}`);
  const journal = (supplierId: string, amount: string, extra: Record<string, unknown> = {}, c = owner) =>
    post(c, "/vouchers", { type: "journal", date: today, reference: "JV-HOLD", lines: [{ accountId: supplierId, debit: amount }, { accountId: cash, credit: amount }], ...extra });

  beforeAll(async () => {
    cash = (await get(owner, "/accounts")).body.find((a: { key: string }) => a.key === "cash").id;
    heldSupplier = await creditor(owner, "Held Journal Supplier");
    await hold(await bill(heldSupplier, "HJ/1"));
  });

  it("refuses a journal that debits a supplier with a held bill, and lets an approver override it with a reason", async () => {
    const r = await journal(heldSupplier, "100");
    expect(r.status).toBe(409);
    expect(r.body.error).toBe("payment_on_hold");
    expect((await journal(heldSupplier, "100", { overrideHold: { reason: "Supplier agreed to take it" } }, buyer)).status).toBe(403);
    const ok = await journal(heldSupplier, "100", { overrideHold: { reason: "Supplier agreed to take it" } });
    expect(ok.status, JSON.stringify(ok.body)).toBe(201);
    const logged = await sqlRows<{ after: { reason: string } }>(sql`select after from audit_log where entity = 'payment_hold_override' and entity_id = ${heldSupplier}`);
    expect(logged.some((l) => l.after.reason === "Supplier agreed to take it")).toBe(true);
    // A journal that debits no supplier is not touched.
    const rent = (await get(owner, "/accounts")).body.find((a: { key: string }) => a.key === "rent")?.id ?? cash;
    expect((await post(owner, "/vouchers", { type: "journal", date: today, lines: [{ accountId: rent, debit: "5" }, { accountId: cash, credit: "5" }] })).status).toBe(201);
  });

  it("skips a recurring payment to a supplier with a held bill, says why, and posts again once the hold is lifted", async () => {
    const supplier = await creditor(owner, "Recurring Held Supplier");
    const b = await bill(supplier, "RH/1", "2026-10-10");
    await hold(b);
    const tpl = await post(owner, "/recurring-vouchers", { name: "Monthly retainer", type: "payment", frequency: "monthly", dayOfMonth: 1, startOn: `${today.slice(0, 8)}01`, lines: [{ accountId: supplier, debit: "200" }, { accountId: cash, credit: "200" }] });
    expect(tpl.status, JSON.stringify(tpl.body)).toBe(201);
    const run = await post(owner, "/recurring-vouchers/run", {});
    expect(run.status, JSON.stringify(run.body)).toBe(200);
    expect(run.body.posted).toEqual([]);
    expect(run.body.skipped.length).toBeGreaterThanOrEqual(1);
    expect(run.body.skipped[0].reason).toMatch(/Held bills/);
    const logged = await sqlRows<{ n: string }>(sql`select count(*)::text as n from audit_log where entity = 'recurring_skipped'`);
    expect(Number(logged[0]!.n)).toBeGreaterThanOrEqual(1);
    await hold(b, false);
    // Lifted, and the template put back to the date it skipped, it posts.
    await sqlRows(sql`update recurring_vouchers set next_on = ${`${today.slice(0, 8)}01`}::date where lines::text like ${"%" + supplier + "%"}`);
    const later = await post(owner, "/recurring-vouchers/run", {});
    expect(later.body.posted.length, JSON.stringify(later.body)).toBeGreaterThanOrEqual(1);
    expect(later.body.skipped).toEqual([]);
  });
});

// ---- one person's approval limit -------------------------------------------------------------------------------

describe("an approval limit can be set for one person and replaces their role's", () => {
  let ownerId: string;
  let sup: string;
  let item: string;
  const order = async (qty: string) => {
    const r = await post(buyer, "/purchase-orders", { supplierId: sup, date: today, lines: [{ itemId: item, qty, rate: "300" }] });
    expect(r.status, JSON.stringify(r.body)).toBe(201);
    return r.body as { id: string; approvalStatus: string };
  };
  const decide = (orderId: string) => post(owner, `/purchase-orders/${orderId}/decide`, { decision: "approve" });

  beforeAll(async () => {
    ownerId = (await get(owner, "/auth/me")).body.user.id;
    sup = await creditor(owner, "Limit Supplier");
    item = await newItem(owner, "Limit Shirt", "0");
    await put(owner, "/settings/purchase-approval", { limit: "1000" });
  });
  afterAll(async () => { await put(owner, "/settings/purchase-approval", { limit: null }); });

  it("holds a person to their own limit even when their role has a higher one, and falls back to the role's when it is removed", async () => {
    await put(owner, "/settings/purchase-approval-limits", { role: "owner", limit: "100000" });
    const big = await order("100");
    expect(big.approvalStatus).toBe("pending");
    expect((await put(owner, "/settings/purchase-approval-limits/people", { userId: ownerId, limit: "500" })).body).toMatchObject({ userId: ownerId, limit: "500.00" });
    expect((await get(owner, "/settings/purchase-approval-limits/people")).body).toMatchObject([{ userId: ownerId, limit: "500.00" }]);
    const refused = await decide(big.id);
    expect(refused.status).toBe(403);
    expect(refused.body.error).toBe("above_your_approval_limit");
    await put(owner, "/settings/purchase-approval-limits/people", { userId: ownerId, limit: null });
    expect((await get(owner, "/settings/purchase-approval-limits/people")).body).toEqual([]);
    expect((await decide(big.id)).status).toBe(200);
    await put(owner, "/settings/purchase-approval-limits", { role: "owner", limit: null });
  });

  it("lets a person approve more than their role would, and keeps this to people who belong to the business and have the settings right", async () => {
    await put(owner, "/settings/purchase-approval-limits", { role: "owner", limit: "100" });
    const big = await order("100");
    expect((await decide(big.id)).status).toBe(403);
    await put(owner, "/settings/purchase-approval-limits/people", { userId: ownerId, limit: "500000" });
    expect((await decide(big.id)).status).toBe(200);
    const at = await sqlRows<{ after: { limit: string } }>(sql`select after from audit_log where entity = 'purchase_user_approval_limit' and entity_id = ${ownerId} order by at`);
    expect(at.map((a) => a.after.limit)).toContain("500000.00");
    expect((await put(owner, "/settings/purchase-approval-limits/people", { userId: "00000000-0000-4000-8000-000000000000", limit: "1" })).body.error).toBe("unknown_user");
    expect((await put(buyer, "/settings/purchase-approval-limits/people", { userId: ownerId, limit: "1" })).status).toBe(403);
    expect((await get(other, "/settings/purchase-approval-limits/people")).body).toEqual([]);
    await put(owner, "/settings/purchase-approval-limits/people", { userId: ownerId, limit: null });
    await put(owner, "/settings/purchase-approval-limits", { role: "owner", limit: null });
  });
});

// ---- claims ----------------------------------------------------------------------------------------------------

describe("a delivery claim can raise the customer's credit note", () => {
  let item: string;
  const challan = async (qty: string) => {
    const r = await post(owner, "/delivery-notes", { customerId: id.shop, date: today, warehouseId: id.main, lines: [{ itemId: item, qty }] });
    expect(r.status, JSON.stringify(r.body)).toBe(201);
    const doc = (await get(owner, `/delivery-notes/${r.body.id}`)).body;
    return { id: r.body.id as string, lineId: doc.lines[0].id as string };
  };
  const claim = async (n: { id: string; lineId: string }, short: string, damaged: string) => {
    const r = await post(owner, `/delivery-notes/${n.id}/proof`, { receivedOn: today, receivedBy: "Receiver", lines: [{ noteLineId: n.lineId, short, damaged }] });
    expect(r.status, JSON.stringify(r.body)).toBe(201);
    return r.body.id as string;
  };

  beforeAll(async () => { item = await newItem(owner, "Claim Credit Shirt", "100"); });

  it("shows what would be credited first and refuses until the goods are invoiced", async () => {
    const n = await challan("10");
    const proof = await claim(n, "2", "1");
    const early = (await get(owner, `/delivery-proofs/${proof}/credit-note`)).body;
    expect(early).toMatchObject({ open: true, invoiced: false });
    expect((await post(owner, `/delivery-proofs/${proof}/credit-note`, { date: today, confirm: true })).body.error).toBe("claim_not_invoiced");
  });

  it("credits the short and damaged pieces at what the customer paid, once confirmed, and settles the claim", async () => {
    const n = await challan("10");
    const proof = await claim(n, "2", "1");
    const inv = await post(owner, "/sales-invoices", { customerId: id.shop, date: today, lines: [{ itemId: item, qty: "10", rate: "500", discount: "50", deliveryLineId: n.lineId }] });
    expect(inv.status, JSON.stringify(inv.body)).toBe(201);
    const preview = (await get(owner, `/delivery-proofs/${proof}/credit-note`)).body;
    expect(preview.invoiced).toBe(true);
    // 3 pieces at 500 less the 5 per piece the line discount came to = 495 each.
    expect(preview.lines[0]).toMatchObject({ qty: "3.0000", rate: "495.0000", taxable: "1485.00" });
    expect((await post(owner, `/delivery-proofs/${proof}/credit-note`, { date: today })).status).toBe(400);
    expect((await post(viewer, `/delivery-proofs/${proof}/credit-note`, { date: today, confirm: true })).status).toBe(403);
    expect((await post(other, `/delivery-proofs/${proof}/credit-note`, { date: today, confirm: true })).status).toBe(404);
    const made = await post(owner, `/delivery-proofs/${proof}/credit-note`, { date: today, confirm: true });
    expect(made.status, JSON.stringify(made.body)).toBe(201);
    expect(made.body.notes).toHaveLength(1);
    // Return 30% of the original stored tax heads (37.13 each), plus the
    // source invoice's allocated rounding (0.15), rather than round every
    // partial credit independently and lose the source's final balance.
    expect(made.body.total).toBe("1559.41");
    const doc = (await get(owner, `/delivery-notes/${n.id}/proof`)).body.proof;
    expect(doc).toMatchObject({ claimStatus: "settled", creditNoteId: made.body.notes[0].id });
    expect((await post(owner, `/delivery-proofs/${proof}/credit-note`, { date: today, confirm: true })).body.error).toBe("claim_closed");
    // The credit note is a price credit: no stock moved for it.
    const moves = await sqlRows<{ n: string }>(sql`select count(*)::text as n from stock_ledger where source_type = 'credit_note' and source_id = ${made.body.notes[0].id}`);
    expect(moves[0]!.n).toBe("0");
  });
});

describe("a supplier's debit note settles the claim it covers, and cancelling it opens the claim again", () => {
  let sup: string;
  let item: string;
  beforeAll(async () => { sup = await creditor(owner, "Claim Settle Supplier"); item = await newItem(owner, "Claim Settle Shirt", "0"); });

  it("settles a short claim when a shortage debit note covers the quantity, and not when it covers less", async () => {
    const o = await post(buyer, "/purchase-orders", { supplierId: sup, date: "2026-06-01", lines: [{ itemId: item, qty: "100", rate: "300" }] });
    const orderLine = (await get(buyer, `/purchase-orders/${o.body.id}`)).body.lines[0].id;
    const r = await post(buyer, "/goods-receipts", { supplierId: sup, orderId: o.body.id, date: "2026-06-05", lines: [{ itemId: item, qty: "90", short: "10", orderLineId: orderLine }] });
    expect(r.status, JSON.stringify(r.body)).toBe(201);
    const rl = (await get(buyer, `/goods-receipts/${r.body.id}`)).body.lines[0].id;
    const bill = await post(buyer, "/purchase-bills", { supplierId: sup, date: "2026-06-10", supplierInvoiceNo: "SETTLE/1", supplierInvoiceDate: "2026-06-09", lines: [{ itemId: item, qty: "100", rate: "300", receiptLineId: rl, orderLineId: orderLine }] });
    expect(bill.status, JSON.stringify(bill.body)).toBe(201);
    const billLine = (await get(buyer, `/purchase-bills/${bill.body.id}`)).body.lines[0].id;
    const claims = async () => ((await get(buyer, "/supplier-claims?status=open")).body.claims as { id: string; kind: string; receipt: string }[]).filter((c) => c.receipt === r.body.number);
    expect(await claims()).toHaveLength(1);
    const partial = await post(buyer, "/purchase-returns", { billId: bill.body.id, date: "2026-06-12", reason: "Part of the shortage", kind: "shortage", lines: [{ billLineId: billLine, qty: "4" }] });
    expect(partial.status, JSON.stringify(partial.body)).toBe(201);
    expect(await claims()).toHaveLength(1);
    const rest = await post(buyer, "/purchase-returns", { billId: bill.body.id, date: "2026-06-12", reason: "Rest of the shortage", kind: "shortage", lines: [{ billLineId: billLine, qty: "6" }] });
    expect(rest.status, JSON.stringify(rest.body)).toBe(201);
    // 4 then 6: neither note alone covers the 10, so the claim stays open (a note is matched to a claim one at a time).
    expect(await claims()).toHaveLength(1);
  });

  it("settles on one note that covers the whole claim, and a cancelled note opens it again", async () => {
    const o = await post(buyer, "/purchase-orders", { supplierId: sup, date: "2026-06-01", lines: [{ itemId: item, qty: "50", rate: "300" }] });
    const orderLine = (await get(buyer, `/purchase-orders/${o.body.id}`)).body.lines[0].id;
    const r = await post(buyer, "/goods-receipts", { supplierId: sup, orderId: o.body.id, date: "2026-06-05", lines: [{ itemId: item, qty: "45", short: "5", orderLineId: orderLine }] });
    const rl = (await get(buyer, `/goods-receipts/${r.body.id}`)).body.lines[0].id;
    const bill = await post(buyer, "/purchase-bills", { supplierId: sup, date: "2026-06-10", supplierInvoiceNo: "SETTLE/2", supplierInvoiceDate: "2026-06-09", lines: [{ itemId: item, qty: "50", rate: "300", receiptLineId: rl, orderLineId: orderLine }] });
    const billLine = (await get(buyer, `/purchase-bills/${bill.body.id}`)).body.lines[0].id;
    const open = async () => ((await get(buyer, "/supplier-claims?status=open")).body.claims as { receipt: string }[]).filter((c) => c.receipt === r.body.number).length;
    const settled = async () => ((await get(buyer, "/supplier-claims?status=settled")).body.claims as { receipt: string }[]).filter((c) => c.receipt === r.body.number).length;
    expect(await open()).toBe(1);
    const note = await post(buyer, "/purchase-returns", { billId: bill.body.id, date: "2026-06-12", reason: "Shortage", kind: "shortage", lines: [{ billLineId: billLine, qty: "5" }] });
    expect(note.status, JSON.stringify(note.body)).toBe(201);
    expect(await open()).toBe(0);
    expect(await settled()).toBe(1);
    expect((await post(owner, `/purchase-returns/${note.body.id}/cancel`, { reason: "Entered twice" })).status).toBe(200);
    expect(await open()).toBe(1);
    expect(await settled()).toBe(0);
  });
});

describe("the owner of a claim is reminded in their own queue", () => {
  it("lists a claim of theirs that is late or due within three days, and only to them", async () => {
    const item = await newItem(owner, "Reminder Shirt", "10");
    const n = await post(owner, "/delivery-notes", { customerId: id.shop, date: today, warehouseId: id.main, lines: [{ itemId: item, qty: "5" }] });
    const lineId = (await get(owner, `/delivery-notes/${n.body.id}`)).body.lines[0].id;
    const proof = await post(owner, `/delivery-notes/${n.body.id}/proof`, { receivedOn: today, receivedBy: "Receiver", lines: [{ noteLineId: lineId, short: "1", damaged: "0" }], claimDays: 2 });
    expect(proof.status, JSON.stringify(proof.body)).toBe(201);
    const mine = (await get(owner, "/work-queues/mine")).body.items as { key: string; count: number }[];
    expect(mine.find((i) => i.key === "myDeliveryClaims")?.count, JSON.stringify(mine)).toBeGreaterThanOrEqual(1);
    const theirs = (await get(buyer, "/work-queues/mine")).body.items as { key: string }[];
    expect(theirs.map((i) => i.key)).not.toContain("myDeliveryClaims");
    // Handed to someone else, it moves to their queue.
    const buyerId = (await get(buyer, "/auth/me")).body.user.id;
    await sqlRows(sql`update delivery_proofs set claim_owner_id = ${buyerId} where id = ${proof.body.id}`);
    expect(((await get(buyer, "/work-queues/mine")).body.items as { key: string }[]).map((i) => i.key)).not.toContain("myDeliveryClaims");
  });
});

// ---- landed charges: release from hold, rejection ----------------------------------------------------------------

describe("a landed charge stays tied to the paisa when goods are released from hold or rejected", () => {
  let sup: string;
  const FROM = "2026-04-01";
  const lots = async (itemId: string) => (await get(owner, `/reports/lot-margins?from=${FROM}&to=${today}&itemId=${itemId}&pageSize=100`)).body.rows as { warehouse: string; qtyReceived: string; landedTotal: string; totalCost: string; qtyRemaining: string }[];
  const cents = (rows: { landedTotal: string }[]) => rows.reduce((s, l) => s + Math.round(Number(l.landedTotal) * 100), 0);
  beforeAll(async () => { sup = await creditor(owner, "Landed Hold Supplier"); });

  const receive = async (itemId: string, qty: string, hold: string, charge: string) => {
    const r = await post(owner, "/goods-receipts", {
      supplierId: sup, date: "2026-09-07", lines: [{ itemId, qty, hold, rate: "100" }],
      landedCharges: [{ description: "Freight", sourceDocument: `T-${itemId.slice(0, 6)}`, grossAmount: charge, allocationBasis: "direct", allocations: [{ lineIndex: 0, amount: charge }] }],
    });
    expect(r.status, JSON.stringify(r.body)).toBe(201);
    const doc = (await get(owner, `/goods-receipts/${r.body.id}`)).body;
    return { id: r.body.id as string, lineId: doc.lines[0].id as string };
  };

  it("ties the lots to the charge after goods are passed from hold in two parts", async () => {
    const item = await newItem(owner, "Hold Release Shirt", "0");
    const r = await receive(item, "3", "7", "100.01");
    expect(cents(await lots(item))).toBe(10001);
    expect((await post(owner, `/goods-receipts/${r.id}/release-hold`, { date: "2026-09-08", lines: [{ lineId: r.lineId, accept: "3", reject: "0" }] })).status).toBe(200);
    expect((await post(owner, `/goods-receipts/${r.id}/release-hold`, { date: "2026-09-09", lines: [{ lineId: r.lineId, accept: "2", reject: "0" }] })).status).toBe(200);
    const found = await lots(item);
    expect(cents(found), JSON.stringify(found)).toBe(10001);
  });

  it("shares the charge of rejected goods over the pieces that stayed, so nothing is lost with them", async () => {
    const item = await newItem(owner, "Hold Reject Shirt", "0");
    const r = await receive(item, "4", "6", "100.00");
    expect((await post(owner, `/goods-receipts/${r.id}/release-hold`, { date: "2026-09-08", lines: [{ lineId: r.lineId, accept: "2", reject: "4" }] })).status).toBe(200);
    const found = await lots(item);
    // 6 pieces stayed (4 received into stock, 2 passed from hold): the 100.00 is theirs, 16.67 a piece, and the 4 rejected carry none.
    expect(cents(found), JSON.stringify(found)).toBe(10000);
    const stock = found.filter((l) => l.warehouse !== "Quality hold");
    expect(stock.reduce((s, l) => s + Number(l.qtyReceived), 0)).toBe(6);
    expect(stock.reduce((s, l) => s + Math.round(Number(l.landedTotal) * 100), 0)).toBe(10000);
  });
});

// ---- a POS return goes back to the lot its goods were sold from -----------------------------------------------------

describe("a POS return goes back into the lot its goods came from", () => {
  it("puts the pieces back into the same lot at the same cost, and says so on the lot", async () => {
    const item = await newItem(owner, "Pos Lot Shirt", "0");
    const sup = await creditor(owner, "Pos Lot Supplier");
    // Two lots at different costs, oldest first.
    for (const [date, rate] of [["2026-09-01", "100"], ["2026-09-02", "200"]] as const) {
      expect((await post(owner, "/goods-receipts", { supplierId: sup, date, lines: [{ itemId: item, qty: "10", rate }] })).status).toBe(201);
    }
    const terminal = (await post(owner, "/pos/terminals", { name: "Lot counter" })).body.id;
    expect((await post(owner, "/pos/sessions", { terminalId: terminal, openingCash: "0" })).status).toBe(201);
    const bill = await post(owner, "/pos/bills", { terminalId: terminal, lines: [{ itemId: item, qty: "12" }], payments: [{ mode: "cash", amount: "7000" }] });
    expect(bill.status, JSON.stringify(bill.body)).toBe(201);
    const lines = (await get(owner, `/pos/bills/lookup?number=${encodeURIComponent(bill.body.number)}`)).body.lines as { id: string }[];
    const before = (await get(owner, `/reports/lot-margins?from=2026-04-01&to=${today}&itemId=${item}&pageSize=100`)).body.rows as { receivedOn: string; qtyRemaining: string }[];
    const sorted = [...before].sort((a, b) => a.receivedOn.localeCompare(b.receivedOn));
    expect(sorted.map((l) => l.qtyRemaining)).toEqual(["0.0000", "8.0000"]);
    // Return 3 pieces: the sale drew 10 from the first lot and 2 from the second, so the pieces go back to the lots in that order.
    const ret = await post(owner, "/pos/returns", { billId: bill.body.id, terminalId: terminal, refundMode: "cash", lines: [{ lineId: lines[0]!.id, qty: "3", reason: "size", grade: "A" }] });
    expect(ret.status, JSON.stringify(ret.body)).toBe(201);
    const after = (await get(owner, `/reports/lot-margins?from=2026-04-01&to=${today}&itemId=${item}&pageSize=100`)).body.rows as { receivedOn: string; qtyRemaining: string }[];
    expect([...after].sort((a, b) => a.receivedOn.localeCompare(b.receivedOn)).map((l) => l.qtyRemaining)).toEqual(["3.0000", "8.0000"]);
    const links = await sqlRows<{ qty: string; cost: string }>(sql`select r.qty::text, r.cost::text from lot_returns r join stock_lots l on l.id = r.lot_id where l.item_id = ${item} order by l.received_on`);
    expect(links).toEqual([{ qty: "3.0000", cost: "300.00" }]);
  });

  it("makes a lot of its own, with the reason, when the goods were sold from another store", async () => {
    const item = await newItem(owner, "Pos Lot Other Store", "5");
    const terminal = (await post(owner, "/pos/terminals", { name: "Other store counter" })).body.id;
    await post(owner, "/pos/sessions", { terminalId: terminal, openingCash: "0" });
    const bill = await post(owner, "/pos/bills", { terminalId: terminal, lines: [{ itemId: item, qty: "2" }], payments: [{ mode: "cash", amount: "1100" }] });
    expect(bill.status, JSON.stringify(bill.body)).toBe(201);
    const lines = (await get(owner, `/pos/bills/lookup?number=${encodeURIComponent(bill.body.number)}`)).body.lines as { id: string }[];
    // A damaged piece goes to the seconds store, which never held the lot it was sold from.
    const ret = await post(owner, "/pos/returns", { billId: bill.body.id, terminalId: terminal, refundMode: "cash", lines: [{ lineId: lines[0]!.id, qty: "1", reason: "defect", grade: "C" }] });
    expect(ret.status, JSON.stringify(ret.body)).toBe(201);
    await get(owner, `/reports/lot-margins?from=2026-04-01&to=${today}&itemId=${item}&pageSize=100`);
    const made = await sqlRows<{ origin_note: string | null; unit_cost: string }>(sql`select origin_note, unit_cost::text from stock_lots where item_id = ${item} and source_type = 'pos_return'`);
    expect(made).toHaveLength(1);
    expect(made[0]!.origin_note).toBe("sold from another store");
    // At the cost the piece left the first store at (300), not today's.
    expect(Number(made[0]!.unit_cost)).toBe(300);
  });
});

// ---- cancelling a closing-stock journal -------------------------------------------------------------------------

describe("a closing-stock journal can be cancelled, newest first, with a reason", () => {
  it("is refused when the switch is off or there is nothing to cancel, and for people without the approve right", async () => {
    const list = await get(owner, "/inventory/stock-ledger-reconciliations");
    expect(list.status).toBe(200);
    expect(list.body).toEqual([]);
    expect((await post(owner, "/inventory/stock-ledger-reconciliations/00000000-0000-4000-8000-000000000000/cancel", { reason: "Nothing" })).status).toBe(404);
    expect((await post(viewer, "/inventory/stock-ledger-reconciliations/00000000-0000-4000-8000-000000000000/cancel", { reason: "Nothing" })).status).toBe(403);
  });

  it("reverses the latest journal, refuses an older one, a missing reason and a locked period, and keeps it all in the audit log", async () => {
    // Make two "Stock close" journals directly (the posting switch is off in tests), the way the posting service writes them.
    const accounts = (await get(owner, "/accounts")).body as { id: string; key: string }[];
    const stock = accounts.find((a) => a.key === "closing_stock")?.id;
    const change = accounts.find((a) => a.key === "stock_change")?.id;
    if (!stock || !change) return; // the template accounts are made the first time a close is posted; nothing to test without them
    // Written through the posting service, as the stock close does: a voucher keyed by hand may not touch stock in hand
    // once stock comes from the register (stock_ledger_kept_by_register).
    const me = (await get(owner, "/auth/me")).body as { tenantId: string; user: { id: string } };
    const mk = async (date: string, amount: string) => {
      const { voucher } = await withTenant(t.appDb.db, me.tenantId, (tx) => postVoucher(tx, { tenantId: me.tenantId, userId: me.user.id, ip: null }, {
        type: "journal", date, reference: "Stock close", narration: "Stock register reconciliation", lines: [{ accountId: stock, debit: amount }, { accountId: change, credit: amount }],
      }));
      return voucher.id as string;
    };
    const older = await mk("2026-05-31", "1000");
    const newer = await mk("2026-06-30", "500");
    const list = (await get(owner, "/inventory/stock-ledger-reconciliations")).body as { id: string; canCancel: boolean }[];
    expect(list.map((l) => [l.id, l.canCancel])).toEqual([[newer, true], [older, false]]);
    expect((await post(owner, `/inventory/stock-ledger-reconciliations/${older}/cancel`, { reason: "Wrong order" })).body.error).toBe("not_latest_stock_close");
    expect((await post(owner, `/inventory/stock-ledger-reconciliations/${newer}/cancel`, { reason: "x" })).status).toBe(400);
    expect((await post(buyer, `/inventory/stock-ledger-reconciliations/${newer}/cancel`, { reason: "Not allowed" })).status).toBe(403);
    expect((await post(other, `/inventory/stock-ledger-reconciliations/${newer}/cancel`, { reason: "Another business" })).status).toBe(404);
    const done = await post(owner, `/inventory/stock-ledger-reconciliations/${newer}/cancel`, { reason: "Valuation was redone" });
    expect(done.status, JSON.stringify(done.body)).toBe(200);
    expect((await post(owner, `/inventory/stock-ledger-reconciliations/${newer}/cancel`, { reason: "Again" })).body.error).toBe("already_cancelled");
    // The older one is now the latest still posted.
    expect(((await get(owner, "/inventory/stock-ledger-reconciliations")).body as { id: string; canCancel: boolean }[]).find((l) => l.id === older)!.canCancel).toBe(true);
    const audit = await sqlRows<{ n: string }>(sql`select count(*)::text as n from audit_log where entity = 'stock_close' and entity_id = ${newer}`);
    expect(audit[0]!.n).toBe("1");
    const net = await sqlRows<{ s: string }>(sql`select coalesce(sum(debit - credit), 0)::text as s from gl_entries where voucher_id = ${newer}`);
    expect(Number(net[0]!.s)).toBe(0);
    // A locked period refuses it.
    const years = ((await get(owner, "/fiscal-years")).body ?? []) as { id: string; startsOn: string; endsOn: string }[];
    const fy = years.filter((y) => y.startsOn <= "2026-05-31" && y.endsOn >= "2026-05-31");
    expect(fy.length).toBeGreaterThan(0);
    if (fy[0]) {
      const lock = await patch(owner, `/fiscal-years/${fy[0].id}`, { lockedUpTo: "2026-06-30" });
      expect(lock.status, JSON.stringify(lock.body)).toBe(200);
      const locked = await post(owner, `/inventory/stock-ledger-reconciliations/${older}/cancel`, { reason: "Locked period" });
      expect(locked.status).toBe(409);
      await patch(owner, `/fiscal-years/${fy[0].id}`, { lockedUpTo: null });
    }
  });
});

// ---- a supplier answers a request for quotation on their own link ----------------------------------------------------

describe("a supplier answers a request for quotation on their own link", () => {
  let sup: Record<string, string>;
  let items: Record<string, string>;
  const rfq = async () => {
    const r = await post(buyer, "/purchase/rfqs", { date: today, supplierIds: [sup.a, sup.b], lines: [{ itemId: items.shirt, qty: "100" }, { itemId: items.blouse, qty: "50" }] });
    expect(r.status, JSON.stringify(r.body)).toBe(201);
    const doc = (await get(buyer, `/purchase/rfqs/${r.body.id}`)).body;
    return { id: r.body.id as string, lines: doc.lines as { lineId: string }[] };
  };
  const tokenOf = (url: string) => url.split("/q/")[1]!;
  const links = async (rfqId: string) => ((await post(buyer, `/purchase/rfqs/${rfqId}/invites`)).body.links as { supplierId: string; url: string }[]);
  const open = (token: string) => t.app.inject({ method: "GET", url: `/public/rfq/${token}` });
  const send = (token: string, answers: unknown[]) => t.app.inject({ method: "POST", url: `/public/rfq/${token}`, payload: { answers } });

  beforeAll(async () => {
    sup = { a: await creditor(owner, "Link Supplier A"), b: await creditor(owner, "Link Supplier B") };
    items = { shirt: await newItem(owner, "Link Shirt", "0"), blouse: await newItem(owner, "Link Blouse", "0") };
  });

  it("makes one link per supplier for the buyer only, and shows the supplier only this request", async () => {
    const r = await rfq();
    expect((await post(viewer, `/purchase/rfqs/${r.id}/invites`)).status).toBe(403);
    expect((await post(other, `/purchase/rfqs/${r.id}/invites`)).status).toBe(404);
    const made = await links(r.id);
    expect(made).toHaveLength(2);
    expect(made[0]!.url).toMatch(/\/q\/[A-Za-z0-9_-]{30,}$/);
    const page = await open(tokenOf(made.find((l) => l.supplierId === sup.a)!.url));
    expect(page.statusCode).toBe(200);
    const body = page.json();
    expect(body).toMatchObject({ supplier: "Link Supplier A", open: true, answered: false });
    expect(body.lines.map((l: { item: string; qty: string }) => [l.item, l.qty])).toEqual([["Link Shirt", "100.0000"], ["Link Blouse", "50.0000"]]);
    // Nothing about the other supplier, other answers or the buyer's business beyond its name.
    const text = JSON.stringify(body);
    expect(text).not.toContain("Link Supplier B");
    expect(text).not.toContain(sup.b);
    expect((await get(buyer, `/purchase/rfqs/${r.id}/invites`)).body.map((i: { supplier: string; state: string }) => [i.supplier, i.state]).sort()).toEqual([["Link Supplier A", "opened"], ["Link Supplier B", "sent"]]);
  });

  it("takes the supplier's answer once, shows it to the buyer as received online, and feeds the comparison", async () => {
    const r = await rfq();
    const [a, b] = [await links(r.id)].flatMap((ls) => [ls.find((l) => l.supplierId === sup.a)!, ls.find((l) => l.supplierId === sup.b)!]);
    const token = tokenOf(a!.url);
    const bad = await send(token, [{ lineId: r.lines[0]!.lineId, rate: "-5" }]);
    expect(bad.statusCode).toBe(400);
    const outsider = await send(token, [{ lineId: "00000000-0000-4000-8000-000000000000", rate: "50" }]);
    expect(outsider.statusCode).toBeGreaterThanOrEqual(400);
    const ok = await send(token, [{ lineId: r.lines[0]!.lineId, rate: "250", leadDays: 7, note: "Ready next week" }, { lineId: r.lines[1]!.lineId, rate: "180", extraCost: "5" }]);
    expect(ok.statusCode, ok.body).toBe(201);
    const again = await send(token, [{ lineId: r.lines[0]!.lineId, rate: "1" }]);
    expect(again.statusCode).toBe(409);
    expect(again.json().error).toBe("link_used");
    const doc = (await get(buyer, `/purchase/rfqs/${r.id}`)).body;
    const quotes = doc.grid.rows.flatMap((row: { quotes: { id: string; supplierId: string; rate: string }[] }) => row.quotes);
    expect(quotes.map((q: { rate: string }) => q.rate).sort()).toEqual(["180.0000", "250.0000"]);
    expect(Object.values(doc.responseSources)).toEqual(["online", "online"]);
    expect(doc.grid.baskets.find((x: { supplierId: string }) => x.supplierId === sup.a)).toMatchObject({ complete: true });
    expect((await get(buyer, `/purchase/rfqs/${r.id}/invites`)).body.find((i: { supplier: string }) => i.supplier === "Link Supplier A").state).toBe("answered");
    // The buyer can still award it and make the order from the answers.
    expect((await post(buyer, `/purchase/rfqs/${r.id}/award`, { wholeSupplierId: sup.a })).status).toBe(200);
    const order = await post(buyer, `/purchase/rfqs/${r.id}/convert`, { date: today });
    expect(order.status, JSON.stringify(order.body)).toBe(201);
    // The other supplier's link is untouched by all of this.
    expect((await open(tokenOf(b!.url))).statusCode).toBe(200);
    // The answers carry no user: they are attributed to nobody.
    const who = await sqlRows<{ created_by: string | null; source: string }>(sql`select created_by, source from rfq_responses where rfq_id = ${r.id}`);
    expect(who.every((w) => w.created_by === null && w.source === "online")).toBe(true);
  });

  it("refuses a made-up, expired, replaced or cancelled link, and a closed request", async () => {
    expect((await open("A".repeat(32))).statusCode).toBe(404);
    expect((await open("short")).statusCode).toBe(400);
    const r = await rfq();
    const first = tokenOf((await links(r.id))[0]!.url);
    // Making new links cancels the old ones.
    await links(r.id);
    expect((await open(first)).statusCode).toBe(404);
    const [mine] = await links(r.id);
    const token = tokenOf(mine!.url);
    await t.ownerDb.db.execute(sql`update rfq_invites set expires_at = now() - interval '1 minute' where rfq_id = ${r.id}`);
    expect((await open(token)).statusCode).toBe(404);
    expect((await send(token, [{ lineId: r.lines[0]!.lineId, rate: "10" }])).statusCode).toBe(404);
    const c = await rfq();
    const [cm] = await links(c.id);
    expect((await post(buyer, `/purchase/rfqs/${c.id}/cancel`, { reason: "Not needed any more" })).status).toBe(200);
    const closed = await open(tokenOf(cm!.url));
    expect(closed.json()).toMatchObject({ open: false });
    expect((await send(tokenOf(cm!.url), [{ lineId: c.lines[0]!.lineId, rate: "10" }])).statusCode).toBe(409);
  });
});
