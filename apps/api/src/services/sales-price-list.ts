import { and, eq, inArray } from "drizzle-orm";
import { tables, type Tx } from "@varchasv/db";
import { applySchemes, businessDate, businessTime, dec, money, schemesAllowed } from "@varchasv/domain";
import { resolvedSchemes } from "./schemes.js";
import { notFound } from "../lib/errors.js";

type QuoteLine = { itemId: string; qty: string };

/** Quote the supplied basket at its list/base rates, before tax and any staff-approved offer. */
export async function quoteSalesLines(tx: Tx, companyId: string, priceListId: string | null, lines: QuoteLine[], date = businessDate()) {
  if (!lines.length) return [];
  const ids = [...new Set(lines.map((line) => line.itemId))];
  const items = await tx.select({ id: tables.items.id, saleRate: tables.items.saleRate, gstRate: tables.items.gstRate }).from(tables.items)
    .where(and(eq(tables.items.companyId, companyId), eq(tables.items.archived, false), inArray(tables.items.id, ids)));
  const byId = new Map(items.map((item) => [item.id, item]));
  const rates = priceListId ? await salesPriceListRates(tx, priceListId, ids) : {};
  const priced = lines.map((line) => {
    const item = byId.get(line.itemId);
    if (!item) throw notFound();
    return { ...line, price: rates[line.itemId] ?? item.saleRate, taxRate: item.gstRate, onList: rates[line.itemId] !== undefined };
  });
  // These channels have no fulfilment branch, so only unscoped offers apply.
  const allowed = schemesAllowed(await resolvedSchemes(tx, companyId, null), { giftVouchers: false, customerDiscount: false, confirmed: [] });
  const { discounts } = applySchemes(priced, allowed, date, businessTime(), { pricesIncludeTax: false });
  return priced.map(({ itemId, qty, price, onList }, index) => {
    const discount = discounts[index]!;
    return { itemId, qty, rate: price, discount, netUnitRate: money(dec(price).minus(dec(discount).div(qty))),
      basis: (onList ? "customer price list" : "item sale rate") + (dec(discount).gt(0) ? " with scheme discount" : "") };
  });
}

export async function salesPriceListRates(tx: Tx, id: string, itemIds?: string[]) {
  if (itemIds?.length === 0) return {};
  const [list] = await tx.select().from(tables.priceLists).where(eq(tables.priceLists.id, id));
  if (!list) throw notFound();
  // An archived list prices nothing: its customers fall back to the item sale rate.
  if (list.archived) return {};
  const fixed = new Map((await tx.select().from(tables.priceListItems)
    .where(and(eq(tables.priceListItems.priceListId, id), itemIds ? inArray(tables.priceListItems.itemId, itemIds) : undefined)))
    .map((row) => [row.itemId, row.rate]));
  const items = await tx.select({ id: tables.items.id, saleRate: tables.items.saleRate }).from(tables.items)
    .where(and(eq(tables.items.companyId, list.companyId), eq(tables.items.archived, false), itemIds ? inArray(tables.items.id, itemIds) : undefined));
  const multiplier = dec(1).minus(dec(list.discountPct).div(100));
  return Object.fromEntries(items.map((item) => [item.id, String(Number(fixed.get(item.id) ?? dec(item.saleRate).times(multiplier).toFixed(2)))]));
}
