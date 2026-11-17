import { and, eq, inArray, sql } from "drizzle-orm";
import { tables, type Tx } from "@varchasv/db";
import { allocateCharge, dec, replayLots, round2, type LotConsumption, type LotEvent, type LotRestore } from "@varchasv/domain";
import { effectiveLedger, type LedgerRow } from "./inventory.js";
import { resolveCompany } from "./accounting.js";
import { invoiceFreightSql } from "./freightcost.js";

/**
 * Lots (see packages/domain lots.ts) kept in step with the stock ledger. The ledger stays the one record of what moved; the lot tables are
 * rebuilt from it for an item and warehouse every time stock moves there, so a back-dated receipt or a cancelled document is corrected too.
 */
type Company = { id: string; tenantId: string };
const RETURN_SOURCES = new Set(["credit_note", "delivery_return", "pos_return"]);

export async function rebuildLots(tx: Tx, company: Company, pairs: { itemId: string; warehouseId: string }[]) {
  const unique = new Map(pairs.map((p) => [`${p.itemId}|${p.warehouseId}`, p]));
  for (const p of unique.values()) {
    const rows = await effectiveLedger(tx, company.id, { itemIds: [p.itemId], warehouseId: p.warehouseId });
    const landed = await landedShares(tx, company.id, rows);
    const byLedger = new Map(rows.map((r) => [r.id, r]));
    const events = (origin: Map<number, string>, restoring: Map<number, LotRestore[]>): LotEvent[] => rows.map((r) => {
      const exact = landed.get(r.id);
      const unit = origin.get(r.id);
      return {
        id: r.id, qtyIn: r.qtyIn, qtyOut: r.qtyOut, batchNo: r.batchNo, unitCost: unit ?? r.rate,
        totalCost: exact ? exact.total : unit ? round2(dec(r.qtyIn).times(unit)).toFixed(2) : null,
        ...(restoring.has(r.id) ? { restore: restoring.get(r.id)! } : {}),
      };
    });
    // The sales are costed first, then each return takes the cost its sale had (from this replay, or from another store's lots). A POS return also goes back
    // into the lots its goods were sold from; those lots are only known after a replay, so the plan is made from the last replay and repeated until it settles.
    let result = replayLots(events(new Map(), new Map()));
    const origin = await returnCosts(tx, company, rows, result.consumptions);
    let plan = new Map<number, LotRestore[]>();
    let notes = new Map<number, string>();
    if (origin.size || rows.some((r) => r.sourceType === "pos_return")) {
      result = replayLots(events(origin, plan));
      for (let pass = 0; pass < 3; pass++) {
        const next = await planRestores(tx, rows, origin, result.consumptions);
        notes = next.notes;
        if (JSON.stringify([...next.plan]) === JSON.stringify([...plan])) break;
        plan = next.plan;
        result = replayLots(events(origin, plan));
      }
    }
    await tx.delete(tables.lotConsumptions).where(and(eq(tables.lotConsumptions.companyId, company.id), eq(tables.lotConsumptions.itemId, p.itemId), eq(tables.lotConsumptions.warehouseId, p.warehouseId)));
    await tx.delete(tables.stockLots).where(and(eq(tables.stockLots.companyId, company.id), eq(tables.stockLots.itemId, p.itemId), eq(tables.stockLots.warehouseId, p.warehouseId)));
    const { lots, consumptions, restored } = result;
    if (!lots.length) continue;
    const saved = await tx.insert(tables.stockLots).values(lots.map((l) => {
      const r = byLedger.get(l.ledgerId)!;
      const restoredHere = plan.get(l.ledgerId)?.[0]?.lotLedgerId ?? null;
      return {
        tenantId: company.tenantId, companyId: company.id, itemId: p.itemId, warehouseId: p.warehouseId, ledgerId: l.ledgerId, receiptLineId: r.sourceLineId,
        sourceType: r.sourceType, sourceId: r.sourceId, batchNo: l.batchNo, receivedOn: r.date, qtyReceived: l.qtyReceived, totalCost: l.totalCost, unitCost: l.unitCost,
        landedTotal: landed.get(l.ledgerId)?.share ?? "0", qtyRemaining: l.qtyRemaining,
        originLedgerId: restoredHere, originNote: notes.get(l.ledgerId) ?? null,
      };
    })).returning({ id: tables.stockLots.id, ledgerId: tables.stockLots.ledgerId });
    const lotId = new Map(saved.map((s) => [s.ledgerId, s.id]));
    if (consumptions.length) {
      await tx.insert(tables.lotConsumptions).values(consumptions.map((c) => ({
        tenantId: company.tenantId, companyId: company.id, itemId: p.itemId, warehouseId: p.warehouseId, lotId: c.lotLedgerId === null ? null : lotId.get(c.lotLedgerId)!,
        ledgerId: c.outLedgerId, qty: c.qty, cost: c.cost, uncosted: c.uncosted,
      })));
    }
    if (restored.length) {
      await tx.insert(tables.lotReturns).values(restored.map((x) => ({
        tenantId: company.tenantId, companyId: company.id, itemId: p.itemId, warehouseId: p.warehouseId, lotId: lotId.get(x.lotLedgerId)!, returnLedgerId: x.returnLedgerId, qty: x.qty, cost: x.cost,
      })));
    }
  }
}

/**
 * Where each POS return goes back. A return of goods sold from lots in this store is put back into those lots, up to what each gave to that sale, so the lot's
 * quantity left and its cost are what they would have been had the sale never happened. A return whose sale left no lot behind (it came before lots existed, or the
 * goods were sold from another store) makes a lot of its own at the cost the goods left at, and says why in the lot's note.
 */
async function planRestores(tx: Tx, rows: LedgerRow[], origin: Map<number, string>, consumptions: LotConsumption[]) {
  const plan = new Map<number, LotRestore[]>();
  const notes = new Map<number, string>();
  const byOut = new Map<number, LotConsumption[]>();
  for (const c of consumptions) if (!c.uncosted && c.lotLedgerId !== null) byOut.set(c.outLedgerId, [...(byOut.get(c.outLedgerId) ?? []), c]);
  const outsOfBill = new Map<string, number[]>();
  for (const r of rows) if (r.sourceType === "pos_bill" && dec(r.qtyOut).gt(0)) outsOfBill.set(r.sourceId, [...(outsOfBill.get(r.sourceId) ?? []), r.id]);
  const used = new Map<string, ReturnType<typeof dec>>();
  for (const r of rows) {
    if (r.sourceType !== "pos_return" || !dec(r.qtyIn).gt(0)) continue;
    const [bill] = await originDocuments(tx, "pos_return", r.sourceId);
    const outs = bill ? (outsOfBill.get(bill.id) ?? []) : [];
    let need = dec(r.qtyIn);
    const put: LotRestore[] = [];
    for (const out of outs) {
      for (const c of byOut.get(out) ?? []) {
        if (!need.gt(0)) break;
        const key = `${out}|${c.lotLedgerId}`;
        const left = dec(c.qty).minus(used.get(key) ?? 0);
        if (!left.gt(0)) continue;
        const take = left.lte(need) ? left : need;
        put.push({ lotLedgerId: c.lotLedgerId!, qty: take.toFixed(4), cost: round2(dec(c.cost).times(take).div(c.qty)).toFixed(2) });
        used.set(key, (used.get(key) ?? dec(0)).plus(take));
        need = need.minus(take);
      }
    }
    if (put.length) plan.set(r.id, put);
    if (need.gt(0)) notes.set(r.id, put.length ? "part went back to its lots" : outs.length ? "sale was not costed from a lot" : origin.has(r.id) ? "sold from another store" : "sale predates lots");
  }
  return { plan, notes };
}

/**
 * Receipt-time lots take their landed cost to the paisa. A line's charges are shared over the pieces that carry them now: the pieces in stock (what was received
 * into stock and what was later passed from hold), and the pieces still on hold. Pieces rejected from hold went back to the supplier, so they carry nothing: their
 * share goes to the pieces that stayed. Within the line the shares are cut by whole paise and the odd paise go to the lots with the largest remainders, so the lots
 * always add up to the charge, however many times goods were released or rejected.
 */
async function landedShares(tx: Tx, companyId: string, rows: LedgerRow[]) {
  const out = new Map<number, { total: string; share: string }>();
  const lineIds = [...new Set(rows.filter((r) => r.sourceLineId && (r.sourceType === "grn" || r.sourceType === "grn_hold") && dec(r.qtyIn).gt(0)).map((r) => r.sourceLineId!))];
  if (!lineIds.length) return out;
  const lines = await tx.select({ id: tables.goodsReceiptLines.id, itemId: tables.goodsReceiptLines.itemId, rate: tables.goodsReceiptLines.rate, landed: tables.goodsReceiptLines.landedTotal })
    .from(tables.goodsReceiptLines).where(inArray(tables.goodsReceiptLines.id, lineIds));
  // Every row of these lines in every store (a line's pieces are in the stock store and the hold store), without cancelled documents.
  const whole = (await effectiveLedger(tx, companyId, { itemIds: [...new Set(lines.map((l) => l.itemId))] })).filter((r) => r.sourceLineId && lineIds.includes(r.sourceLineId));
  const holdWarehouses = new Set((await tx.select({ id: tables.warehouses.id }).from(tables.warehouses).where(eq(tables.warehouses.qualityHold, true))).map((w) => w.id));
  for (const line of lines) {
    if (!dec(line.landed).gt(0)) continue;
    const mine = whole.filter((r) => r.sourceLineId === line.id && r.itemId === line.itemId && (r.sourceType === "grn" || r.sourceType === "grn_hold"));
    const holdRows = mine.filter((r) => r.sourceType === "grn_hold" && holdWarehouses.has(r.warehouseId));
    const holdIn = holdRows.reduce((t, r) => t.plus(r.qtyIn), dec(0));
    const holdOut = holdRows.reduce((t, r) => t.plus(r.qtyOut), dec(0));
    const stillOnHold = holdIn.minus(holdOut);
    // The pieces that carry the charge: what is (or was received into) stock, and what is still on hold. Rejected pieces went back and carry nothing.
    const members = mine.filter((r) => dec(r.qtyIn).gt(0)).map((r) => {
      const isHold = r.sourceType === "grn_hold" && holdWarehouses.has(r.warehouseId);
      const weight = isHold ? (stillOnHold.gt(0) && holdIn.gt(0) ? stillOnHold.times(r.qtyIn).div(holdIn) : dec(0)) : dec(r.qtyIn);
      return { id: r.id, weight, qtyIn: r.qtyIn };
    });
    if (!members.some((m) => m.weight.gt(0))) continue;
    const shares = allocateCharge("units", members.map((m) => ({ key: m.id, qty: m.weight })), line.landed);
    for (const m of members) {
      const share = shares.find((x) => x.key === m.id)!.amount;
      out.set(m.id, { share, total: round2(dec(m.qtyIn).times(line.rate)).plus(share).toFixed(2) });
    }
  }
  return out;
}

/** A return goes back into stock at what the goods cost when they were sold: the original sale's lot consumption, not today's cost. */
async function returnCosts(tx: Tx, company: Company, rows: LedgerRow[], fresh: LotConsumption[]) {
  const out = new Map<number, string>();
  const rowById = new Map(rows.map((r) => [r.id, r]));
  for (const r of rows) {
    if (!RETURN_SOURCES.has(r.sourceType) || dec(r.qtyIn).lte(0)) continue;
    const origins = await originDocuments(tx, r.sourceType, r.sourceId);
    for (const o of origins) {
      // The sale may be in this same store: read it from the replay just made.
      let cost = dec(0), qty = dec(0);
      for (const c of fresh) {
        const source = rowById.get(c.outLedgerId);
        if (c.uncosted || !source || source.sourceType !== o.type || source.sourceId !== o.id) continue;
        cost = cost.plus(c.cost); qty = qty.plus(c.qty);
      }
      if (!qty.gt(0)) {
        const [c] = await tx.execute<{ cost: string | null; qty: string | null }>(sql`
          select sum(c.cost)::text as cost, sum(c.qty)::text as qty
          from lot_consumptions c join stock_ledger l on l.id = c.ledger_id
          where c.company_id = ${company.id} and c.item_id = ${r.itemId} and not c.uncosted and l.source_type = ${o.type} and l.source_id = ${o.id}`);
        cost = dec(c?.cost ?? 0); qty = dec(c?.qty ?? 0);
      }
      if (qty.gt(0)) { out.set(r.id, cost.div(qty).toFixed(4)); break; }
    }
  }
  return out;
}

async function originDocuments(tx: Tx, sourceType: string, sourceId: string): Promise<{ type: string; id: string }[]> {
  if (sourceType === "credit_note") {
    const [n] = await tx.select({ invoiceId: tables.creditNotes.invoiceId }).from(tables.creditNotes).where(eq(tables.creditNotes.id, sourceId));
    if (!n) return [];
    const viaDelivery = await tx.execute<{ note_id: string }>(sql`
      select distinct dl.note_id::text as note_id from sales_invoice_lines l join delivery_note_lines dl on dl.id = l.delivery_line_id where l.invoice_id = ${n.invoiceId}`);
    return [{ type: "sales_invoice", id: n.invoiceId }, ...[...viaDelivery].map((d) => ({ type: "delivery_note", id: d.note_id }))];
  }
  if (sourceType === "delivery_return") {
    const [n] = await tx.select({ noteId: tables.deliveryReturns.noteId }).from(tables.deliveryReturns).where(eq(tables.deliveryReturns.id, sourceId));
    return n ? [{ type: "delivery_note", id: n.noteId }] : [];
  }
  const [n] = await tx.select({ billId: tables.posReturns.billId }).from(tables.posReturns).where(eq(tables.posReturns.id, sourceId));
  return n ? [{ type: "pos_bill", id: n.billId }] : [];
}

/** Builds lots for any item and warehouse that has stock movements but no lots yet (stock posted before lots existed). */
export async function ensureLots(tx: Tx, company: Company) {
  const missing = await tx.execute<{ item_id: string; warehouse_id: string }>(sql`
    select distinct l.item_id::text, l.warehouse_id::text from stock_ledger l
    where l.company_id = ${company.id} and not l.is_reversal and l.qty_in > 0
      and not exists (select 1 from stock_lots s where s.ledger_id = l.id)
      and not exists (select 1 from stock_ledger r where r.is_reversal and r.source_type = l.source_type and r.source_id = l.source_id)
    limit 500`);
  if (missing.length) await rebuildLots(tx, company, [...missing].map((m) => ({ itemId: m.item_id, warehouseId: m.warehouse_id })));
  return missing.length;
}

const SALE_SOURCES = ["sales_invoice", "delivery_note", "pos_bill"];

/** Cost per piece of each sale (and each credit-note return) from the lots the goods came out of. A document with stock that had no lot behind it is left out, so it falls back to an estimate. */
export async function lotUnitCosts(tx: Tx, company: Company) {
  await ensureLots(tx, company);
  const rows = await tx.execute<{ source_type: string; source_id: string; item_id: string; cost: string; qty: string; unc: string }>(sql`
    select l.source_type, l.source_id::text as source_id, c.item_id::text as item_id,
      sum(case when c.uncosted then 0 else c.cost end)::text as cost, sum(c.qty)::text as qty, sum(case when c.uncosted then c.qty else 0 end)::text as unc
    from lot_consumptions c join stock_ledger l on l.id = c.ledger_id
    where c.company_id = ${company.id} and l.source_type in ('sales_invoice', 'delivery_note', 'pos_bill')
    group by l.source_type, l.source_id, c.item_id
    union all
    select s.source_type, s.source_id::text, s.item_id::text, sum(s.total_cost)::text, sum(s.qty_received)::text, '0'
    from stock_lots s where s.company_id = ${company.id} and s.source_type = 'credit_note'
    group by s.source_type, s.source_id, s.item_id`);
  return [...rows]
    .filter((r) => dec(r.qty).gt(0) && dec(r.unc).lte(0) && dec(r.cost).gt(0))
    .map((r) => ({ source_type: r.source_type, source_id: r.source_id, item_id: r.item_id, unit: dec(r.cost).div(r.qty).toFixed(6) }));
}

/**
 * Margin by lot: each lot received, what is left, and what the goods sold out of it cost and earned in the period. Revenue is the taxable
 * value of the sale, shared over the lots it drew from in proportion to the pieces, and the freight we paid to send it is shared the same way and
 * deducted from the margin. Returns are not netted off here.
 */
export async function lotMargins(tx: Tx, from: string, to: string, opts: { itemId?: string | undefined; page: number; pageSize: number }) {
  const company = await resolveCompany(tx);
  const co = { id: company.id, tenantId: company.tenantId };
  await ensureLots(tx, co);
  const itemFilter = opts.itemId ? sql`and s.item_id = ${opts.itemId}` : sql``;
  const base = sql`
    from stock_lots s join items i on i.id = s.item_id join warehouses w on w.id = s.warehouse_id
    left join goods_receipts r on r.id = s.source_id and s.source_type in ('grn', 'grn_hold', 'grn_cost')
    left join (
      select u.lot_id, sum(u.qty) as qty, sum(u.cost) as cost, sum(coalesce(rev.taxable, 0) * u.qty / nullif(outs.q, 0)) as revenue, sum(coalesce(rev.freight, 0) * u.qty / nullif(outs.q, 0)) as freight
      from (
        select c.lot_id, c.qty, c.cost, l.source_type, l.source_id, c.item_id
        from lot_consumptions c join stock_ledger l on l.id = c.ledger_id
        where c.company_id = ${co.id} and c.lot_id is not null and l.date between ${from}::date and ${to}::date and l.source_type = any(${`{${SALE_SOURCES.join(",")}}`}::text[])
      ) u
      left join (
        select 'sales_invoice' as st, l.invoice_id as sid, l.item_id, sum(l.taxable) as taxable, sum(coalesce(ifr.freight, 0) * l.taxable / nullif(tot.t, 0)) as freight
          from sales_invoice_lines l join sales_invoices x on x.id = l.invoice_id
          join (select invoice_id, sum(taxable) as t from sales_invoice_lines group by invoice_id) tot on tot.invoice_id = l.invoice_id
          left join ${invoiceFreightSql(co.id)} ifr on ifr.invoice_id = l.invoice_id
          where x.company_id = ${co.id} and x.status <> 'cancelled' and l.delivery_line_id is null group by l.invoice_id, l.item_id
        union all
        select 'delivery_note', dl.note_id, l.item_id, sum(l.taxable), sum(coalesce(ifr.freight, 0) * l.taxable / nullif(tot.t, 0))
          from sales_invoice_lines l join sales_invoices x on x.id = l.invoice_id join delivery_note_lines dl on dl.id = l.delivery_line_id
          join (select invoice_id, sum(taxable) as t from sales_invoice_lines group by invoice_id) tot on tot.invoice_id = l.invoice_id
          left join ${invoiceFreightSql(co.id)} ifr on ifr.invoice_id = l.invoice_id
          where x.company_id = ${co.id} and x.status <> 'cancelled' group by dl.note_id, l.item_id
        union all
        select 'pos_bill', b.id, l.item_id, sum(l.taxable), 0::numeric from pos_bill_lines l join pos_bills b on b.id = l.bill_id where b.company_id = ${co.id} and b.status = 'paid' group by b.id, l.item_id
      ) rev on rev.st = u.source_type and rev.sid = u.source_id and rev.item_id = u.item_id
      left join (
        select source_type, source_id, item_id, sum(qty_out) as q from stock_ledger where company_id = ${co.id} and not is_reversal and qty_out > 0 group by source_type, source_id, item_id
      ) outs on outs.source_type = u.source_type and outs.source_id = u.source_id and outs.item_id = u.item_id
      group by u.lot_id
    ) u on u.lot_id = s.id
    where s.company_id = ${co.id} ${itemFilter} and (u.qty is not null or s.received_on between ${from}::date and ${to}::date)`;
  const [count] = await tx.execute<{ n: string }>(sql`select count(*)::text as n ${base}`);
  const rows = await tx.execute<{
    id: string; item_id: string; item: string; warehouse: string; received_on: string; batch_no: string | null; receipt: string | null; source_type: string;
    qty_received: string; unit_cost: string; landed_total: string; total_cost: string; qty_remaining: string; sold_qty: string | null; sold_cost: string | null; revenue: string | null; freight: string | null;
  }>(sql`
    select s.id::text as id, s.item_id::text as item_id, i.name as item, w.name as warehouse, s.received_on::text as received_on, s.batch_no, r.number as receipt, s.source_type,
      s.qty_received::text, s.unit_cost::text, s.landed_total::text, s.total_cost::text, s.qty_remaining::text, u.qty::text as sold_qty, u.cost::text as sold_cost, u.revenue::text as revenue, u.freight::text as freight
    ${base} order by s.received_on desc, s.id limit ${opts.pageSize} offset ${(opts.page - 1) * opts.pageSize}`);
  const [unc] = await tx.execute<{ q: string }>(sql`
    select coalesce(sum(c.qty), 0)::text as q from lot_consumptions c join stock_ledger l on l.id = c.ledger_id
    where c.company_id = ${co.id} and c.uncosted and l.date between ${from}::date and ${to}::date and l.source_type = any(${`{${SALE_SOURCES.join(",")}}`}::text[])`);
  return {
    from, to, page: opts.page, pageSize: opts.pageSize, total: Number(count?.n ?? 0), uncostedQty: dec(unc?.q ?? 0).toFixed(4),
    rows: [...rows].map((r) => {
      const revenue = dec(r.revenue ?? 0), cost = dec(r.sold_cost ?? 0), freight = dec(r.freight ?? 0), margin = revenue.minus(cost).minus(freight);
      return {
        lotId: r.id, itemId: r.item_id, item: r.item, warehouse: r.warehouse, receivedOn: r.received_on, batchNo: r.batch_no, receipt: r.receipt, sourceType: r.source_type,
        qtyReceived: r.qty_received, unitCost: r.unit_cost, landedTotal: r.landed_total, totalCost: r.total_cost, qtyRemaining: r.qty_remaining,
        soldQty: dec(r.sold_qty ?? 0).toFixed(4), costOfSold: cost.toFixed(2), revenue: revenue.toFixed(2), freight: freight.toFixed(2), margin: margin.toFixed(2),
        marginPct: revenue.gt(0) ? margin.div(revenue).times(100).toFixed(1) : null,
      };
    }),
  };
}
