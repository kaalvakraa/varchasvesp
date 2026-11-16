import { sql } from "drizzle-orm";

/**
 * Outward freight we paid, set against the sales it carried. A lorry receipt (LR) belongs to one invoice when it names one; otherwise it
 * belongs to its challan, and the freight is shared over the invoices made from that challan by their taxable value. Freight the customer pays
 * the transporter on delivery ("to pay") is not our cost and is left out. Reports spread an invoice's freight over its lines by taxable value.
 *
 * Returns a derived table `(invoice_id, freight)` to join on `invoice_id`, so the profit and lot margin reports deduct the same figure.
 */
export const invoiceFreightSql = (companyId: string) => sql`(
  with note_inv as (
    select dl.note_id, l.invoice_id, sum(l.taxable) as t
    from sales_invoice_lines l join sales_invoices x on x.id = l.invoice_id and x.status <> 'cancelled' join delivery_note_lines dl on dl.id = l.delivery_line_id
    where x.company_id = ${companyId} group by dl.note_id, l.invoice_id
  ), note_tot as (select note_id, sum(t) as tt from note_inv group by note_id)
  select z.invoice_id, sum(z.f) as freight from (
    select r.invoice_id, r.freight as f from lr_entries r
    where r.company_id = ${companyId} and r.freight_by = 'paid' and r.freight > 0 and r.invoice_id is not null
    union all
    select ni.invoice_id, r.freight * ni.t / nullif(nt.tt, 0) as f
    from lr_entries r join note_inv ni on ni.note_id = r.delivery_note_id join note_tot nt on nt.note_id = ni.note_id
    where r.company_id = ${companyId} and r.freight_by = 'paid' and r.freight > 0 and r.invoice_id is null
  ) z group by z.invoice_id
)`;
