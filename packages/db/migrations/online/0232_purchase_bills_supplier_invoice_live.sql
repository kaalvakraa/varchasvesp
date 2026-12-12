-- Purchase audit, Dec 2026. The rule that one supplier invoice (number and date) is booked once now counts only bills that
-- are not cancelled. Before, a bill entered with a mistake could be cancelled but never entered again under the
-- supplier's own invoice number, so people typed a changed number, which then no longer matches the supplier's GSTR-1.
CREATE UNIQUE INDEX CONCURRENTLY IF NOT EXISTS "purchase_bills_supplier_invoice_live" ON "purchase_bills" USING btree ("company_id", "supplier_id", "supplier_invoice_no", "supplier_invoice_date") WHERE "status" <> 'cancelled';
--> statement-breakpoint
DROP INDEX CONCURRENTLY IF EXISTS "purchase_bills_supplier_invoice";
