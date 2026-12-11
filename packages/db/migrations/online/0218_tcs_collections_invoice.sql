-- CA-003: find the luxury-goods TCS collected on a sales invoice when the invoice is cancelled (see 0218_luxury_goods_tcs.sql).
CREATE INDEX CONCURRENTLY IF NOT EXISTS tcs_collections_invoice ON tcs_collections (invoice_id) WHERE invoice_id IS NOT NULL;
