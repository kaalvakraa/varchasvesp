import { and, eq, inArray, sql } from "drizzle-orm";
import { tables, type Tx } from "@varchasv/db";
import { addDaysToDate, businessDate, dec, matchLine, matchOrder, money, rankQuotes, receivingCheck } from "@varchasv/domain";
import { itemByCode } from "./barcodes.js";
import { audit } from "../lib/audit.js";
import { badRequest, conflict, notFound } from "../lib/errors.js";
import { resolveCompany } from "./accounting.js";
import { matchSettings } from "./billmatch.js";
import { createPurchaseOrder } from "./purchasing.js";

/**
 * Reads for the purchase screens: the ordered, received and billed check of one order, and the supplier scorecard.
 * Nothing here changes data.
 */

type MatchRow = {
  id: string; line_no: number; item_id: string; item: string; qty: string; rate: string; received_qty: string; billed_qty: string;
  short: string; damaged: string; hold: string; billed_rate: string | null; receipt_rate: string | null; order_gst: string; billed_gst: string | null; billed_taxable: string | null; billed_tax: string | null;
};

export async function purchaseMatch(tx: Tx, orderId: string) {
  const [order] = await tx.execute<{ id: string; number: string; status: string; supplier: string; company_id: string }>(sql`
    select o.id, o.number, o.status, a.name as supplier, o.company_id from purchase_orders o join accounts a on a.id = o.supplier_id where o.id = ${orderId}`);
  if (!order) throw notFound();
  const { tolerance } = await matchSettings(tx, order.company_id);
  const rows = [...await tx.execute<MatchRow>(sql`
    select pol.id, pol.line_no, pol.item_id, i.name as item, pol.qty::text, pol.rate::text, pol.received_qty::text, pol.billed_qty::text,
      coalesce((select sum(l.short_qty) from goods_receipt_lines l join goods_receipts r on r.id = l.receipt_id where l.order_line_id = pol.id and r.status <> 'cancelled'), 0)::text as short,
      coalesce((select sum(l.damaged_qty) from goods_receipt_lines l join goods_receipts r on r.id = l.receipt_id where l.order_line_id = pol.id and r.status <> 'cancelled'), 0)::text as damaged,
      coalesce((select sum(l.hold_qty) from goods_receipt_lines l join goods_receipts r on r.id = l.receipt_id where l.order_line_id = pol.id and r.status <> 'cancelled'), 0)::text as hold,
      (select (sum(bl.qty * bl.rate) / nullif(sum(bl.qty), 0))::text from purchase_bill_lines bl join purchase_bills b on b.id = bl.bill_id where bl.order_line_id = pol.id and b.status = 'posted') as billed_rate,
      (select (sum(l.qty * l.rate) / nullif(sum(l.qty), 0))::text from goods_receipt_lines l join goods_receipts r on r.id = l.receipt_id where l.order_line_id = pol.id and r.status <> 'cancelled') as receipt_rate,
      pol.gst_rate::text as order_gst,
      (select (sum(bl.qty * bl.gst_rate) / nullif(sum(bl.qty), 0))::text from purchase_bill_lines bl join purchase_bills b on b.id = bl.bill_id where bl.order_line_id = pol.id and b.status = 'posted') as billed_gst,
      (select sum(bl.taxable)::text from purchase_bill_lines bl join purchase_bills b on b.id = bl.bill_id where bl.order_line_id = pol.id and b.status = 'posted') as billed_taxable,
      (select sum(bl.cgst + bl.sgst + bl.utgst + bl.igst)::text from purchase_bill_lines bl join purchase_bills b on b.id = bl.bill_id where bl.order_line_id = pol.id and b.status = 'posted') as billed_tax
    from purchase_order_lines pol join items i on i.id = pol.item_id where pol.order_id = ${orderId} order by pol.line_no`)];
  const orderDone = order.status === "received" || order.status === "closed";
  const lines = rows.map((r) => {
    const result = matchLine({
      ordered: r.qty, received: r.received_qty, billed: r.billed_qty, orderRate: r.rate, billedRate: r.billed_rate, receiptRate: r.receipt_rate, short: r.short, damaged: r.damaged, hold: r.hold, orderDone,
      orderGstRate: r.order_gst, billedGstRate: r.billed_gst, billedTaxable: r.billed_taxable, billedTax: r.billed_tax, tolerance,
    });
    return {
      lineId: r.id, lineNo: r.line_no, itemId: r.item_id, item: r.item, ordered: r.qty, received: r.received_qty, billed: r.billed_qty, orderRate: r.rate,
      billedRate: r.billed_rate === null ? null : dec(r.billed_rate).toFixed(4), receiptRate: r.receipt_rate === null ? null : dec(r.receipt_rate).toFixed(4),
      orderGstRate: r.order_gst, billedGstRate: r.billed_gst === null ? null : dec(r.billed_gst).toFixed(2), short: r.short, damaged: r.damaged, hold: r.hold, ...result,
    };
  });
  const rateCost = lines.reduce((t, l) => t.plus(l.rateCost), dec(0));
  return { orderId, number: order.number, supplier: order.supplier, orderStatus: order.status, status: matchOrder(lines), rateCost: money(rateCost), lines };
}

type ScoreRow = {
  supplier_id: string; supplier: string; orders: number; receipts: number; on_time: number; with_date: number; ordered: string; capped: string; received: string; accepted: string;
  short: string; damaged: string; returned: string; claim_value: string; lead_avg: string | null; lead_max: number | null; lead_sd: string | null; first_lead_avg: string | null;
  rate_gap_pct: string | null; open_claims: number; open_claim_value: string; oldest_claim_days: number | null; paid: string | null; quoted: string | null; target_lead: number | null;
};

/**
 * One row per supplier for orders dated in the range: how many receipts came by the expected date, how much of the ordered quantity arrived (each line counted
 * up to what was ordered, so extra on one line cannot cover a shortage on another), how much of what arrived was short or damaged, what that is worth, the days
 * from order to receipt (average, longest, spread, and to the first receipt), the claims still open, how far billed rates sat from ordered rates, and what the goods
 * cost landed against the latest quote at the time of the order. These are the measures; no single score is made up from them.
 */
export async function supplierScorecard(tx: Tx, from: string, to: string, companyId?: string) {
  const company = await resolveCompany(tx, companyId);
  const today = businessDate();
  const rows = [...await tx.execute<ScoreRow>(sql`
    with po as (
      select o.id, o.supplier_id, o.date, o.expected_on from purchase_orders o where o.company_id = ${company.id} and o.status <> 'cancelled' and o.date between ${from}::date and ${to}::date
    ), ordered as (
      select po.supplier_id, count(distinct po.id)::int as orders, coalesce(sum(pol.qty), 0) as ordered, coalesce(sum(least(pol.received_qty, pol.qty)), 0) as capped
      from po join purchase_order_lines pol on pol.order_id = po.id group by po.supplier_id
    ), rcp as (
      select po.supplier_id, r.id as receipt_id, po.id as order_id, (r.date - po.date) as lead, (po.expected_on is not null) as dated, (po.expected_on is not null and r.date <= po.expected_on) as on_time
      from po join goods_receipts r on r.order_id = po.id and r.status <> 'cancelled'
    ), timing as (
      select supplier_id, count(*)::int as receipts, count(*) filter (where on_time)::int as on_time, count(*) filter (where dated)::int as with_date,
        avg(lead)::numeric(10,1) as lead_avg, max(lead) as lead_max, stddev_samp(lead)::numeric(10,1) as lead_sd
      from rcp group by supplier_id
    ), firsts as (
      select supplier_id, avg(first_lead)::numeric(10,1) as first_lead_avg from (select supplier_id, order_id, min(lead) as first_lead from rcp group by supplier_id, order_id) f group by supplier_id
    ), rec as (
      select po.supplier_id, coalesce(sum(l.qty), 0) as received, coalesce(sum(coalesce(l.challan_qty, l.qty)), 0) as accepted_base,
        coalesce(sum(l.short_qty), 0) as short, coalesce(sum(l.damaged_qty), 0) as damaged, coalesce(sum(l.returned_qty), 0) as returned,
        coalesce(sum((l.short_qty + l.damaged_qty + l.returned_qty) * l.rate), 0) as claim_value
      from po join goods_receipts r on r.order_id = po.id and r.status <> 'cancelled' join goods_receipt_lines l on l.receipt_id = r.id group by po.supplier_id
    ), price as (
      select po.supplier_id, (sum(bl.qty * (bl.rate - pol.rate)) / nullif(sum(bl.qty * pol.rate), 0) * 100)::numeric(10,2) as rate_gap_pct
      from po join purchase_order_lines pol on pol.order_id = po.id join purchase_bill_lines bl on bl.order_line_id = pol.id join purchase_bills b on b.id = bl.bill_id and b.status = 'posted'
      group by po.supplier_id
    ), qv as (
      select po.supplier_id, sum(l.qty * (l.rate + l.landed_cost_per_unit)) as paid, sum(l.qty * (q.rate + q.extra_cost)) as quoted
      from po join goods_receipts r on r.order_id = po.id and r.status <> 'cancelled' join goods_receipt_lines l on l.receipt_id = r.id
      join lateral (select sq.rate, sq.extra_cost from supplier_quotes sq where sq.company_id = ${company.id} and sq.supplier_id = po.supplier_id and sq.item_id = coalesce(l.ordered_item_id, l.item_id) and sq.quoted_on <= po.date order by sq.quoted_on desc limit 1) q on true
      group by po.supplier_id
    ), claims as (
      select supplier_id, count(*)::int as open_claims, coalesce(sum(value), 0) as open_claim_value, max(${today}::date - created_at::date) as oldest_claim_days
      from supplier_claims where company_id = ${company.id} and status = 'open' group by supplier_id
    )
    select a.id as supplier_id, a.name as supplier, ordered.orders, coalesce(timing.receipts, 0) as receipts, coalesce(timing.on_time, 0) as on_time, coalesce(timing.with_date, 0) as with_date,
      ordered.ordered::text, ordered.capped::text, coalesce(rec.received, 0)::text as received, coalesce(rec.accepted_base, 0)::text as accepted,
      coalesce(rec.short, 0)::text as short, coalesce(rec.damaged, 0)::text as damaged, coalesce(rec.returned, 0)::text as returned, coalesce(rec.claim_value, 0)::text as claim_value,
      timing.lead_avg::text as lead_avg, timing.lead_max, timing.lead_sd::text as lead_sd, firsts.first_lead_avg::text as first_lead_avg, price.rate_gap_pct::text as rate_gap_pct,
      coalesce(claims.open_claims, 0) as open_claims, coalesce(claims.open_claim_value, 0)::text as open_claim_value, claims.oldest_claim_days, qv.paid::text as paid, qv.quoted::text as quoted, sp.lead_days as target_lead
    from ordered join accounts a on a.id = ordered.supplier_id left join timing on timing.supplier_id = ordered.supplier_id left join firsts on firsts.supplier_id = ordered.supplier_id
      left join rec on rec.supplier_id = ordered.supplier_id left join price on price.supplier_id = ordered.supplier_id left join qv on qv.supplier_id = ordered.supplier_id
      left join claims on claims.supplier_id = ordered.supplier_id left join supplier_profiles sp on sp.supplier_id = ordered.supplier_id and sp.company_id = ${company.id}
    order by a.name`)];
  const pct = (num: string, den: string) => (dec(den).gt(0) ? dec(num).div(den).times(100).toDecimalPlaces(1).toFixed(1) : null);
  return {
    from, to,
    suppliers: rows.map((r) => ({
      supplierId: r.supplier_id, supplier: r.supplier, orders: r.orders, receipts: r.receipts,
      onTimePct: r.with_date ? dec(r.on_time).div(r.with_date).times(100).toDecimalPlaces(1).toFixed(1) : null,
      inFullPct: pct(r.capped, r.ordered),
      problemPct: pct(dec(r.short).plus(r.damaged).plus(r.returned).toString(), dec(r.received).plus(r.short).toString()),
      damagedPct: pct(r.damaged, r.accepted),
      claimValue: money(r.claim_value), leadDaysAvg: r.lead_avg, leadDaysMax: r.lead_max, leadDaysSpread: r.lead_sd, firstLeadDaysAvg: r.first_lead_avg, billedRateGapPct: r.rate_gap_pct,
      openClaims: r.open_claims, openClaimValue: money(r.open_claim_value), oldestClaimDays: r.oldest_claim_days,
      landedVsQuotePct: r.quoted && dec(r.quoted).gt(0) ? dec(r.paid ?? 0).minus(r.quoted).div(r.quoted).times(100).toDecimalPlaces(1).toFixed(1) : null,
      targetLeadDays: r.target_lead, leadVsTargetDays: r.target_lead !== null && r.lead_avg !== null ? dec(r.lead_avg).minus(r.target_lead).toFixed(1) : null,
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

// ---- supplier quotes -----------------------------------------------------------------------------

interface Actor { tenantId: string; userId: string; ip?: string | undefined }
/** Someone who may not be a signed-in user: a supplier answering on their own link has no user, and their answer is attributed to nobody. */
interface AnswerActor { tenantId: string; userId: string | null; ip?: string | undefined }
export interface QuoteInput {
  supplierId: string; itemId: string; rate: string; extraCost?: string | undefined; minQty?: string | undefined; leadDays?: number | undefined;
  quotedOn: string; validUntil?: string | undefined; note?: string | undefined; companyId?: string | undefined;
}

export async function addQuote(tx: Tx, actor: AnswerActor, b: QuoteInput) {
  const company = await resolveCompany(tx, b.companyId);
  if (b.validUntil && b.validUntil < b.quotedOn) throw badRequest("valid_before_quoted");
  const [sup] = await tx.select({ id: tables.accounts.id }).from(tables.accounts).where(and(eq(tables.accounts.id, b.supplierId), eq(tables.accounts.companyId, company.id)));
  const [item] = await tx.select({ id: tables.items.id }).from(tables.items).where(and(eq(tables.items.id, b.itemId), eq(tables.items.companyId, company.id)));
  if (!sup) throw badRequest("unknown_supplier");
  if (!item) throw badRequest("unknown_item");
  const [row] = await tx.insert(tables.supplierQuotes).values({
    tenantId: actor.tenantId, companyId: company.id, supplierId: b.supplierId, itemId: b.itemId, rate: b.rate, extraCost: b.extraCost ?? "0",
    minQty: b.minQty ?? null, leadDays: b.leadDays ?? null, quotedOn: b.quotedOn, validUntil: b.validUntil ?? null, note: b.note?.trim() || null, createdBy: actor.userId,
  }).returning();
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "create", entity: "supplier_quote", entityId: row!.id, after: { supplierId: b.supplierId, itemId: b.itemId, rate: b.rate }, ip: actor.ip });
  return row!;
}

export async function archiveQuote(tx: Tx, actor: AnswerActor, id: string, companyId?: string) {
  const company = await resolveCompany(tx, companyId);
  const [row] = await tx.update(tables.supplierQuotes).set({ archived: true }).where(and(eq(tables.supplierQuotes.id, id), eq(tables.supplierQuotes.companyId, company.id))).returning({ id: tables.supplierQuotes.id });
  if (!row) throw notFound();
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "supplier_quote", entityId: id, after: { archived: true }, ip: actor.ip });
}

/**
 * The live quotes for one item ranked by estimated landed cost, with the last price actually paid for it. With a quantity, quotes whose minimum is above it
 * rank below those that can supply it. A quote with no extra cost of its own takes the supplier's usual freight from their profile.
 */
export async function quoteComparison(tx: Tx, itemId: string, companyId?: string, wantedQty?: string) {
  const company = await resolveCompany(tx, companyId);
  const quotes = [...await tx.execute<{ id: string; supplier_id: string; supplier: string; rate: string; extra_cost: string; min_qty: string | null; lead_days: number | null; valid_until: string | null; quoted_on: string; note: string | null; freight: string | null }>(sql`
    select q.id, q.supplier_id, a.name as supplier, q.rate::text, q.extra_cost::text, q.min_qty::text, q.lead_days, q.valid_until::text, q.quoted_on::text, q.note, sp.freight_per_unit::text as freight
    from supplier_quotes q join accounts a on a.id = q.supplier_id
      left join supplier_profiles sp on sp.supplier_id = q.supplier_id and sp.company_id = q.company_id
    where q.company_id = ${company.id} and q.item_id = ${itemId} and not q.archived`)];
  const [last] = [...await tx.execute<{ rate: string; supplier: string; date: string }>(sql`
    select bl.rate::text, a.name as supplier, b.date::text from purchase_bill_lines bl join purchase_bills b on b.id = bl.bill_id join accounts a on a.id = b.supplier_id
    where b.company_id = ${company.id} and b.status = 'posted' and bl.item_id = ${itemId} order by b.date desc, b.created_at desc limit 1`)];
  const ranked = rankQuotes(quotes.map((r) => ({ id: r.id, supplier: r.supplier, rate: r.rate, extraCost: r.extra_cost, minQty: r.min_qty, leadDays: r.lead_days, validUntil: r.valid_until, quotedOn: r.quoted_on, profileFreight: r.freight })),
    businessDate(), last?.rate ?? null, wantedQty ?? null);
  const note = new Map(quotes.map((r) => [r.id, r.note]));
  return {
    itemId, wantedQty: wantedQty ?? null, lastPaid: last ? { rate: money(last.rate), supplier: last.supplier, date: last.date } : null,
    quotes: ranked.map((r) => ({ ...r, supplierId: quotes.find((x) => x.id === r.id)!.supplier_id, note: note.get(r.id) ?? null })),
  };
}

/**
 * Raises a purchase order from a quote: one line for the quoted item at the quoted rate, the quote's lead time as the expected date, the quote kept on the order.
 * The quantity may not be below the quote's minimum, and an expired quote cannot be used.
 */
export async function createOrderFromQuote(tx: Tx, actor: Actor, quoteId: string, b: { qty: string; date: string; branchId?: string | undefined; companyId?: string | undefined }, canApprove = true, role: string | null = null) {
  const company = await resolveCompany(tx, b.companyId);
  const [q] = await tx.select().from(tables.supplierQuotes).where(and(eq(tables.supplierQuotes.id, quoteId), eq(tables.supplierQuotes.companyId, company.id)));
  if (!q) throw notFound();
  if (q.archived) throw conflict("quote_archived");
  if (q.validUntil && q.validUntil < b.date) throw conflict("quote_expired");
  if (!dec(b.qty).gt(0)) throw badRequest("qty_must_be_positive");
  if (q.minQty !== null && dec(b.qty).lt(q.minQty)) throw badRequest("below_quote_moq");
  return createPurchaseOrder(tx, actor, {
    companyId: company.id, branchId: b.branchId, supplierId: q.supplierId, date: b.date, quoteId: q.id,
    expectedOn: q.leadDays === null ? undefined : addDaysToDate(b.date, q.leadDays), narration: `From quote ${q.quotedOn}`,
    lines: [{ itemId: q.itemId, qty: b.qty, rate: dec(q.rate).toFixed(4) }],
  }, canApprove, role);
}

// ---- receiving scanned against the order ---------------------------------------------------------

/**
 * What has been counted at the gate against an order: each code is resolved to an item, and the counts are set against what is still to come on
 * every order line. Nothing is saved; the receipt is made from the counts afterwards.
 */
export async function receivingAgainstOrder(tx: Tx, orderId: string, scans: { code: string; qty: string }[]) {
  const [order] = await tx.select().from(tables.purchaseOrders).where(eq(tables.purchaseOrders.id, orderId));
  if (!order) throw notFound();
  if (order.status === "cancelled" || order.status === "closed") throw badRequest("order_not_open");
  if (order.approvalStatus !== "approved") throw conflict("order_not_approved");
  const lines = await tx.select({ id: tables.purchaseOrderLines.id, itemId: tables.purchaseOrderLines.itemId, qty: tables.purchaseOrderLines.qty, rate: tables.purchaseOrderLines.rate, received: tables.purchaseOrderLines.receivedQty, name: tables.items.name, size: tables.items.size, color: tables.items.color })
    .from(tables.purchaseOrderLines).innerJoin(tables.items, eq(tables.items.id, tables.purchaseOrderLines.itemId)).where(eq(tables.purchaseOrderLines.orderId, orderId)).orderBy(tables.purchaseOrderLines.lineNo);
  const resolved = new Map<string, string | null>();
  for (const code of new Set(scans.map((x) => x.code.trim()))) resolved.set(code, await itemByCode(tx, order.companyId, code));
  const check = receivingCheck(lines.map((l) => ({ lineId: l.id, itemId: l.itemId, ordered: l.qty, received: l.received })), scans.map((x) => ({ itemId: resolved.get(x.code.trim()) ?? null, code: x.code.trim(), qty: x.qty })));
  const extraIds = check.notOnOrder.map((x) => x.itemId);
  const extra = extraIds.length ? await tx.select({ id: tables.items.id, name: tables.items.name }).from(tables.items).where(inArray(tables.items.id, extraIds)) : [];
  const label = new Map(lines.map((l) => [l.id, { item: [l.name, l.color, l.size].filter(Boolean).join(" "), rate: l.rate }]));
  return {
    order: { id: order.id, number: order.number, supplierId: order.supplierId, status: order.status },
    rows: check.rows.map((r) => ({ ...r, item: label.get(r.lineId)!.item, rate: label.get(r.lineId)!.rate })),
    notOnOrder: check.notOnOrder.map((x) => ({ ...x, item: extra.find((e) => e.id === x.itemId)?.name ?? "" })),
    unknown: check.unknown, problems: check.problems, allIn: check.allIn,
  };
}
