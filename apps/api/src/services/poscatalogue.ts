import { and, asc, eq, inArray, sql } from "drizzle-orm";
import { tables, type Tx } from "@varchasv/db";
import { dec } from "@varchasv/domain";
import { badRequest } from "../lib/errors.js";
import { resolveCompany } from "./accounting.js";
import { stockPositions } from "./inventory.js";

/**
 * The counter's catalogue, as a hybrid (QA-A-003). The screen keeps a light index of every sellable item (its codes, name and price), so a scan
 * is matched at once without a round trip; full details and stock come a page at a time, for the items scanned or on screen. Opening the
 * counter no longer loads the whole catalogue with the stock of every item worked out.
 */

async function aliasesFor(tx: Tx, companyId: string, itemIds?: string[]) {
  if (itemIds && !itemIds.length) return new Map<string, string[]>();
  const rows = await tx.select({ itemId: tables.itemBarcodes.itemId, code: tables.itemBarcodes.code }).from(tables.itemBarcodes)
    .where(and(eq(tables.itemBarcodes.companyId, companyId), itemIds ? inArray(tables.itemBarcodes.itemId, itemIds) : undefined))
    .orderBy(asc(tables.itemBarcodes.code));
  const out = new Map<string, string[]>();
  for (const a of rows) out.set(a.itemId, [...(out.get(a.itemId) ?? []), a.code]);
  return out;
}

/** Every item the counter can sell, with only what a scan or a name search needs to find it and price it. */
export async function posItemIndex(tx: Tx) {
  const company = await resolveCompany(tx);
  const rows = await tx.select({
    id: tables.items.id, name: tables.items.name, nameHi: tables.items.nameHi, barcode: tables.items.barcode, sku: tables.items.sku,
    shortCode: tables.items.shortCode, saleRate: tables.items.saleRate,
    // How many one scan adds (a pack of six sold as six), so the scan needs no round trip.
    defaultQty: tables.items.defaultQty,
  }).from(tables.items).where(and(eq(tables.items.companyId, company.id), eq(tables.items.archived, false))).orderBy(asc(tables.items.name), asc(tables.items.id));
  const aliases = await aliasesFor(tx, company.id);
  return rows.map((r) => ({ ...r, aliases: aliases.get(r.id) ?? [] }));
}

/** The cursor is the (name, id) of the last item on the page, so the next page starts after it whatever is added in between. */
const encodeCursor = (name: string, id: string) => Buffer.from(JSON.stringify([name, id])).toString("base64url");
function decodeCursor(cursor: string): [string, string] {
  try {
    const v = JSON.parse(Buffer.from(cursor, "base64url").toString("utf8")) as unknown;
    if (Array.isArray(v) && v.length === 2 && typeof v[0] === "string" && typeof v[1] === "string" && /^[0-9a-f-]{36}$/i.test(v[1])) return [v[0], v[1]];
  } catch { /* falls through */ }
  throw badRequest("invalid_cursor");
}

export interface PosItemsQuery { q?: string | undefined; limit: number; cursor?: string | undefined; ids?: string[] | undefined; warehouseId?: string | undefined }

/**
 * Full details and stock for one page of items: the ones asked for by id (the scanned and visible ones), or the next page of a search by
 * name or code. Stock is the counter's store when one is given, otherwise every store; it is worked out for this page only.
 */
export async function posItemsPage(tx: Tx, input: PosItemsQuery) {
  const company = await resolveCompany(tx);
  const it = tables.items;
  const where = [eq(it.companyId, company.id)];
  if (input.ids) where.push(inArray(it.id, input.ids));
  else where.push(eq(it.archived, false));
  const s = input.q?.trim();
  if (s) {
    const like = `%${s.replace(/[\\%_]/g, (m) => `\\${m}`)}%`;
    where.push(sql`(${it.name} ilike ${like} or coalesce(${it.nameHi}, '') ilike ${like} or ${it.barcode} = ${s} or lower(${it.sku}) = lower(${s}) or lower(${it.shortCode}) = lower(${s})
      or exists (select 1 from item_barcodes b where b.item_id = ${it.id} and b.company_id = ${company.id} and b.code = ${s}))`);
  }
  if (input.cursor) {
    const [name, id] = decodeCursor(input.cursor);
    where.push(sql`(${it.name}, ${it.id}) > (${name}, ${id}::uuid)`);
  }
  const rows = await tx.select({ item: it, uom: tables.uoms.code }).from(it).innerJoin(tables.uoms, eq(tables.uoms.id, it.uomId))
    .where(and(...where)).orderBy(asc(it.name), asc(it.id)).limit(input.limit + 1);
  const more = rows.length > input.limit;
  const page = more ? rows.slice(0, input.limit) : rows;
  const ids = page.map((r) => r.item.id);
  const stock = new Map<string, ReturnType<typeof dec>>();
  if (ids.length) {
    for (const p of await stockPositions(tx, company, "9999-12-31", { itemIds: ids, ...(input.warehouseId ? { warehouseId: input.warehouseId } : {}) })) {
      stock.set(p.itemId, (stock.get(p.itemId) ?? dec(0)).plus(p.qty));
    }
  }
  const aliases = await aliasesFor(tx, company.id, ids);
  const last = page[page.length - 1]?.item;
  return {
    items: page.map(({ item, uom }) => ({ ...item, uom, aliases: aliases.get(item.id) ?? [], stockQty: (stock.get(item.id) ?? dec(0)).toFixed(4) })),
    nextCursor: more && last ? encodeCursor(last.name, last.id) : null,
  };
}
