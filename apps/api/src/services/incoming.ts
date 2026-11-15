import { sql } from "drizzle-orm";
import type { Tx } from "@varchasv/db";
import { dec, isStaleIncoming, type IncomingLot } from "@varchasv/domain";

export interface IncomingRow extends IncomingLot { itemId: string; poId: string; poNumber: string }

/**
 * Goods still to arrive on purchase orders that are approved and open, one row per order line, with the date the supplier confirmed
 * and the date expected. The one place that decides what "incoming" means, so the stock summary, the backorder list and the
 * availability view cannot disagree.
 */
export async function incomingLots(tx: Tx, companyId: string, itemIds?: string[]): Promise<IncomingRow[]> {
  if (itemIds && !itemIds.length) return [];
  const rows = [...await tx.execute<{ id: string; item_id: string; po_id: string; po_number: string; qty: string; expected_on: string | null; confirmed_on: string | null }>(sql`
    select pol.id, pol.item_id, po.id as po_id, po.number as po_number, greatest(pol.qty - pol.received_qty, 0)::text as qty,
      po.expected_on::text as expected_on, po.confirmed_on::text as confirmed_on
    from purchase_order_lines pol join purchase_orders po on po.id = pol.order_id
    where po.company_id = ${companyId} and po.status in ('open', 'partial') and po.approval_status = 'approved'
      and pol.qty - pol.received_qty > 0
      ${itemIds ? sql`and pol.item_id in (${sql.join(itemIds.map((i) => sql`${i}::uuid`), sql`, `)})` : sql``}
    order by po.expected_on nulls last, po.number, pol.line_no`)];
  return rows.map((r) => ({ id: r.id, itemId: r.item_id, poId: r.po_id, poNumber: r.po_number, qty: r.qty, expectedOn: r.expected_on, confirmedOn: r.confirmed_on }));
}

/** The rows that still count on `today`: an order past its expected date that nobody confirmed is left out. */
export const liveIncoming = (rows: IncomingRow[], today: string) => rows.filter((r) => !isStaleIncoming(r, today));

export function sumByItem(rows: IncomingRow[]) {
  const m = new Map<string, ReturnType<typeof dec>>();
  for (const r of rows) m.set(r.itemId, (m.get(r.itemId) ?? dec(0)).plus(r.qty));
  return m;
}
