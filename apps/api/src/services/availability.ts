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
