/**
 * The counter's catalogue on the screen (QA-A-003). A light index of every sellable item (its codes, name and price) is loaded when the
 * counter opens, so a scan or a typed name is matched at once, even with the network down. Full details (tax rates, unit, size, serials)
 * and stock are fetched from `GET /pos/items` a page at a time, only for the items scanned into the bill or on screen.
 */

/** One row of `GET /pos/items/index`. */
export interface PosIndexItem {
  id: string; name: string; nameHi: string | null; barcode: string | null; sku: string | null; shortCode: string | null; aliases: string[]; saleRate: string;
  /** How many one scan adds (a pack of six sold as six). */
  defaultQty: string | null;
}

/** The most items `GET /pos/items` returns in one page. */
export const POS_PAGE = 50;

/** The item a scanned or typed code belongs to: its barcode, another code it answers to, its SKU or its short code. */
type Coded = { barcode: string | null; aliases?: string[] | undefined; sku?: string | null | undefined; shortCode?: string | null | undefined };
export function findByCode<T extends Coded>(items: T[], code: string): T | undefined {
  const c = code.trim();
  if (!c) return undefined;
  const lower = c.toLowerCase();
  return items.find((i) => i.barcode === c || (i.aliases ?? []).includes(c) || (!!i.sku && i.sku.toLowerCase() === lower) || (!!i.shortCode && i.shortCode.toLowerCase() === lower));
}

/** The ids, in order and once each, whose details are not loaded yet. */
export function missingIds(ids: string[], loaded: Record<string, unknown>): string[] {
  return [...new Set(ids)].filter((id) => !(id in loaded));
}

/** The `GET /pos/items` requests that fetch these ids, a page (at most 50) each, with stock at the counter's store. */
export function detailRequests(ids: string[], warehouseId?: string | null): string[] {
  const out: string[] = [];
  for (let i = 0; i < ids.length; i += POS_PAGE) {
    const params = new URLSearchParams({ ids: ids.slice(i, i + POS_PAGE).join(","), limit: String(POS_PAGE) });
    if (warehouseId) params.set("warehouseId", warehouseId);
    out.push(`/pos/items?${params.toString()}`);
  }
  return out;
}
