-- Facts recorded at posting; uncertain legacy zero-rate treatment stays NULL for review.
ALTER TABLE sales_invoice_lines ADD COLUMN gst_treatment varchar(12);
ALTER TABLE credit_note_lines ADD COLUMN gst_treatment varchar(12);
ALTER TABLE pos_bill_lines ADD COLUMN gst_treatment varchar(12);
ALTER TABLE assets ADD COLUMN disposal_tax jsonb;
--> statement-breakpoint
UPDATE sales_invoice_lines SET gst_treatment='taxable' WHERE gst_rate>0;
UPDATE credit_note_lines SET gst_treatment='taxable' WHERE gst_rate>0;
UPDATE pos_bill_lines SET gst_treatment='taxable' WHERE gst_rate>0;
--> statement-breakpoint
CREATE TABLE mutation_receipts (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), tenant_id uuid NOT NULL REFERENCES tenants(id),
 user_id uuid NOT NULL REFERENCES users(id), scope varchar(60) NOT NULL, request_key varchar(100) NOT NULL,
 payload_hash varchar(64) NOT NULL, result jsonb NOT NULL, created_at timestamptz NOT NULL DEFAULT now(),
 UNIQUE(tenant_id,user_id,scope,request_key)
);
ALTER TABLE mutation_receipts ENABLE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON mutation_receipts USING(tenant_id=app_tenant()) WITH CHECK(tenant_id=app_tenant());
GRANT SELECT,INSERT ON mutation_receipts TO varchasv_app;
