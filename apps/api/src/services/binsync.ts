import { and, asc, eq, inArray, sql } from "drizzle-orm";
import { tables, type Tx } from "@varchasv/db";
import { dec, planBinTake } from "@varchasv/domain";

/**
 * Keeps the bins in step with the stock. Every stock movement goes through `postMoves` or `reverseMoves`, and each calls this with its rows:
 * pieces coming in (a goods receipt, a customer return, a transfer in, a count that found more) land in the godown's receiving bin; pieces
 * going out (a challan, a bill, a transfer out) are taken from the bins, the receiving bin first. Pieces already picked for an order have
 * left their bin when the pick list was finished, so a challan or bill for that order uses them up first and they do not leave twice.
 *
 * A godown with no bins is left alone (nobody has set bins up there). The bins can only hold what was put in them, so when stock leaves that
 * was never shelved the bins give what they have and the rest was simply not shelved: the bins never go below zero and never claim more than
 * the godown holds. This is a register of places, not a second ledger, and it cannot make a document fail.
 */
export interface BinMove { itemId: string; warehouseId: string; qtyIn?: string | undefined; qtyOut?: string | undefined }

const lockKey = (tenantId: string, warehouseId: string, itemId: string) => `putaway:${tenantId}:${warehouseId}:${itemId}`;

export async function syncBins(tx: Tx, tenantId: string, sourceType: string, sourceId: string, moves: BinMove[], reversal = false) {
  if (!moves.length) return;
  const net = new Map<string, { warehouseId: string; itemId: string; qty: ReturnType<typeof dec> }>();
  for (const m of moves) {
    const k = `${m.warehouseId}|${m.itemId}`;
    const cur = net.get(k) ?? { warehouseId: m.warehouseId, itemId: m.itemId, qty: dec(0) };
    cur.qty = cur.qty.plus(m.qtyIn ?? 0).minus(m.qtyOut ?? 0);
    net.set(k, cur);
  }
  const whIds = [...new Set([...net.values()].map((n) => n.warehouseId))];
  const bins = await tx.select().from(tables.warehouseBins).where(and(inArray(tables.warehouseBins.warehouseId, whIds), eq(tables.warehouseBins.archived, false))).orderBy(asc(tables.warehouseBins.code));
  if (!bins.length) return;
  const binsOf = (wh: string) => bins.filter((b) => b.warehouseId === wh);
  const orderId = await orderOf(tx, sourceType, sourceId);
  const log: { tenantId: string; binId: string; itemId: string; qty: string; kind: "receive" | "dispatch"; refType: string; refId: string }[] = [];

  for (const n of [...net.values()].sort((a, b) => `${a.warehouseId}${a.itemId}`.localeCompare(`${b.warehouseId}${b.itemId}`))) {
    if (n.qty.isZero()) continue;
    const mine = binsOf(n.warehouseId);
    if (!mine.length) continue;
    await tx.execute(sql`select pg_advisory_xact_lock(hashtextextended(${lockKey(tenantId, n.warehouseId, n.itemId)}, 0))`);
    if (n.qty.gt(0)) {
      const receiving = mine.find((b) => b.isReceiving) ?? mine[0]!;
      await tx.insert(tables.binStock).values({ tenantId, binId: receiving.id, itemId: n.itemId, qty: n.qty.toFixed(4) })
        .onConflictDoUpdate({ target: [tables.binStock.binId, tables.binStock.itemId], set: { qty: sql`${tables.binStock.qty} + ${n.qty.toFixed(4)}` } });
      log.push({ tenantId, binId: receiving.id, itemId: n.itemId, qty: n.qty.toFixed(4), kind: "receive", refType: sourceType, refId: sourceId });
      continue;
    }
    const want = n.qty.abs();
    // Picked pieces of this order waiting to leave have already left their bins.
    let staged = dec(0);
    let stagedLines: { id: string; waiting: ReturnType<typeof dec> }[] = [];
    if (orderId && !reversal) {
      const rows = await tx.select({ id: tables.pickListLines.id, picked: tables.pickListLines.picked, dispatched: tables.pickListLines.dispatchedQty })
        .from(tables.pickListLines).innerJoin(tables.pickLists, eq(tables.pickLists.id, tables.pickListLines.listId))
        .where(and(eq(tables.pickLists.orderId, orderId), eq(tables.pickLists.warehouseId, n.warehouseId), eq(tables.pickLists.status, "done"), eq(tables.pickListLines.itemId, n.itemId)))
        .orderBy(asc(tables.pickLists.completedAt), asc(tables.pickListLines.lineNo)).for("update");
      stagedLines = rows.map((r) => ({ id: r.id, waiting: dec(r.picked).minus(r.dispatched) })).filter((r) => r.waiting.gt(0));
      staged = stagedLines.reduce((t, r) => t.plus(r.waiting), dec(0));
    }
    const held = await tx.select().from(tables.binStock).where(and(inArray(tables.binStock.binId, mine.map((b) => b.id)), eq(tables.binStock.itemId, n.itemId))).for("update");
    const plan = planBinTake(want, held.map((h) => ({ binId: h.binId, code: mine.find((b) => b.id === h.binId)!.code, qty: h.qty, receiving: !!mine.find((b) => b.id === h.binId)!.isReceiving })), staged);
    let toUse = dec(plan.fromStaged);
    for (const l of stagedLines) {
      if (!toUse.gt(0)) break;
      const use = l.waiting.lt(toUse) ? l.waiting : toUse;
      await tx.update(tables.pickListLines).set({ dispatchedQty: sql`${tables.pickListLines.dispatchedQty} + ${use.toFixed(4)}` }).where(eq(tables.pickListLines.id, l.id));
      toUse = toUse.minus(use);
    }
    for (const t of plan.takes) {
      const row = held.find((h) => h.binId === t.binId)!;
      const left = dec(row.qty).minus(t.qty);
      if (left.gt(0)) await tx.update(tables.binStock).set({ qty: left.toFixed(4) }).where(eq(tables.binStock.id, row.id));
      else await tx.delete(tables.binStock).where(eq(tables.binStock.id, row.id));
      log.push({ tenantId, binId: t.binId, itemId: n.itemId, qty: dec(t.qty).negated().toFixed(4), kind: "dispatch", refType: sourceType, refId: sourceId });
    }
  }
  if (log.length) await tx.insert(tables.binStockMoves).values(log.map((l) => ({ ...l, by: null })));
}

/** The sales order a challan or invoice belongs to, when it has one: its picked pieces are already out of the bins. */
async function orderOf(tx: Tx, sourceType: string, sourceId: string): Promise<string | null> {
  if (sourceType === "delivery_note") {
    const [n] = await tx.select({ orderId: tables.deliveryNotes.orderId }).from(tables.deliveryNotes).where(eq(tables.deliveryNotes.id, sourceId));
    return n?.orderId ?? null;
  }
  if (sourceType === "sales_invoice") {
    const [n] = await tx.select({ orderId: tables.salesInvoices.orderId }).from(tables.salesInvoices).where(eq(tables.salesInvoices.id, sourceId));
    return n?.orderId ?? null;
  }
  return null;
}
