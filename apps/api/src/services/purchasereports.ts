import { sql } from "drizzle-orm";
import type { Tx } from "@varchasv/db";
import { dec, matchLine, matchOrder, money } from "@varchasv/domain";
import { notFound } from "../lib/errors.js";
import { resolveCompany } from "./accounting.js";

/**
 * Reads for the purchase screens: the ordered, received and billed check of one order, and the supplier scorecard.
 * Nothing here changes data.
 */

type MatchRow = {
  id: string; line_no: number; item_id: string; item: string; qty: string; rate: string; received_qty: string; billed_qty: string;
  short: string; damaged: string; hold: string; billed_rate: string | null;
};

export async function purchaseMatch(tx: Tx, orderId: string) {
  const [order] = await tx.execute<{ id: string; number: string; status: string; supplier: string }>(sql`
    select o.id, o.number, o.status, a.name as supplier from purchase_orders o join accounts a on a.id = o.supplier_id where o.id = ${orderId}`);
  if (!order) throw notFound();
  const rows = [...await tx.execute<MatchRow>(sql`
    select pol.id, pol.line_no, pol.item_id, i.name as item, pol.qty::text, pol.rate::text, pol.received_qty::text, pol.billed_qty::text,
      coalesce((select sum(l.short_qty) from goods_receipt_lines l join goods_receipts r on r.id = l.receipt_id where l.order_line_id = pol.id and r.status <> 'cancelled'), 0)::text as short,
      coalesce((select sum(l.damaged_qty) from goods_receipt_lines l join goods_receipts r on r.id = l.receipt_id where l.order_line_id = pol.id and r.status <> 'cancelled'), 0)::text as damaged,
      coalesce((select sum(l.hold_qty) from goods_receipt_lines l join goods_receipts r on r.id = l.receipt_id where l.order_line_id = pol.id and r.status <> 'cancelled'), 0)::text as hold,
      (select (sum(bl.qty * bl.rate) / nullif(sum(bl.qty), 0))::text from purchase_bill_lines bl join purchase_bills b on b.id = bl.bill_id where bl.order_line_id = pol.id and b.status = 'posted') as billed_rate
    from purchase_order_lines pol join items i on i.id = pol.item_id where pol.order_id = ${orderId} order by pol.line_no`)];
  const orderDone = order.status === "received" || order.status === "closed";
  const lines = rows.map((r) => {
    const result = matchLine({ ordered: r.qty, received: r.received_qty, billed: r.billed_qty, orderRate: r.rate, billedRate: r.billed_rate, short: r.short, damaged: r.damaged, hold: r.hold, orderDone });
    return {
      lineId: r.id, lineNo: r.line_no, itemId: r.item_id, item: r.item, ordered: r.qty, received: r.received_qty, billed: r.billed_qty, orderRate: r.rate,
      billedRate: r.billed_rate === null ? null : dec(r.billed_rate).toFixed(4), short: r.short, damaged: r.damaged, hold: r.hold, ...result,
    };
  });
  const rateCost = lines.reduce((s, l) => s.plus(l.rateCost), dec(0));
  return { orderId, number: order.number, supplier: order.supplier, orderStatus: order.status, status: matchOrder(lines), rateCost: money(rateCost), lines };
}

type ScoreRow = {
  supplier_id: string; supplier: string; orders: number; receipts: number; on_time: number; with_date: number; ordered: string; received: string; accepted: string;
  short: string; damaged: string; returned: string; claim_value: string; lead_avg: string | null; lead_max: number | null; rate_gap_pct: string | null;
};

/**
 * One row per supplier for orders dated in the range: how many receipts came by the expected date, how much of the ordered
 * quantity arrived, how much of what arrived was short or damaged, what that is worth, the days from order to receipt, and how
 * far billed rates sat from ordered rates. These are the measures; no single score is made up from them.
 */
export async function supplierScorecard(tx: Tx, from: string, to: string, companyId?: string) {
  const company = await resolveCompany(tx, companyId);
  const rows = [...await tx.execute<ScoreRow>(sql`
    with po as (
      select o.id, o.supplier_id, o.date, o.expected_on from purchase_orders o where o.company_id = ${company.id} and o.status <> 'cancelled' and o.date between ${from}::date and ${to}::date
    ), ordered as (
      select po.supplier_id, count(distinct po.id)::int as orders, coalesce(sum(pol.qty), 0) as ordered
      from po join purchase_order_lines pol on pol.order_id = po.id group by po.supplier_id
    ), rec as (
      select po.supplier_id, count(distinct r.id)::int as receipts,
        count(distinct r.id) filter (where po.expected_on is not null and r.date <= po.expected_on)::int as on_time,
        count(distinct r.id) filter (where po.expected_on is not null)::int as with_date,
        coalesce(sum(l.qty), 0) as received, coalesce(sum(coalesce(l.challan_qty, l.qty)), 0) as accepted_base,
        coalesce(sum(l.short_qty), 0) as short, coalesce(sum(l.damaged_qty), 0) as damaged, coalesce(sum(l.returned_qty), 0) as returned,
        coalesce(sum((l.short_qty + l.damaged_qty + l.returned_qty) * l.rate), 0) as claim_value,
        avg((r.date - po.date))::numeric(10,1) as lead_avg, max(r.date - po.date) as lead_max
      from po join goods_receipts r on r.order_id = po.id and r.status <> 'cancelled' join goods_receipt_lines l on l.receipt_id = r.id group by po.supplier_id
    ), price as (
      select po.supplier_id, (sum(bl.qty * (bl.rate - pol.rate)) / nullif(sum(bl.qty * pol.rate), 0) * 100)::numeric(10,2) as rate_gap_pct
      from po join purchase_order_lines pol on pol.order_id = po.id join purchase_bill_lines bl on bl.order_line_id = pol.id join purchase_bills b on b.id = bl.bill_id and b.status = 'posted'
      group by po.supplier_id
    )
    select a.id as supplier_id, a.name as supplier, ordered.orders, coalesce(rec.receipts, 0) as receipts, coalesce(rec.on_time, 0) as on_time, coalesce(rec.with_date, 0) as with_date,
      ordered.ordered::text, coalesce(rec.received, 0)::text as received, coalesce(rec.accepted_base, 0)::text as accepted,
      coalesce(rec.short, 0)::text as short, coalesce(rec.damaged, 0)::text as damaged, coalesce(rec.returned, 0)::text as returned, coalesce(rec.claim_value, 0)::text as claim_value,
      rec.lead_avg::text as lead_avg, rec.lead_max, price.rate_gap_pct::text as rate_gap_pct
    from ordered join accounts a on a.id = ordered.supplier_id left join rec on rec.supplier_id = ordered.supplier_id left join price on price.supplier_id = ordered.supplier_id
    order by a.name`)];
  const pct = (num: string, den: string) => (dec(den).gt(0) ? dec(num).div(den).times(100).toDecimalPlaces(1).toFixed(1) : null);
  return {
    from, to,
    suppliers: rows.map((r) => ({
      supplierId: r.supplier_id, supplier: r.supplier, orders: r.orders, receipts: r.receipts,
      onTimePct: r.with_date ? dec(r.on_time).div(r.with_date).times(100).toDecimalPlaces(1).toFixed(1) : null,
      inFullPct: pct(r.received, r.ordered),
      problemPct: pct(dec(r.short).plus(r.damaged).plus(r.returned).toString(), dec(r.received).plus(r.short).toString()),
      claimValue: money(r.claim_value), leadDaysAvg: r.lead_avg, leadDaysMax: r.lead_max, billedRateGapPct: r.rate_gap_pct,
    })),
  };
}

/** Bill lines whose receipt recorded a shortage that has not yet been debited, with the quantity still open. */
export async function billShortages(tx: Tx, billId: string) {
  const rows = [...await tx.execute<{ bill_line_id: string; item: string; item_hi: string | null; available: string }>(sql`
    select bl.id as bill_line_id, i.name as item, i.name_hi as item_hi,
      (rl.short_qty - coalesce((select sum(l.qty) from purchase_return_lines l join purchase_returns r on r.id = l.return_id
        where l.bill_line_id = bl.id and r.kind = 'shortage' and r.status = 'posted'), 0))::text as available
    from purchase_bill_lines bl join goods_receipt_lines rl on rl.id = bl.receipt_line_id join items i on i.id = bl.item_id
    where bl.bill_id = ${billId} and rl.short_qty > 0 order by bl.line_no`)];
  return rows.filter((r) => dec(r.available).gt(0)).map((r) => ({ billLineId: r.bill_line_id, itemName: r.item, itemNameHi: r.item_hi, available: r.available }));
}
