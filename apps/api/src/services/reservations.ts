import { and, eq, inArray, sql } from "drizzle-orm";
import { tables, withTenant, type Db, type Tx } from "@varchasv/db";
import { allocateIncoming, businessDate, dec, heldQty, incomingDate, planReservation, suggestSubstitutes, type Dec, type PromiseDemand, type Substitute, type PromiseSupply } from "@varchasv/domain";
import { audit } from "../lib/audit.js";
import { badRequest, conflict, notFound } from "../lib/errors.js";
import { resolveCompany } from "./accounting.js";
import { incomingLots, liveIncoming, sumByItem } from "./incoming.js";
import { reservedByItem, stockSummary } from "./inventory.js";

/**
 * Stock set aside for sales orders. A reservation belongs to one order line and stops other orders from reserving the same
 * pieces. It does not stop a challan or invoice being made for someone else: it is a promise the screens keep, not a lock on
 * the godown. What a reservation still holds is worked out each time (see `heldQty`), so delivering a line releases it.
 */
interface Actor { tenantId: string; userId: string; ip?: string | undefined }

/** What each item has in stock outside quality hold. */
async function usableStock(tx: Tx, company: Awaited<ReturnType<typeof resolveCompany>>): Promise<Map<string, Dec>> {
  const summary = await stockSummary(tx, company, businessDate());
  const hold = new Set((await tx.select({ id: tables.warehouses.id }).from(tables.warehouses).where(and(eq(tables.warehouses.companyId, company.id), eq(tables.warehouses.qualityHold, true)))).map((w) => w.id));
  return new Map(summary.rows.map((r) => [r.itemId, r.warehouses.filter((w) => !hold.has(w.warehouseId)).reduce((s, w) => s.plus(w.qty), dec(0))]));
}

/** Free to reserve per item: in stock, not on hold, not already set aside for another order. Never below zero. */
async function freeToReserve(tx: Tx, company: Awaited<ReturnType<typeof resolveCompany>>) {
  const [stock, held] = await Promise.all([usableStock(tx, company), reservedByItem(tx, company.id)]);
  const free = new Map<string, Dec>();
  for (const [item, qty] of stock) { const f = qty.minus(held.get(item) ?? 0); free.set(item, f.gt(0) ? f : dec(0)); }
  return free;
}

/** Goods still to arrive on approved purchase orders that are open, by item, leaving out orders that are overdue and unconfirmed. Same basis as the backorder list. */
async function incomingByItem(tx: Tx, companyId: string, itemIds: string[]) {
  return sumByItem(liveIncoming(await incomingLots(tx, companyId, itemIds), businessDate()));
}

/** What a salesperson can promise for these items: free to reserve now, and what is on order from suppliers. */
export async function availabilityFor(tx: Tx, companyId: string, itemIds: string[]) {
  const company = await resolveCompany(tx, companyId);
  const [free, incoming] = await Promise.all([freeToReserve(tx, company), incomingByItem(tx, company.id, itemIds)]);
  return new Map(itemIds.map((i) => [i, { free: (free.get(i) ?? dec(0)).toFixed(4), incoming: (incoming.get(i) ?? dec(0)).toFixed(4) }]));
}

async function loadOrder(tx: Tx, orderId: string) {
  const [o] = await tx.select().from(tables.salesOrders).where(eq(tables.salesOrders.id, orderId)).for("update");
  if (!o) throw notFound();
  return o;
}

async function orderLines(tx: Tx, orderId: string) {
  return tx.select({
    line: tables.salesOrderLines, name: tables.items.name, styleId: tables.items.styleId, color: tables.items.color, size: tables.items.size,
    resId: tables.stockReservations.id, resQty: tables.stockReservations.qty, resReleased: tables.stockReservations.released,
  }).from(tables.salesOrderLines)
    .innerJoin(tables.items, eq(tables.items.id, tables.salesOrderLines.itemId))
    .leftJoin(tables.stockReservations, eq(tables.stockReservations.orderLineId, tables.salesOrderLines.id))
    .where(eq(tables.salesOrderLines.orderId, orderId)).orderBy(tables.salesOrderLines.lineNo);
}

const live = (status: string) => status === "open" || status === "partial";

export type EventKind = "line_added" | "line_changed" | "line_removed" | "reserved" | "confirmed" | "released" | "short_pick" | "picked" | "hold_lapsed" | "credit_hold_set" | "credit_hold_cleared" | "substituted" | "promised";
export async function logOrderEvent(tx: Tx, actor: { tenantId: string; userId: string | null }, o: { id: string; companyId: string }, kind: EventKind, e: { lineId?: string | null; qty?: string | null; reason?: string | null } = {}) {
  await tx.insert(tables.reservationEvents).values({
    tenantId: actor.tenantId, companyId: o.companyId, orderId: o.id, orderLineId: e.lineId ?? null, kind, qty: e.qty ?? null, reason: e.reason?.trim() || null, actorId: actor.userId,
  });
}

/**
 * Two orders asking for the last pieces at once must not both get them. Each takes a transaction-scoped lock per item, in a fixed
 * order so two requests never wait on each other, and only then reads what is free.
 */
export async function lockItems(tx: Tx, tenantId: string, itemIds: string[]) {
  for (const itemId of [...new Set(itemIds)].sort()) await tx.execute(sql`select pg_advisory_xact_lock(hashtextextended(${`reserve:${tenantId}:${itemId}`}, 0))`);
}

/** Same-style items with free stock, to offer when a line cannot be filled. */
async function substitutesFor(tx: Tx, companyId: string, line: { itemId: string; styleId: string | null }, short: Dec, free: Map<string, Dec>): Promise<Substitute[]> {
  if (!line.styleId) return [];
  const mates = await tx.select({ id: tables.items.id, name: tables.items.name, color: tables.items.color, size: tables.items.size }).from(tables.items)
    .where(and(eq(tables.items.companyId, companyId), eq(tables.items.styleId, line.styleId), eq(tables.items.archived, false)));
  return suggestSubstitutes(short, mates.filter((m) => m.id !== line.itemId).map((m) => ({ itemId: m.id, name: m.name, colour: m.color, size: m.size, free: (free.get(m.id) ?? dec(0)).toFixed(4) })));
}

/** The order's lines with what is ordered, delivered, set aside and still to get, and substitutes for the lines that fall short. */
export async function orderReservations(tx: Tx, orderId: string) {
  const o = await loadOrder(tx, orderId);
  const company = await resolveCompany(tx, o.companyId);
  const rows = await orderLines(tx, orderId);
  const free = await freeToReserve(tx, company);
  const lineIds = rows.map((r) => r.line.id);
  const stored = lineIds.length ? await tx.select().from(tables.orderLinePromises).where(inArray(tables.orderLinePromises.orderLineId, lineIds)).orderBy(tables.orderLinePromises.promisedOn) : [];
  const lines = [];
  for (const r of rows) {
    const done = dec(r.line.deliveredQty).gt(r.line.invoicedQty) ? dec(r.line.deliveredQty) : dec(r.line.invoicedQty);
    const held = heldQty({ reserved: r.resQty ?? 0, ordered: r.line.qty, done, orderLive: live(o.status), released: r.resReleased ?? false });
    const remaining = dec(r.line.qty).minus(done);
    const toGet = remaining.gt(0) ? remaining.minus(held) : dec(0);
    lines.push({
      lineId: r.line.id, itemId: r.line.itemId, item: r.name, color: r.color, size: r.size, ordered: dec(r.line.qty).toFixed(4), done: done.toFixed(4),
      held: held.toFixed(4), toGet: toGet.toFixed(4), freeNow: (free.get(r.line.itemId) ?? dec(0)).toFixed(4),
      promises: stored.filter((x) => x.orderLineId === r.line.id).map((x) => ({ promisedOn: x.promisedOn, source: x.source, qty: dec(x.qty).toFixed(4), note: x.note })),
      substitutes: live(o.status) && toGet.gt(0) ? await substitutesFor(tx, company.id, { itemId: r.line.itemId, styleId: r.styleId }, toGet, free) : [],
    });
  }
  return { orderId, number: o.number, status: o.status, deliverBy: o.deliverBy, lines };
}

/**
 * Sets aside what is free for each line of the order, in line order, and returns the lines with what is still short. An order on credit
 * hold sets nothing aside until an approver clears the hold. `holdDays` makes the hold lapse on that date unless the order is delivered.
 */
export async function reserveOrder(tx: Tx, actor: Actor, orderId: string, opts: { holdDays?: number | undefined; onlyLines?: string[] | undefined } = {}) {
  const o = await loadOrder(tx, orderId);
  if (!live(o.status)) throw conflict("order_not_open");
  if (o.creditHold) throw conflict("credit_hold");
  const company = await resolveCompany(tx, o.companyId);
  const all = await orderLines(tx, orderId);
  const rows = opts.onlyLines ? all.filter((r) => opts.onlyLines!.includes(r.line.id)) : all;
  await lockItems(tx, actor.tenantId, rows.map((r) => r.line.itemId));
  const free = await freeToReserve(tx, company);
  const plan = planReservation(rows.map((r) => ({
    lineId: r.line.id, itemId: r.line.itemId, ordered: r.line.qty,
    done: dec(r.line.deliveredQty).gt(r.line.invoicedQty) ? r.line.deliveredQty : r.line.invoicedQty,
    alreadyHeld: heldQty({ reserved: r.resQty ?? 0, ordered: r.line.qty, done: dec(r.line.deliveredQty).gt(r.line.invoicedQty) ? r.line.deliveredQty : r.line.invoicedQty, orderLive: true, released: r.resReleased ?? false }),
  })), free);
  const holdUntil = opts.holdDays && opts.holdDays > 0 ? new Date(Date.parse(`${businessDate()}T00:00:00Z`) + opts.holdDays * 86_400_000).toISOString().slice(0, 10) : null;
  let reserved = 0;
  for (const a of plan) {
    if (!dec(a.give).gt(0)) continue;
    const r = rows.find((x) => x.line.id === a.lineId)!;
    const base = r.resReleased ? dec(0) : dec(r.resQty ?? 0);
    const qty = base.plus(a.give).toFixed(4);
    if (r.resId) {
      await tx.update(tables.stockReservations).set({ qty, released: false, status: "held", releaseReason: null, releasedAt: null, holdUntil, reservedBy: actor.userId, updatedAt: new Date() }).where(eq(tables.stockReservations.id, r.resId));
    } else {
      await tx.insert(tables.stockReservations).values({ tenantId: actor.tenantId, companyId: company.id, orderLineId: a.lineId, itemId: a.itemId, qty, holdUntil, reservedBy: actor.userId });
    }
    await logOrderEvent(tx, actor, o, "reserved", { lineId: a.lineId, qty: dec(a.give).toFixed(4) });
    reserved++;
  }
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "sales_order", entityId: orderId, after: { reserved: plan.map((a) => ({ line: a.lineId, give: a.give, short: a.short })) }, ip: actor.ip });
  return { reservedLines: reserved, ...(await orderReservations(tx, orderId)) };
}

/** Confirms the order: sets stock aside as `reserveOrder` does and records the confirmation, so the timeline shows when the order became firm. */
export async function confirmOrder(tx: Tx, actor: Actor, orderId: string, opts: { holdDays?: number | undefined } = {}) {
  const result = await reserveOrder(tx, actor, orderId, opts);
  const o = await loadOrder(tx, orderId);
  const held = result.lines.reduce((t, l) => t.plus(l.held), dec(0));
  await logOrderEvent(tx, actor, o, "confirmed", { qty: held.toFixed(4) });
  return result;
}

/** Lets go of the stock held for one line, or for the whole order. The quantity stays on record as released, with why. */
export async function releaseOrder(tx: Tx, actor: Actor, orderId: string, lineId?: string, reason?: string) {
  const o = await loadOrder(tx, orderId);
  if (!live(o.status)) throw conflict("order_not_open");
  const lines = await tx.select().from(tables.salesOrderLines).where(eq(tables.salesOrderLines.orderId, orderId));
  const target = lineId ? lines.filter((l) => l.id === lineId) : lines;
  if (lineId && !target.length) throw notFound();
  if (target.length) {
    const res = await tx.select().from(tables.stockReservations).where(and(inArray(tables.stockReservations.orderLineId, target.map((l) => l.id)), eq(tables.stockReservations.released, false)));
    for (const r of res) {
      const line = target.find((l) => l.id === r.orderLineId)!;
      const done = dec(line.deliveredQty).gt(line.invoicedQty) ? line.deliveredQty : line.invoicedQty;
      const held = heldQty({ reserved: r.qty, ordered: line.qty, done, orderLive: true, released: false });
      await tx.update(tables.stockReservations).set({ released: true, status: "released", releaseReason: reason?.trim() || null, releasedAt: new Date(), updatedAt: new Date() }).where(eq(tables.stockReservations.id, r.id));
      await logOrderEvent(tx, actor, o, "released", { lineId: r.orderLineId, qty: held.toFixed(4), reason });
    }
  }
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "sales_order", entityId: orderId, after: { released: lineId ?? "all", reason: reason ?? null }, ip: actor.ip });
  return orderReservations(tx, o.id);
}

/** Called by the scheduler: finds the businesses with a lapsed hold and lets those holds go, with no signed-in user. Returns how many lapsed. */
export async function runLapsedHoldSweep(db: Db, now = new Date(), onlyTenantId?: string) {
  const today = businessDate(now);
  const due = await db.execute<{ tenant_id: string }>(sql`select tenant_id from tenants_with_lapsed_holds(${today}::date) ${onlyTenantId ? sql`where tenant_id = ${onlyTenantId}::uuid` : sql``}`);
  let lapsed = 0;
  for (const { tenant_id } of due) lapsed += (await withTenant(db, tenant_id, (tx) => releaseExpiredHolds(tx, { tenantId: tenant_id, userId: null }, today))).lapsed;
  return lapsed;
}

/** Releases every hold whose date has passed on an order that is still open. Returns how many reservations lapsed. */
export async function releaseExpiredHolds(tx: Tx, actor: { tenantId: string; userId: string | null }, asOf = businessDate()) {
  const lapsed = [...await tx.execute<{ id: string; order_id: string; company_id: string; order_line_id: string; qty: string }>(sql`
    select r.id, l.order_id, r.company_id, r.order_line_id, least(r.qty, greatest(l.qty - greatest(l.delivered_qty, l.invoiced_qty), 0))::text as qty
    from stock_reservations r join sales_order_lines l on l.id = r.order_line_id join sales_orders o on o.id = l.order_id
    where not r.released and r.hold_until is not null and r.hold_until < ${asOf}::date and o.status in ('open', 'partial') for update of r`)];
  for (const r of lapsed) {
    await tx.update(tables.stockReservations).set({ released: true, status: "released", releaseReason: "hold_lapsed", releasedAt: new Date(), updatedAt: new Date() }).where(eq(tables.stockReservations.id, r.id));
    await logOrderEvent(tx, actor, { id: r.order_id, companyId: r.company_id }, "hold_lapsed", { lineId: r.order_line_id, qty: dec(r.qty).toFixed(4), reason: "hold_lapsed" });
  }
  return { lapsed: lapsed.length };
}

/** An approver puts an order on credit hold or clears it. Clearing needs a reason, kept with who cleared it in the order's history. */
export async function setCreditHold(tx: Tx, actor: Actor, orderId: string, hold: boolean, reason?: string) {
  const o = await loadOrder(tx, orderId);
  if (!live(o.status)) throw conflict("order_not_open");
  if (!hold && !reason?.trim()) throw badRequest("override_reason_required");
  if (o.creditHold === hold) return { orderId, creditHold: hold };
  await tx.update(tables.salesOrders).set({ creditHold: hold }).where(eq(tables.salesOrders.id, orderId));
  await logOrderEvent(tx, actor, o, hold ? "credit_hold_set" : "credit_hold_cleared", { reason });
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "sales_order", entityId: orderId, after: { creditHold: hold, reason: reason ?? null }, ip: actor.ip });
  return { orderId, creditHold: hold };
}

/**
 * Called when a pick list is finished: pieces found are recorded on the reservation, pieces the picker could not find are taken off it
 * (so they show as still to get) and the shortfall is written to the order's history.
 */
export async function recordPickOutcome(tx: Tx, actor: Actor, orderId: string, lines: { orderLineId: string; toPick: string; picked: string }[]) {
  const o = await loadOrder(tx, orderId);
  for (const l of lines) {
    const [r] = await tx.select().from(tables.stockReservations).where(eq(tables.stockReservations.orderLineId, l.orderLineId)).for("update");
    if (!r || r.released) continue;
    const picked = dec(l.picked);
    const short = dec(l.toPick).minus(picked);
    const next = short.gt(0) ? dec(r.qty).minus(short) : dec(r.qty);
    await tx.update(tables.stockReservations).set({
      qty: (next.gt(0) ? next : dec(0)).toFixed(4), pickedQty: dec(r.pickedQty).plus(picked).toFixed(4), status: picked.gt(0) || dec(r.pickedQty).gt(0) ? "picked" : "held", updatedAt: new Date(),
    }).where(eq(tables.stockReservations.id, r.id));
    if (picked.gt(0)) await logOrderEvent(tx, actor, o, "picked", { lineId: l.orderLineId, qty: picked.toFixed(4) });
    if (short.gt(0)) await logOrderEvent(tx, actor, o, "short_pick", { lineId: l.orderLineId, qty: short.toFixed(4), reason: "short_pick" });
  }
}

type ShortLine = { line_id: string; order_id: string; number: string; customer_id: string; customer: string | null; item_id: string; name: string; color: string | null; size: string | null; deliver_by: string | null; short: string }

/** Open order lines that still want pieces nothing has been set aside for. */
async function shortLines(tx: Tx, companyId: string, orderId?: string): Promise<ShortLine[]> {
  const rows = [...await tx.execute<ShortLine>(sql`
    select l.id as line_id, o.id as order_id, o.number, o.customer_id, a.name as customer, l.item_id, i.name, i.color, i.size, o.deliver_by::text as deliver_by,
      (greatest(l.qty - greatest(l.delivered_qty, l.invoiced_qty), 0)
        - case when r.id is null or r.released then 0 else least(r.qty, greatest(l.qty - greatest(l.delivered_qty, l.invoiced_qty), 0)) end)::text as short
    from sales_order_lines l join sales_orders o on o.id = l.order_id join items i on i.id = l.item_id
    left join accounts a on a.id = o.customer_id
    left join stock_reservations r on r.order_line_id = l.id
    where o.company_id = ${companyId} and o.status in ('open', 'partial') and i.kind = 'goods'
      ${orderId ? sql`and o.id = ${orderId}::uuid` : sql``}`)];
  return rows.filter((r) => dec(r.short).gt(0));
}

/** Free stock and the incoming purchase-order lines that still count, as lots to hand out. */
async function supplyFor(tx: Tx, company: Awaited<ReturnType<typeof resolveCompany>>, itemIds: string[]) {
  const today = businessDate();
  const free = await freeToReserve(tx, company);
  const lots = liveIncoming(await incomingLots(tx, company.id, itemIds), today);
  const supplies: PromiseSupply[] = [
    ...itemIds.map((i) => ({ id: `stock:${i}`, itemId: i, qty: (free.get(i) ?? dec(0)).toFixed(4), date: today, source: "stock" as const })),
    ...lots.map((l) => ({ id: l.id, itemId: l.itemId, qty: dec(l.qty).toFixed(4), date: incomingDate(l), source: "po" as const })),
  ];
  return { free, lots, supplies };
}

/**
 * Items that open orders want and nothing has been set aside for, with what is free, what is on order from suppliers and the
 * earliest date anyone needs it. Most urgent first. Free stock and each purchase order quantity are handed out once, earliest delivery
 * date first, so the same incoming pieces are never counted as covering two orders; every order line shows the date it can be promised.
 */
export async function backorders(tx: Tx, companyId?: string) {
  const company = await resolveCompany(tx, companyId);
  const short = await shortLines(tx, company.id);
  if (!short.length) return { items: [] };
  const itemIds = [...new Set(short.map((r) => r.item_id))];
  const { free, lots, supplies } = await supplyFor(tx, company, itemIds);
  const demands: PromiseDemand[] = short.map((r) => ({ lineId: r.line_id, orderId: r.order_id, itemId: r.item_id, deliverBy: r.deliver_by, short: r.short }));
  const plan = allocateIncoming(demands, supplies);
  const lineIds = short.map((r) => r.line_id);
  const manual = lineIds.length ? await tx.select().from(tables.orderLinePromises).where(and(inArray(tables.orderLinePromises.orderLineId, lineIds), eq(tables.orderLinePromises.source, "manual"))) : [];
  const bySource = (lineId: string) => {
    const kinds = new Set(plan.allocations.filter((a) => a.lineId === lineId).map((a) => a.source));
    return kinds.size === 0 ? null : kinds.size === 2 ? "mixed" : [...kinds][0]!;
  };
  return {
    items: itemIds.map((itemId) => {
      const rows = short.filter((r) => r.item_id === itemId);
      const first = rows[0]!;
      const wanted = rows.reduce((t, r) => t.plus(r.short), dec(0));
      const f = free.get(itemId) ?? dec(0);
      const itemLots = lots.filter((l) => l.itemId === itemId);
      const incoming = itemLots.reduce((t, l) => t.plus(l.qty), dec(0));
      const dates = itemLots.map((l) => incomingDate(l)).filter((d): d is string => !!d).sort();
      const lines = rows.map((r) => {
        const o = plan.lines.find((l) => l.lineId === r.line_id)!;
        const m = manual.filter((x) => x.orderLineId === r.line_id).sort((a, b) => b.at.getTime() - a.at.getTime())[0];
        return {
          lineId: r.line_id, orderId: r.order_id, orderNumber: r.number, customerId: r.customer_id, customer: r.customer, deliverBy: r.deliver_by,
          short: o.short, covered: o.covered, unmet: o.unmet, promisedOn: o.promisedOn, undated: o.undated, source: bySource(r.line_id),
          manualPromise: m ? { promisedOn: m.promisedOn, note: m.note } : null,
        };
      }).sort((a, b) => (a.deliverBy ?? "9999").localeCompare(b.deliverBy ?? "9999") || a.orderNumber.localeCompare(b.orderNumber));
      const unmet = lines.reduce((t, l) => t.plus(l.unmet), dec(0));
      return {
        itemId, item: first.name, color: first.color, size: first.size, wanted: wanted.toFixed(4), customers: new Set(rows.map((r) => r.customer_id)).size,
        neededBy: rows.map((r) => r.deliver_by).filter((d): d is string => !!d).sort()[0] ?? null,
        freeNow: f.toFixed(4), incoming: incoming.toFixed(4), incomingFrom: dates[0] ?? null,
        // Free stock should have been reserved already; what is wanted beyond it can only be met by what is on order.
        shortAfterFree: wanted.minus(f).gt(0) ? wanted.minus(f).toFixed(4) : "0.0000",
        coveredByIncoming: unmet.lte(0), unmet: unmet.toFixed(4), lines,
      };
    }).sort((a, b) => (a.neededBy ?? "9999").localeCompare(b.neededBy ?? "9999") || a.item.localeCompare(b.item)),
  };
}

/**
 * Works out, for one order, the date each short line can be promised and stores it: the quantity from free stock or from which purchase
 * order line, and the day. Earlier computed rows for the order are replaced; dates given by hand are kept.
 */
export async function recordPromises(tx: Tx, actor: Actor, orderId: string) {
  const o = await loadOrder(tx, orderId);
  if (!live(o.status)) throw conflict("order_not_open");
  const company = await resolveCompany(tx, o.companyId);
  // The order is planned against every open order's shortage, so earlier-dated orders get their goods first.
  const all = await shortLines(tx, company.id);
  const mine = all.filter((r) => r.order_id === orderId);
  const lineIds = (await tx.select({ id: tables.salesOrderLines.id }).from(tables.salesOrderLines).where(eq(tables.salesOrderLines.orderId, orderId))).map((l) => l.id);
  const previous = lineIds.length ? await tx.select().from(tables.orderLinePromises).where(and(inArray(tables.orderLinePromises.orderLineId, lineIds), sql`${tables.orderLinePromises.source} <> 'manual'`)) : [];
  const labels = new Map((await orderLines(tx, orderId)).map((r) => [r.line.id, `${r.line.lineNo}. ${r.name}${r.color || r.size ? ` (${[r.color, r.size].filter(Boolean).join(" / ")})` : ""}`]));
  const keepSchedule = async (rows: { orderLineId: string; promisedOn: string; source: string; poLineId: string | null; qty: string }[]) => {
    const snapshot = (rs: typeof rows) => rs.map((r) => ({ lineId: r.orderLineId, lineRef: labels.get(r.orderLineId) ?? r.orderLineId, promisedOn: r.promisedOn, source: r.source, poLineId: r.poLineId, qty: r.qty })).sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b)));
    const before = snapshot(previous), after = snapshot(rows);
    if (JSON.stringify(before) !== JSON.stringify(after)) await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "sales_order", entityId: orderId, before: { promiseSchedule: before }, after: { promiseSchedule: after }, ip: actor.ip });
  };
  if (lineIds.length) await tx.delete(tables.orderLinePromises).where(and(inArray(tables.orderLinePromises.orderLineId, lineIds), sql`${tables.orderLinePromises.source} <> 'manual'`));
  if (!mine.length) { await keepSchedule([]); return { orderId, promises: [] }; }
  const itemIds = [...new Set(all.map((r) => r.item_id))];
  const { supplies } = await supplyFor(tx, company, itemIds);
  const plan = allocateIncoming(all.map((r) => ({ lineId: r.line_id, orderId: r.order_id, itemId: r.item_id, deliverBy: r.deliver_by, short: r.short })), supplies);
  const mineIds = new Set(mine.map((r) => r.line_id));
  const rows = plan.allocations.filter((a) => mineIds.has(a.lineId) && a.date).map((a) => ({
    tenantId: actor.tenantId, companyId: company.id, orderLineId: a.lineId, promisedOn: a.date!, source: a.source, poLineId: a.source === "po" ? a.supplyId : null, qty: a.qty, by: actor.userId,
  }));
  if (rows.length) await tx.insert(tables.orderLinePromises).values(rows);
  await keepSchedule(rows);
  await logOrderEvent(tx, actor, o, "promised", { qty: rows.reduce((t, r) => t.plus(r.qty), dec(0)).toFixed(4) });
  return { orderId, promises: rows.map((r) => ({ lineId: r.orderLineId, promisedOn: r.promisedOn, source: r.source, qty: r.qty })) };
}

/** A date someone gave the customer by hand for one line. It is kept beside the computed dates and shown first. */
export async function setManualPromise(tx: Tx, actor: Actor, orderId: string, lineId: string, input: { promisedOn: string; note?: string | undefined }) {
  const o = await loadOrder(tx, orderId);
  if (!live(o.status)) throw conflict("order_not_open");
  const [line] = await tx.select().from(tables.salesOrderLines).where(and(eq(tables.salesOrderLines.id, lineId), eq(tables.salesOrderLines.orderId, orderId)));
  if (!line) throw notFound();
  const [previous] = await tx.select().from(tables.orderLinePromises).where(and(eq(tables.orderLinePromises.orderLineId, lineId), eq(tables.orderLinePromises.source, "manual")));
  const [item] = await tx.select().from(tables.items).where(eq(tables.items.id, line.itemId));
  const lineRef = `${line.lineNo}. ${item?.name ?? line.itemId}${item?.color || item?.size ? ` (${[item.color, item.size].filter(Boolean).join(" / ")})` : ""}`;
  await tx.delete(tables.orderLinePromises).where(and(eq(tables.orderLinePromises.orderLineId, lineId), eq(tables.orderLinePromises.source, "manual")));
  const left = dec(line.qty).minus(dec(line.deliveredQty).gt(line.invoicedQty) ? line.deliveredQty : line.invoicedQty);
  await tx.insert(tables.orderLinePromises).values({
    tenantId: actor.tenantId, companyId: o.companyId, orderLineId: lineId, promisedOn: input.promisedOn, source: "manual", qty: (left.gt(0) ? left : dec(1)).toFixed(4), note: input.note?.trim() || null, by: actor.userId,
  });
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "sales_order", entityId: orderId,
    before: { promise: { lineId, promisedOn: previous?.promisedOn ?? null, note: previous?.note ?? null } },
    after: { promise: { lineId, lineRef, promisedOn: input.promisedOn, note: input.note?.trim() || null } }, ip: actor.ip });
  return { orderId, lineId, promisedOn: input.promisedOn };
}

/**
 * Swaps the item on one order line for another item of the same style that has free stock. Allowed only while nothing on the line has
 * been delivered or invoiced, and only for an item with the same tax rate, so the line's tax figures stay right. Whatever was held for the
 * old item is let go, then the new item is held as far as its free stock allows.
 */
export async function substituteLine(tx: Tx, actor: Actor, orderId: string, lineId: string, substituteItemId: string, reason?: string) {
  const o = await loadOrder(tx, orderId);
  if (!live(o.status)) throw conflict("order_not_open");
  const [line] = await tx.select().from(tables.salesOrderLines).where(and(eq(tables.salesOrderLines.id, lineId), eq(tables.salesOrderLines.orderId, orderId))).for("update");
  if (!line) throw notFound();
  if (dec(line.deliveredQty).gt(0) || dec(line.invoicedQty).gt(0)) throw conflict("line_already_delivered");
  if (substituteItemId === line.itemId) throw badRequest("substitute_same_item");
  const [cur] = await tx.select().from(tables.items).where(eq(tables.items.id, line.itemId));
  const [sub] = await tx.select().from(tables.items).where(and(eq(tables.items.id, substituteItemId), eq(tables.items.companyId, o.companyId)));
  if (!cur || !sub) throw notFound();
  if (!cur.styleId || sub.styleId !== cur.styleId) throw badRequest("substitute_other_style");
  if (sub.archived || sub.kind !== "goods") throw badRequest("substitute_not_available");
  if (!dec(sub.gstRate).eq(line.gstRate)) throw badRequest("substitute_tax_differs");
  const company = await resolveCompany(tx, o.companyId);
  await lockItems(tx, actor.tenantId, [line.itemId, substituteItemId]);
  const free = (await freeToReserve(tx, company)).get(substituteItemId) ?? dec(0);
  if (!free.gt(0)) throw conflict("substitute_no_stock");
  const [res] = await tx.select().from(tables.stockReservations).where(eq(tables.stockReservations.orderLineId, lineId)).for("update");
  const wasHeld = res && !res.released ? dec(res.qty) : dec(0);
  const give = free.lt(line.qty) ? free : dec(line.qty);
  await tx.update(tables.salesOrderLines).set({ itemId: substituteItemId }).where(eq(tables.salesOrderLines.id, lineId));
  if (res) {
    await tx.update(tables.stockReservations).set({ itemId: substituteItemId, qty: give.toFixed(4), released: false, status: "held", releaseReason: null, releasedAt: null, pickedQty: "0", reservedBy: actor.userId, updatedAt: new Date() }).where(eq(tables.stockReservations.id, res.id));
  } else {
    await tx.insert(tables.stockReservations).values({ tenantId: actor.tenantId, companyId: company.id, orderLineId: lineId, itemId: substituteItemId, qty: give.toFixed(4), reservedBy: actor.userId });
  }
  await tx.delete(tables.orderLinePromises).where(eq(tables.orderLinePromises.orderLineId, lineId));
  await logOrderEvent(tx, actor, o, "substituted", { lineId, qty: give.toFixed(4), reason: `${cur.name} -> ${sub.name}${reason?.trim() ? `: ${reason.trim()}` : ""}${wasHeld.gt(0) ? ` (released ${wasHeld.toFixed(4)})` : ""}` });
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "sales_order", entityId: orderId, after: { substituted: { lineId, from: line.itemId, to: substituteItemId, held: give.toFixed(4) } }, ip: actor.ip });
  return orderReservations(tx, orderId);
}
