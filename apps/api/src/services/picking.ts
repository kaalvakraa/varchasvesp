import { and, asc, desc, eq, inArray, sql } from "drizzle-orm";
import { tables, type Tx } from "@varchasv/db";
import { binDrift, businessDate, dec, missingLines, planPick, planScan, type Dec } from "@varchasv/domain";
import { audit } from "../lib/audit.js";
import { badRequest, conflict, notFound } from "../lib/errors.js";
import { resolveCompany } from "./accounting.js";
import { itemByCode } from "./barcodes.js";
import { documentNumber, stockPositions } from "./inventory.js";
import { orderReservations, recordPickOutcome } from "./reservations.js";

/**
 * Bins say where pieces sit inside a godown; they are a register of locations, not a second stock ledger. Pick lists turn the
 * stock set aside for an order into a walk through the bins, checked by scanning. Completing a list takes the picked pieces out of
 * their bins; it does not move stock (the challan does that), so a bin can only ever drift above the stock, never move it.
 */
interface Actor { tenantId: string; userId: string; ip?: string | undefined }
const SERIES = { docType: "pick_list", name: "Pick lists", pattern: "PK/{FY}/{SEQ:5}" };

async function stockInWarehouse(tx: Tx, companyId: string, warehouseId: string, itemIds?: string[]): Promise<Map<string, Dec>> {
  const company = await resolveCompany(tx, companyId);
  const rows = await stockPositions(tx, company, businessDate(), { warehouseId, ...(itemIds ? { itemIds } : {}) });
  const m = new Map<string, Dec>();
  for (const r of rows) m.set(r.itemId, (m.get(r.itemId) ?? dec(0)).plus(r.qty));
  return m;
}

async function binsOfWarehouse(tx: Tx, warehouseId: string) {
  return tx.select().from(tables.warehouseBins).where(and(eq(tables.warehouseBins.warehouseId, warehouseId), eq(tables.warehouseBins.archived, false))).orderBy(asc(tables.warehouseBins.code));
}

async function holdingsOf(tx: Tx, binIds: string[]) {
  if (!binIds.length) return [];
  return tx.select({ binId: tables.binStock.binId, itemId: tables.binStock.itemId, qty: tables.binStock.qty, code: tables.warehouseBins.code, name: tables.items.name })
    .from(tables.binStock).innerJoin(tables.warehouseBins, eq(tables.warehouseBins.id, tables.binStock.binId)).innerJoin(tables.items, eq(tables.items.id, tables.binStock.itemId))
    .where(inArray(tables.binStock.binId, binIds));
}

async function logBinMove(tx: Tx, actor: Actor, moves: { binId: string; itemId: string; qty: string; kind: "put_away" | "move_in" | "move_out" | "pick" | "receive" | "dispatch"; refType?: string; refId?: string }[]) {
  if (!moves.length) return;
  await tx.insert(tables.binStockMoves).values(moves.map((m) => ({ tenantId: actor.tenantId, binId: m.binId, itemId: m.itemId, qty: m.qty, kind: m.kind, refType: m.refType ?? null, refId: m.refId ?? null, by: actor.userId })));
}

// ---- bins ------------------------------------------------------------------------------------------

/** What every bin holds, across all the godowns (or one), with the last time it moved. */
export async function stockByBin(tx: Tx, q: { warehouseId?: string | undefined; companyId?: string | undefined }) {
  const company = await resolveCompany(tx, q.companyId);
  const last = tx.select({ binId: tables.binStockMoves.binId, itemId: tables.binStockMoves.itemId, at: sql<Date>`max(${tables.binStockMoves.at})`.as("last_at") })
    .from(tables.binStockMoves).groupBy(tables.binStockMoves.binId, tables.binStockMoves.itemId).as("last_moves");
  const rows = await tx.select({
    warehouseId: tables.warehouses.id, warehouse: tables.warehouses.name, binId: tables.warehouseBins.id, bin: tables.warehouseBins.code,
    itemId: tables.items.id, item: tables.items.name, color: tables.items.color, size: tables.items.size, qty: tables.binStock.qty, lastMovedAt: last.at,
  }).from(tables.binStock)
    .innerJoin(tables.warehouseBins, eq(tables.warehouseBins.id, tables.binStock.binId)).innerJoin(tables.warehouses, eq(tables.warehouses.id, tables.warehouseBins.warehouseId))
    .innerJoin(tables.items, eq(tables.items.id, tables.binStock.itemId))
    .leftJoin(last, and(eq(last.binId, tables.binStock.binId), eq(last.itemId, tables.binStock.itemId)))
    .where(and(eq(tables.warehouseBins.companyId, company.id), q.warehouseId ? eq(tables.warehouseBins.warehouseId, q.warehouseId) : undefined))
    .orderBy(asc(tables.warehouses.name), asc(tables.warehouseBins.code), asc(tables.items.name));
  return rows.map((r) => ({ ...r, qty: dec(r.qty).toFixed(4) }));
}

/** The movement history of one bin, newest first. */
export async function binMoves(tx: Tx, binId: string) {
  const [bin] = await tx.select().from(tables.warehouseBins).where(eq(tables.warehouseBins.id, binId));
  if (!bin) throw notFound();
  const rows = await tx.select({ move: tables.binStockMoves, item: tables.items.name, user: tables.users.name })
    .from(tables.binStockMoves).innerJoin(tables.items, eq(tables.items.id, tables.binStockMoves.itemId)).leftJoin(tables.users, eq(tables.users.id, tables.binStockMoves.by))
    .where(eq(tables.binStockMoves.binId, binId)).orderBy(desc(tables.binStockMoves.at)).limit(200);
  return { bin: { id: bin.id, code: bin.code }, moves: rows.map((r) => ({ id: r.move.id, at: r.move.at, kind: r.move.kind, item: r.item, qty: dec(r.move.qty).toFixed(4), by: r.user, refType: r.move.refType, refId: r.move.refId })) };
}

export async function createBin(tx: Tx, actor: Actor, b: { warehouseId: string; code: string; note?: string | undefined; companyId?: string | undefined }) {
  const company = await resolveCompany(tx, b.companyId);
  const [w] = await tx.select({ id: tables.warehouses.id }).from(tables.warehouses).where(and(eq(tables.warehouses.id, b.warehouseId), eq(tables.warehouses.companyId, company.id)));
  if (!w) throw badRequest("unknown_warehouse");
  const code = b.code.trim().toUpperCase();
  const [dup] = await tx.select({ id: tables.warehouseBins.id }).from(tables.warehouseBins).where(and(eq(tables.warehouseBins.warehouseId, b.warehouseId), eq(tables.warehouseBins.code, code)));
  if (dup) throw conflict("bin_exists");
  const [anyBin] = await tx.select({ id: tables.warehouseBins.id }).from(tables.warehouseBins).where(and(eq(tables.warehouseBins.warehouseId, b.warehouseId), eq(tables.warehouseBins.archived, false))).limit(1);
  const [row] = await tx.insert(tables.warehouseBins).values({ tenantId: actor.tenantId, companyId: company.id, warehouseId: b.warehouseId, code, note: b.note?.trim() || null, isReceiving: !anyBin }).returning();
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "create", entity: "warehouse_bin", entityId: row!.id, after: { code }, ip: actor.ip });
  return row!;
}

export async function archiveBin(tx: Tx, actor: Actor, id: string) {
  const [bin] = await tx.select().from(tables.warehouseBins).where(eq(tables.warehouseBins.id, id));
  if (!bin) throw notFound();
  const [held] = await tx.select({ id: tables.binStock.id }).from(tables.binStock).where(eq(tables.binStock.binId, id)).limit(1);
  if (held) throw conflict("bin_not_empty");
  await tx.update(tables.warehouseBins).set({ archived: true, isReceiving: false }).where(eq(tables.warehouseBins.id, id));
  if (bin.isReceiving) {
    // Received pieces still need somewhere to land: the next bin by code takes over.
    const [next] = await tx.select({ id: tables.warehouseBins.id }).from(tables.warehouseBins).where(and(eq(tables.warehouseBins.warehouseId, bin.warehouseId), eq(tables.warehouseBins.archived, false))).orderBy(asc(tables.warehouseBins.code)).limit(1);
    if (next) await tx.update(tables.warehouseBins).set({ isReceiving: true }).where(eq(tables.warehouseBins.id, next.id));
  }
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "warehouse_bin", entityId: id, after: { archived: true }, ip: actor.ip });
}

/** Chooses the bin where received and returned pieces of this godown land. */
export async function setReceivingBin(tx: Tx, actor: Actor, id: string) {
  const [bin] = await tx.select().from(tables.warehouseBins).where(eq(tables.warehouseBins.id, id)).for("update");
  if (!bin || bin.archived) throw notFound();
  if (bin.isReceiving) return;
  await tx.update(tables.warehouseBins).set({ isReceiving: false }).where(and(eq(tables.warehouseBins.warehouseId, bin.warehouseId), eq(tables.warehouseBins.isReceiving, true)));
  await tx.update(tables.warehouseBins).set({ isReceiving: true }).where(eq(tables.warehouseBins.id, id));
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "warehouse_bin", entityId: id, after: { receiving: true }, ip: actor.ip });
}

/**
 * Stock that was in the godown before bins were set up has no bin. This puts all of it in the receiving bin so the bins add up to the stock;
 * from then on receipts and dispatches keep them level. Returns how many items were placed and how many pieces.
 */
export async function placeUnplacedStock(tx: Tx, actor: Actor, warehouseId: string) {
  const [w] = await tx.select().from(tables.warehouses).where(eq(tables.warehouses.id, warehouseId));
  if (!w) throw notFound();
  const bins = await binsOfWarehouse(tx, warehouseId);
  const receiving = bins.find((b) => b.isReceiving) ?? bins[0];
  if (!receiving) throw badRequest("no_bins");
  const overview = await binOverview(tx, warehouseId);
  let pieces = dec(0);
  for (const u of overview.unplaced) {
    await tx.execute(sql`select pg_advisory_xact_lock(hashtextextended(${`putaway:${actor.tenantId}:${warehouseId}:${u.itemId}`}, 0))`);
    await tx.insert(tables.binStock).values({ tenantId: actor.tenantId, binId: receiving.id, itemId: u.itemId, qty: u.qty })
      .onConflictDoUpdate({ target: [tables.binStock.binId, tables.binStock.itemId], set: { qty: sql`${tables.binStock.qty} + ${u.qty}` } });
    await logBinMove(tx, actor, [{ binId: receiving.id, itemId: u.itemId, qty: u.qty, kind: "put_away" }]);
    pieces = pieces.plus(u.qty);
  }
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "warehouse_bin", entityId: receiving.id, after: { placedUnplaced: { items: overview.unplaced.length, pieces: pieces.toFixed(4) } }, ip: actor.ip });
  return { items: overview.unplaced.length, pieces: pieces.toFixed(4), bin: receiving.code };
}

/** The godown's bins with what is in each, what is in stock but not yet put in any bin, and any item shelved beyond the stock. */
export async function binOverview(tx: Tx, warehouseId: string) {
  const [w] = await tx.select().from(tables.warehouses).where(eq(tables.warehouses.id, warehouseId));
  if (!w) throw notFound();
  const bins = await binsOfWarehouse(tx, warehouseId);
  const holdings = await holdingsOf(tx, bins.map((b) => b.id));
  const stock = await stockInWarehouse(tx, w.companyId, warehouseId);
  const placed = new Map<string, Dec>();
  for (const h of holdings) placed.set(h.itemId, (placed.get(h.itemId) ?? dec(0)).plus(h.qty));
  const stockedIds = [...stock].filter(([, q]) => q.gt(0)).map(([id]) => id);
  const names = stockedIds.length ? await tx.select({ id: tables.items.id, name: tables.items.name }).from(tables.items).where(inArray(tables.items.id, stockedIds)) : [];
  const unplaced = stockedIds.flatMap((id) => {
    const left = stock.get(id)!.minus(placed.get(id) ?? 0);
    return left.gt(0) ? [{ itemId: id, item: names.find((n) => n.id === id)?.name ?? "", qty: left.toFixed(4) }] : [];
  });
  const drift = binDrift(holdings.map((h) => ({ itemId: h.itemId, qty: h.qty })), new Map([...stock].map(([k, v]) => [k, v.toFixed(4)])))
    .map((d) => ({ ...d, item: holdings.find((h) => h.itemId === d.itemId)?.name ?? "" }));
  return {
    warehouse: { id: w.id, name: w.name },
    bins: bins.map((b) => ({ id: b.id, code: b.code, note: b.note, receiving: b.isReceiving, items: holdings.filter((h) => h.binId === b.id).map((h) => ({ itemId: h.itemId, item: h.name, qty: dec(h.qty).toFixed(4) })) })),
    unplaced, drift,
  };
}

/** Puts pieces away in a bin. Only what the godown holds and no bin has yet can be put away. */
export async function putAway(tx: Tx, actor: Actor, b: { binId: string; itemId: string; qty: string }) {
  const [bin] = await tx.select().from(tables.warehouseBins).where(eq(tables.warehouseBins.id, b.binId));
  if (!bin || bin.archived) throw notFound();
  if (!dec(b.qty).gt(0)) throw badRequest("qty_must_be_positive");
  // Two people putting the same item away at once must not both see the same unplaced pieces.
  await tx.execute(sql`select pg_advisory_xact_lock(hashtextextended(${`putaway:${actor.tenantId}:${bin.warehouseId}:${b.itemId}`}, 0))`);
  const stock = (await stockInWarehouse(tx, bin.companyId, bin.warehouseId, [b.itemId])).get(b.itemId) ?? dec(0);
  const [placed] = await tx.select({ q: sql<string>`coalesce(sum(${tables.binStock.qty}), 0)::text` }).from(tables.binStock)
    .innerJoin(tables.warehouseBins, eq(tables.warehouseBins.id, tables.binStock.binId))
    .where(and(eq(tables.warehouseBins.warehouseId, bin.warehouseId), eq(tables.binStock.itemId, b.itemId)));
  if (dec(b.qty).gt(stock.minus(placed?.q ?? 0))) throw badRequest("more_than_unplaced");
  await tx.insert(tables.binStock).values({ tenantId: actor.tenantId, binId: b.binId, itemId: b.itemId, qty: dec(b.qty).toFixed(4) })
    .onConflictDoUpdate({ target: [tables.binStock.binId, tables.binStock.itemId], set: { qty: sql`${tables.binStock.qty} + ${dec(b.qty).toFixed(4)}` } });
  await logBinMove(tx, actor, [{ binId: b.binId, itemId: b.itemId, qty: dec(b.qty).toFixed(4), kind: "put_away" }]);
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "warehouse_bin", entityId: b.binId, after: { putAway: { itemId: b.itemId, qty: b.qty } }, ip: actor.ip });
}

/** Moves pieces from one bin to another in the same godown. */
export async function moveBetweenBins(tx: Tx, actor: Actor, b: { fromBinId: string; toBinId: string; itemId: string; qty: string }) {
  const bins = await tx.select().from(tables.warehouseBins).where(inArray(tables.warehouseBins.id, [b.fromBinId, b.toBinId]));
  const from = bins.find((x) => x.id === b.fromBinId), to = bins.find((x) => x.id === b.toBinId);
  if (!from || !to || from.id === to.id || to.archived) throw notFound();
  if (from.warehouseId !== to.warehouseId) throw badRequest("different_warehouse");
  const [row] = await tx.select().from(tables.binStock).where(and(eq(tables.binStock.binId, from.id), eq(tables.binStock.itemId, b.itemId))).for("update");
  if (!row || dec(b.qty).gt(row.qty) || !dec(b.qty).gt(0)) throw badRequest("more_than_in_bin");
  const left = dec(row.qty).minus(b.qty);
  if (left.gt(0)) await tx.update(tables.binStock).set({ qty: left.toFixed(4) }).where(eq(tables.binStock.id, row.id));
  else await tx.delete(tables.binStock).where(eq(tables.binStock.id, row.id));
  await tx.insert(tables.binStock).values({ tenantId: actor.tenantId, binId: to.id, itemId: b.itemId, qty: dec(b.qty).toFixed(4) })
    .onConflictDoUpdate({ target: [tables.binStock.binId, tables.binStock.itemId], set: { qty: sql`${tables.binStock.qty} + ${dec(b.qty).toFixed(4)}` } });
  await logBinMove(tx, actor, [
    { binId: from.id, itemId: b.itemId, qty: dec(b.qty).negated().toFixed(4), kind: "move_out" },
    { binId: to.id, itemId: b.itemId, qty: dec(b.qty).toFixed(4), kind: "move_in" },
  ]);
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "warehouse_bin", entityId: from.id, after: { moveTo: to.code, itemId: b.itemId, qty: b.qty }, ip: actor.ip });
}

// ---- pick lists --------------------------------------------------------------------------------------

/** Makes a pick list from the stock set aside for the order and not already on another list or already picked and waiting to be sent. */
export async function createPickList(tx: Tx, actor: Actor, b: { orderId: string; warehouseId: string; companyId?: string | undefined }) {
  const company = await resolveCompany(tx, b.companyId);
  const [w] = await tx.select({ id: tables.warehouses.id }).from(tables.warehouses).where(and(eq(tables.warehouses.id, b.warehouseId), eq(tables.warehouses.companyId, company.id)));
  if (!w) throw badRequest("unknown_warehouse");
  const res = await orderReservations(tx, b.orderId);
  if (res.status !== "open" && res.status !== "partial") throw conflict("order_not_open");
  const lineIds = res.lines.map((l) => l.lineId);
  // What earlier lists already cover: open lists in full, finished lists for what was picked but not yet sent.
  const prior = lineIds.length ? await tx.select({
    orderLineId: tables.pickListLines.orderLineId,
    openQty: sql<string>`coalesce(sum(case when ${tables.pickLists.status} = 'open' then ${tables.pickListLines.toPick} else 0 end), 0)::text`,
    doneQty: sql<string>`coalesce(sum(case when ${tables.pickLists.status} = 'done' then ${tables.pickListLines.picked} else 0 end), 0)::text`,
  }).from(tables.pickListLines).innerJoin(tables.pickLists, eq(tables.pickLists.id, tables.pickListLines.listId))
    .where(inArray(tables.pickListLines.orderLineId, lineIds)).groupBy(tables.pickListLines.orderLineId) : [];
  const wants = res.lines.flatMap((l) => {
    const p = prior.find((x) => x.orderLineId === l.lineId);
    const waiting = dec(p?.doneQty ?? 0).minus(l.done);
    const covered = dec(p?.openQty ?? 0).plus(waiting.gt(0) ? waiting : 0);
    const toPick = dec(l.held).minus(covered);
    return toPick.gt(0) ? [{ lineId: l.lineId, itemId: l.itemId, toPick: toPick.toFixed(4) }] : [];
  });
  if (!wants.length) throw badRequest("nothing_to_pick");
  const bins = await binsOfWarehouse(tx, b.warehouseId);
  const holdings = await holdingsOf(tx, bins.map((x) => x.id));
  const plan = planPick(wants, holdings.map((h) => ({ binId: h.binId, code: h.code, itemId: h.itemId, qty: h.qty })));
  const number = await documentNumber(tx, actor, company, businessDate(), SERIES);
  const [list] = await tx.insert(tables.pickLists).values({ tenantId: actor.tenantId, companyId: company.id, orderId: b.orderId, warehouseId: b.warehouseId, number, createdBy: actor.userId }).returning();
  const orderLineOf = new Map(wants.map((x) => [x.lineId, x]));
  await tx.insert(tables.pickListLines).values(plan.map((a, i) => ({
    tenantId: actor.tenantId, listId: list!.id, lineNo: i + 1, orderLineId: a.lineId, itemId: orderLineOf.get(a.lineId)!.itemId, binId: a.binId, toPick: a.qty,
  })));
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "create", entity: "pick_list", entityId: list!.id, after: { number, order: b.orderId, lines: plan.length }, ip: actor.ip });
  return getPickList(tx, list!.id);
}

export async function getPickList(tx: Tx, id: string) {
  const [h] = await tx.select({ list: tables.pickLists, orderNumber: tables.salesOrders.number, customer: tables.accounts.name, warehouse: tables.warehouses.name })
    .from(tables.pickLists).innerJoin(tables.salesOrders, eq(tables.salesOrders.id, tables.pickLists.orderId))
    .innerJoin(tables.accounts, eq(tables.accounts.id, tables.salesOrders.customerId)).innerJoin(tables.warehouses, eq(tables.warehouses.id, tables.pickLists.warehouseId))
    .where(eq(tables.pickLists.id, id));
  if (!h) throw notFound();
  const rows = await tx.select({ line: tables.pickListLines, item: tables.items.name, color: tables.items.color, size: tables.items.size, bin: tables.warehouseBins.code })
    .from(tables.pickListLines).innerJoin(tables.items, eq(tables.items.id, tables.pickListLines.itemId))
    .leftJoin(tables.warehouseBins, eq(tables.warehouseBins.id, tables.pickListLines.binId))
    .where(eq(tables.pickListLines.listId, id)).orderBy(asc(tables.warehouseBins.code), asc(tables.pickListLines.lineNo));
  const lines = rows.map((r) => ({ id: r.line.id, itemId: r.line.itemId, item: r.item, color: r.color, size: r.size, bin: r.bin, toPick: dec(r.line.toPick).toFixed(4), picked: dec(r.line.picked).toFixed(4) }));
  const scans = await tx.select().from(tables.pickScans).where(eq(tables.pickScans.listId, id));
  const scanById = new Map(scans.map((x) => [x.id, x]));
  const exceptions = h.list.exceptions.map((e) => {
    const sc = e.scanId ? scanById.get(e.scanId) : undefined;
    return { ...e, resolved: !!sc?.resolvedAt, resolution: sc?.resolution ?? null, resolvedAt: sc?.resolvedAt ?? null };
  });
  return {
    id: h.list.id, number: h.list.number, status: h.list.status, orderId: h.list.orderId, orderNumber: h.orderNumber, customer: h.customer, warehouse: h.warehouse,
    exceptions, scanCount: scans.length, acceptedShort: h.list.acceptedShort, createdAt: h.list.createdAt, completedAt: h.list.completedAt,
    lines, missing: missingLines(lines), unplaced: lines.filter((l) => l.bin === null).length,
  };
}

export async function listPickLists(tx: Tx, status?: string, companyId?: string) {
  const company = await resolveCompany(tx, companyId);
  const rows = await tx.select({ list: tables.pickLists, orderNumber: tables.salesOrders.number, customer: tables.accounts.name })
    .from(tables.pickLists).innerJoin(tables.salesOrders, eq(tables.salesOrders.id, tables.pickLists.orderId)).innerJoin(tables.accounts, eq(tables.accounts.id, tables.salesOrders.customerId))
    .where(and(eq(tables.pickLists.companyId, company.id), status ? eq(tables.pickLists.status, status) : undefined)).orderBy(desc(tables.pickLists.createdAt)).limit(200);
  return rows.map((r) => ({ id: r.list.id, number: r.list.number, status: r.list.status, orderNumber: r.orderNumber, customer: r.customer, createdAt: r.list.createdAt, exceptions: r.list.exceptions.length }));
}

/**
 * A scanned code: counts toward the first open line of that item (the line in the scanned bin first), or is recorded as a wrong item or
 * an extra. Every scan is kept as a row; one that does not belong is also noted on the list for someone to deal with. A scanned bin
 * that is not the one the line named is flagged too, though the piece still counts.
 */
export async function scanPick(tx: Tx, actor: Actor, id: string, code: string, qty: number | string = 1, binCode?: string) {
  const want = dec(qty);
  if (!want.gt(0)) throw badRequest("qty_must_be_positive");
  const [list] = await tx.select().from(tables.pickLists).where(eq(tables.pickLists.id, id)).for("update");
  if (!list) throw notFound();
  if (list.status !== "open") throw conflict("pick_list_not_open");
  const lines = await tx.select().from(tables.pickListLines).where(eq(tables.pickListLines.listId, id)).for("update");
  const trimmed = code.trim().slice(0, 40);
  const scannedBin = binCode?.trim() ? binCode.trim().toUpperCase().slice(0, 20) : null;
  const bin = scannedBin ? (await tx.select().from(tables.warehouseBins).where(and(eq(tables.warehouseBins.warehouseId, list.warehouseId), eq(tables.warehouseBins.code, scannedBin))))[0] : undefined;
  const exceptions = [...list.exceptions];
  const noteException = (kind: string, scanId: string) => exceptions.push({ kind, code: trimmed, at: new Date().toISOString(), scanId });
  const itemId = await itemByCode(tx, list.companyId, code);
  const record = async (r: { lineId?: string | null; itemId: string | null; qty: string; result: "ok" | "wrong" | "extra"; binOk?: boolean | null }) =>
    (await tx.insert(tables.pickScans).values({
      tenantId: actor.tenantId, listId: id, lineId: r.lineId ?? null, itemId: r.itemId, code: trimmed, qty: r.qty, result: r.result,
      binCode: scannedBin, binOk: r.binOk ?? null, scannedBy: actor.userId,
    }).returning({ id: tables.pickScans.id }))[0]!.id;
  let result: "ok" | "wrong" | "extra" = "ok";
  let binOk: boolean | null = null;
  if (!itemId) {
    result = "wrong";
    noteException("wrong", await record({ itemId: null, qty: want.toFixed(4), result: "wrong" }));
  } else {
    const plan = planScan(lines.map((l) => ({ id: l.id, itemId: l.itemId, toPick: l.toPick, picked: l.picked, binId: l.binId })), itemId, want, bin?.id ?? null);
    result = plan.result;
    for (const take of plan.takes) {
      const l = lines.find((x) => x.id === take.lineId)!;
      l.picked = dec(l.picked).plus(take.qty).toFixed(4);
      await tx.update(tables.pickListLines).set({ picked: l.picked }).where(eq(tables.pickListLines.id, l.id));
      // Right item, wrong bin: it counts, but someone should know the shelf and the list disagree.
      const rightBin = scannedBin && l.binId ? bin?.id === l.binId : null;
      if (rightBin === false) binOk = false;
      else if (rightBin === true && binOk === null) binOk = true;
      const scanId = await record({ lineId: l.id, itemId, qty: take.qty, result: "ok", binOk: rightBin });
      if (rightBin === false) noteException("wrong_bin", scanId);
    }
    if (dec(plan.overflow).gt(0)) {
      const scanId = await record({ itemId: plan.result === "wrong" ? null : itemId, qty: plan.overflow, result: plan.result === "wrong" ? "wrong" : "extra" });
      noteException(plan.result === "wrong" ? "wrong" : "extra", scanId);
    }
  }
  if (exceptions.length !== list.exceptions.length) await tx.update(tables.pickLists).set({ exceptions }).where(eq(tables.pickLists.id, id));
  return { result, binOk, list: await getPickList(tx, id) };
}

/** Records what was decided about a scan that did not belong (a wrong item, an extra, or the wrong bin). */
export async function resolvePickException(tx: Tx, actor: Actor, listId: string, scanId: string, resolution: string) {
  const text = resolution.trim();
  if (text.length < 3) throw badRequest("reason_required");
  const [scan] = await tx.select().from(tables.pickScans).where(and(eq(tables.pickScans.id, scanId), eq(tables.pickScans.listId, listId))).for("update");
  if (!scan || (scan.result === "ok" && scan.binOk !== false)) throw notFound();
  if (scan.resolvedAt) throw conflict("exception_resolved");
  await tx.update(tables.pickScans).set({ resolvedBy: actor.userId, resolvedAt: new Date(), resolution: text.slice(0, 300) }).where(eq(tables.pickScans.id, scanId));
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "pick_list", entityId: listId, after: { resolved: scanId, resolution: text }, ip: actor.ip });
  return getPickList(tx, listId);
}

/** Finishes the list. Lines still short need the short accepted; picked pieces leave their bins. */
export async function completePickList(tx: Tx, actor: Actor, id: string, acceptShort: boolean) {
  const [list] = await tx.select().from(tables.pickLists).where(eq(tables.pickLists.id, id)).for("update");
  if (!list) throw notFound();
  if (list.status !== "open") throw conflict("pick_list_not_open");
  const lines = await tx.select().from(tables.pickListLines).where(eq(tables.pickListLines.listId, id)).for("update");
  const missing = missingLines(lines.map((l) => ({ id: l.id, itemId: l.itemId, toPick: l.toPick, picked: l.picked })));
  if (missing.length && !acceptShort) throw conflict("lines_missing");
  for (const l of lines) {
    if (!l.binId || !dec(l.picked).gt(0)) continue;
    const [row] = await tx.select().from(tables.binStock).where(and(eq(tables.binStock.binId, l.binId), eq(tables.binStock.itemId, l.itemId))).for("update");
    if (!row) continue;
    const left = dec(row.qty).minus(l.picked);
    if (left.gt(0)) await tx.update(tables.binStock).set({ qty: left.toFixed(4) }).where(eq(tables.binStock.id, row.id));
    else await tx.delete(tables.binStock).where(eq(tables.binStock.id, row.id));
    const taken = dec(l.picked).lt(row.qty) ? dec(l.picked) : dec(row.qty);
    await logBinMove(tx, actor, [{ binId: l.binId, itemId: l.itemId, qty: taken.negated().toFixed(4), kind: "pick", refType: "pick_list", refId: id }]);
  }
  await recordPickOutcome(tx, actor, list.orderId, lines.map((l) => ({ orderLineId: l.orderLineId, toPick: l.toPick, picked: l.picked })));
  await tx.update(tables.pickLists).set({ status: "done", acceptedShort: missing.length > 0, completedAt: new Date() }).where(eq(tables.pickLists.id, id));
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "pick_list", entityId: id, after: { status: "done", missing, exceptions: list.exceptions.length }, ip: actor.ip });
  return getPickList(tx, id);
}

export async function cancelPickList(tx: Tx, actor: Actor, id: string) {
  const [list] = await tx.select().from(tables.pickLists).where(eq(tables.pickLists.id, id)).for("update");
  if (!list) throw notFound();
  if (list.status !== "open") throw conflict("pick_list_not_open");
  await tx.update(tables.pickLists).set({ status: "cancelled" }).where(eq(tables.pickLists.id, id));
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "cancel", entity: "pick_list", entityId: id, ip: actor.ip });
}
