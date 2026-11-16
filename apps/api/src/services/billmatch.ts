import { and, eq, gte, lte, sql } from "drizzle-orm";
import { tables, type Tx } from "@varchasv/db";
import { billMatchStatus, dec, matchLine, money, type MatchFlag, type MatchTolerance } from "@varchasv/domain";
import { audit } from "../lib/audit.js";
import { badRequest, conflict, notFound } from "../lib/errors.js";
import { resolveCompany } from "./accounting.js";
import { readPrefs } from "./prefsread.js";

interface Actor { tenantId: string; userId: string; ip?: string | undefined }

/** What the business allows before a bill is flagged, and whether a flagged bill is held for payment. */
export async function matchSettings(tx: Tx, companyId: string) {
  const p = await readPrefs(tx, companyId);
  const tolerance: MatchTolerance = { qtyPct: String(p["txn.matchQtyTolerancePct"] ?? "0"), ratePct: String(p["txn.matchRateTolerancePct"] ?? "0"), amount: String(p["txn.matchAmountTolerance"] ?? "0") };
  return { tolerance, hold: p["txn.holdMismatchedBills"] !== false };
}

const BILL_FLAGS: MatchFlag[] = ["billed_more_than_received", "rate_differs", "rate_differs_from_receipt", "tax_rate_differs"];

export interface BillLineMatch {
  billId: string; lineId: string; lineNo: number; flags: MatchFlag[]; status: "matched" | "open" | "exception";
  rateDifference: string; receiptRateDifference: string; taxDifference: string; excessBilled: string; billedRate: string; orderRate: string | null; receiptRate: string | null;
  billedGstRate: string; orderGstRate: string | null;
}

type Row = {
  bill_id: string; line_id: string; line_no: number; qty: string; returned_qty: string; taxable: string; tax: string; bgst: string;
  pol_id: string | null; pol_taxable: string | null; pol_qty: string | null; pgst: string | null; pol_received: string | null;
  rl_id: string | null; rl_rate: string | null; rl_qty: string | null; rl_hold: string | null;
};

/**
 * Each bill line checked against the order line and the receipt line it was raised on: quantity billed against received, the rate against the order and
 * against what the goods were received at, and the tax rate against the order. Lines raised on neither are not checked. Reads only.
 */
export async function computeBillMatch(tx: Tx, billIds: string[], tolerance: MatchTolerance) {
  const out = new Map<string, BillLineMatch[]>();
  if (!billIds.length) return out;
  const ids = sql.join(billIds.map((i) => sql`${i}`), sql`, `);
  const rows = [...await tx.execute<Row>(sql`
    select bl.bill_id, bl.id as line_id, bl.line_no, bl.qty::text, bl.returned_qty::text, bl.taxable::text, (bl.cgst + bl.sgst + bl.utgst + bl.igst)::text as tax, bl.gst_rate::text as bgst,
      pol.id as pol_id, pol.taxable::text as pol_taxable, pol.qty::text as pol_qty, pol.gst_rate::text as pgst, pol.received_qty::text as pol_received,
      rl.id as rl_id, rl.rate::text as rl_rate, rl.qty::text as rl_qty, rl.hold_qty::text as rl_hold
    from purchase_bill_lines bl
      left join purchase_order_lines pol on pol.id = bl.order_line_id
      left join goods_receipt_lines rl on rl.id = bl.receipt_line_id
    where bl.bill_id in (${ids}) and (bl.order_line_id is not null or bl.receipt_line_id is not null)
    order by bl.bill_id, bl.line_no`)];
  for (const r of rows) {
    const billedQty = dec(r.qty).minus(r.returned_qty);
    if (!billedQty.gt(0)) continue;
    const share = billedQty.div(r.qty);
    const billedTaxable = dec(r.taxable).times(share);
    const billedRate = billedTaxable.div(billedQty);
    const orderRate = r.pol_id && dec(r.pol_qty!).gt(0) ? dec(r.pol_taxable!).div(r.pol_qty!) : r.rl_rate ? dec(r.rl_rate) : null;
    const received = r.rl_id ? dec(r.rl_qty!).plus(r.rl_hold ?? 0) : dec(r.pol_received ?? 0);
    const m = matchLine({
      ordered: r.pol_qty ?? received, received, billed: billedQty, orderRate: orderRate ?? billedRate, billedRate, receiptRate: r.pol_id && r.rl_rate ? r.rl_rate : null,
      short: 0, damaged: 0, hold: 0, orderDone: true, orderGstRate: r.pgst, billedGstRate: r.pol_id ? r.bgst : null,
      billedTaxable, billedTax: dec(r.tax).times(share), tolerance,
    });
    // Only what the bill itself says is held against it; goods still to come or still to bill are not the bill's fault.
    const flags = m.flags.filter((f) => BILL_FLAGS.includes(f));
    const list = out.get(r.bill_id) ?? [];
    list.push({
      billId: r.bill_id, lineId: r.line_id, lineNo: r.line_no, flags, status: flags.length ? "exception" : "matched", rateDifference: m.rateDifference, receiptRateDifference: m.receiptRateDifference,
      taxDifference: m.taxDifference, excessBilled: m.excessBilled, billedRate: billedRate.toFixed(4), orderRate: orderRate?.toFixed(4) ?? null, receiptRate: r.rl_rate ? dec(r.rl_rate).toFixed(4) : null,
      billedGstRate: r.bgst, orderGstRate: r.pgst,
    });
    out.set(r.bill_id, list);
  }
  return out;
}

/** Checks one bill and records the result on it. A bill that does not match is put on hold for payment unless the business turned that off or someone already released it. */
export async function checkBill(tx: Tx, billId: string) {
  const [bill] = await tx.select().from(tables.purchaseBills).where(eq(tables.purchaseBills.id, billId)).for("update");
  if (!bill) throw notFound();
  const { tolerance, hold } = await matchSettings(tx, bill.companyId);
  const lines = (await computeBillMatch(tx, [billId], tolerance)).get(billId) ?? [];
  const status = !lines.length ? "unchecked" : billMatchStatus(lines);
  const flagged = [...new Set(lines.filter((l) => l.flags.length && l.status === "exception").flatMap((l) => l.flags))];
  const holdIt = status === "exception" && hold && !bill.holdReleasedAt;
  await tx.update(tables.purchaseBills).set({
    matchStatus: status, paymentHold: bill.status === "posted" && holdIt ? true : status === "exception" ? bill.paymentHold : false,
    holdReason: holdIt ? flagged.join(", ").slice(0, 200) : status === "exception" ? bill.holdReason : null,
  }).where(eq(tables.purchaseBills.id, billId));
  return { billId, matchStatus: status, paymentHold: holdIt || (status === "exception" && bill.paymentHold), lines };
}

/** Bills in the range that do not match, or are on hold, with what is wrong on each line. */
export async function matchExceptions(tx: Tx, from: string, to: string, companyId?: string) {
  if (to < from) throw badRequest("invalid_dates");
  const company = await resolveCompany(tx, companyId);
  const bills = await tx.select({ bill: tables.purchaseBills, supplier: tables.accounts.name }).from(tables.purchaseBills)
    .innerJoin(tables.accounts, eq(tables.accounts.id, tables.purchaseBills.supplierId))
    .where(and(eq(tables.purchaseBills.companyId, company.id), eq(tables.purchaseBills.status, "posted"), gte(tables.purchaseBills.date, from), lte(tables.purchaseBills.date, to), sql`(${tables.purchaseBills.matchStatus} = 'exception' or ${tables.purchaseBills.paymentHold})`))
    .orderBy(tables.purchaseBills.date, tables.purchaseBills.number).limit(500);
  const { tolerance } = await matchSettings(tx, company.id);
  const detail = await computeBillMatch(tx, bills.map((b) => b.bill.id), tolerance);
  const rows = bills.map(({ bill, supplier }) => ({
    billId: bill.id, number: bill.number, date: bill.date, supplierId: bill.supplierId, supplier, supplierInvoiceNo: bill.supplierInvoiceNo, total: bill.total,
    matchStatus: bill.matchStatus, paymentHold: bill.paymentHold, holdReason: bill.holdReason, releasedAt: bill.holdReleasedAt?.toISOString() ?? null, overrideReason: bill.holdOverrideReason,
    lines: (detail.get(bill.id) ?? []).filter((l) => l.status === "exception"),
  }));
  return {
    from, to, rows,
    held: { count: rows.filter((r) => r.paymentHold).length, total: money(rows.filter((r) => r.paymentHold).reduce((t, r) => t.plus(r.total), dec(0))) },
  };
}

/** Lets a held bill go to payment. The reason is kept on the bill and in the audit log. */
export async function releaseBillHold(tx: Tx, actor: Actor, billId: string, reason: string) {
  const [b] = await tx.select().from(tables.purchaseBills).where(eq(tables.purchaseBills.id, billId)).for("update");
  if (!b) throw notFound();
  if (!b.paymentHold) throw conflict("bill_not_on_hold");
  if (reason.trim().length < 3) throw badRequest("reason_required");
  await tx.update(tables.purchaseBills).set({ paymentHold: false, holdReleasedBy: actor.userId, holdReleasedAt: new Date(), holdOverrideReason: reason.trim().slice(0, 200) }).where(eq(tables.purchaseBills.id, billId));
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "purchase_bill", entityId: billId, before: { paymentHold: true, holdReason: b.holdReason }, after: { paymentHold: false, overrideReason: reason.trim() }, ip: actor.ip });
}
