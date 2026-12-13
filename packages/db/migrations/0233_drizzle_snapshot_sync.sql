-- DEV-013 / SDE-6: no schema change. This entry carries meta/0233_snapshot.json, the Drizzle snapshot of src/schema.ts as
-- it stands after 0229-0232, so `drizzle-kit generate` diffs against today's schema and CI can tell when schema.ts and the
-- migrations drift apart. The one difference from the 0228 snapshot, the partial unique index
-- purchase_bills_supplier_invoice_live, is built by migrations/online/0232 (CREATE INDEX CONCURRENTLY), not here.
SELECT 1;
