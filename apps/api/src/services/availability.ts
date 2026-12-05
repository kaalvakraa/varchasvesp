import { and, asc, eq, inArray } from "drizzle-orm";
import { tables, type Tx } from "@varchasv/db";
import { availableToPromise, businessDate, dec } from "@varchasv/domain";
import { badRequest } from "../lib/errors.js";
import { resolveCompany } from "./accounting.js";
import { incomingLots } from "./incoming.js";
import { stockSummary } from "./inventory.js";

/**
 * What can be promised for each variant of a style (or for chosen items) on a date: stock in hand, what is on quality hold, what open
 * orders have set aside, what is free, and what arrives from suppliers day by day. The date must be today or later: stock cannot be
 * promised for the past. Goods on a purchase order that is overdue and unconfirmed are left out, and one with no date is reported apart.
 */
export async function availability(tx: Tx, input: { companyId?: string | undefined; styleId?: string | undefined; itemIds?: string[] | undefined; asOf?: string | undefined }) {
  const today = businessDate();
  const asOf = input.asOf ?? today;
  if (asOf < today) throw badRequest("availability_not_in_past");
  const company = await resolveCompany(tx, input.companyId);
  const where = [eq(tables.items.companyId, company.id), eq(tables.items.kind, "goods"), eq(tables.items.archived, false)];
  if (input.styleId) where.push(eq(tables.items.styleId, input.styleId));
  else if (input.itemIds?.length) where.push(inArray(tables.items.id, input.itemIds));
  else throw badRequest("choose_style_or_items");
  const items = await tx.select({ id: tables.items.id, name: tables.items.name, sku: tables.items.sku, color: tables.items.color, size: tables.items.size })
    .from(tables.items).where(and(...where)).orderBy(asc(tables.items.color), asc(tables.items.size), asc(tables.items.name));
  if (!items.length) return { asOf, today, rows: [] };
  const ids = items.map((i) => i.id);
  const [summary, lots] = await Promise.all([stockSummary(tx, company, today, undefined, true), incomingLots(tx, company.id, ids)]);
  const byItem = new Map(summary.rows.map((r) => [r.itemId, r]));
  return {
    asOf, today,
    rows: items.map((i) => {
      const s = byItem.get(i.id);
      const a = availableToPromise({
        onHand: s?.qty ?? "0", held: s?.heldQty ?? "0", reserved: s?.reservedQty ?? "0",
        incoming: lots.filter((l) => l.itemId === i.id), today, asOf,
      });
      return { itemId: i.id, name: i.name, sku: i.sku, color: i.color, size: i.size, ...a, canPromise: dec(a.availableOnDate).gt(0) };
    }),
  };
}

/** A few in-stock variants that share the requested style and one variant attribute. */
export async function availabilitySubstitutes(tx: Tx, companyId: string, itemIds: string[]) {
  if (!itemIds.length) return new Map<string, string[]>();
  const fields = { id: tables.items.id, styleId: tables.items.styleId, color: tables.items.color, size: tables.items.size };
  const requested = await tx.select(fields).from(tables.items).where(and(eq(tables.items.companyId, companyId), inArray(tables.items.id, itemIds)));
  const styles = [...new Set(requested.flatMap((item) => item.styleId ? [item.styleId] : []))];
  if (!styles.length) return new Map<string, string[]>();
  const candidates = await tx.select(fields).from(tables.items).where(and(eq(tables.items.companyId, companyId), eq(tables.items.archived, false),
    eq(tables.items.kind, "goods"), inArray(tables.items.styleId, styles)));
  if (!candidates.length) return new Map<string, string[]>();
  const available = (await availability(tx, { companyId, itemIds: candidates.map((item) => item.id) })).rows;
  const stock = new Map(available.filter((item) => dec(item.free).gt(0)).map((item) => [item.itemId, item]));
  return new Map(requested.map((source) => {
    const nearby = candidates.filter((item) => item.id !== source.id && item.styleId === source.styleId && stock.has(item.id) &&
      ((item.size && item.size === source.size) || (item.color && item.color === source.color)));
    const labels = nearby.sort((a, b) => Number(b.size === source.size) - Number(a.size === source.size) || a.id.localeCompare(b.id)).slice(0, 3)
      .map((item) => `${[stock.get(item.id)!.name, item.color, item.size].filter(Boolean).join(" ")} (${Number(stock.get(item.id)!.free)} available)`);
    return [source.id, labels];
  }));
}
