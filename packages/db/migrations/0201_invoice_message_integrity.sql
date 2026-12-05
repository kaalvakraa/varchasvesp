ALTER TABLE shared_documents ADD COLUMN recipient varchar(12);
--> statement-breakpoint
ALTER TABLE comm_outbox ADD COLUMN invoice_id uuid, ADD COLUMN shared_document_id uuid;
--> statement-breakpoint
CREATE INDEX comm_outbox_invoice_idx ON comm_outbox (invoice_id) WHERE invoice_id IS NOT NULL;
--> statement-breakpoint
-- Retain historical messages. Older invoice links have no proven recipient and older automatic notices had no link.
UPDATE comm_outbox o SET invoice_id = i.id,
  status = CASE WHEN o.status = 'queued' THEN 'skipped' WHEN o.status = 'attempting' THEN 'uncertain' ELSE o.status END,
  error = CASE WHEN o.status IN ('queued', 'attempting') THEN 'legacy_invoice_notice_review_required' ELSE o.error END
FROM sales_invoices i
WHERE o.company_id = i.company_id AND o.event = 'bill_sent' AND o.dedupe_key = 'invoice:' || i.id || ':' || o.channel;
--> statement-breakpoint
UPDATE comm_outbox o SET invoice_id = d.doc_id, shared_document_id = d.id,
  status = CASE WHEN o.status = 'queued' THEN 'skipped' WHEN o.status = 'attempting' THEN 'uncertain' ELSE o.status END,
  error = CASE WHEN o.status IN ('queued', 'attempting') THEN 'legacy_invoice_notice_review_required' ELSE o.error END
FROM shared_documents d
WHERE o.company_id = d.company_id AND o.event = 'bill_sent' AND d.kind = 'invoice'
  AND d.token_hash = encode(sha256(convert_to(substring(o.body from '/b/([A-Za-z0-9_-]{32})'), 'UTF8')), 'hex');
--> statement-breakpoint
UPDATE shared_documents SET expires_at = now() WHERE kind = 'invoice' AND expires_at > now();
