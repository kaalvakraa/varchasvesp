CREATE TABLE purchase_bill_drafts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id uuid NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  company_id uuid NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  source text NOT NULL CHECK (source IN ('whatsapp', 'android')),
  inbound_id uuid UNIQUE REFERENCES comm_inbound(id) ON DELETE CASCADE,
  client_id uuid,
  phone_id varchar(40),
  reading jsonb,
  state text NOT NULL CHECK (state IN ('queued', 'review', 'posted', 'failed')),
  attempts integer NOT NULL DEFAULT 0,
  due_at timestamptz NOT NULL DEFAULT now(),
  lease_id uuid,
  fault text,
  bill_id uuid REFERENCES purchase_bills(id) ON DELETE RESTRICT,
  created_by uuid REFERENCES users(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (company_id, client_id),
  CHECK ((source = 'whatsapp' AND inbound_id IS NOT NULL AND client_id IS NULL AND phone_id IS NOT NULL)
      OR (source = 'android' AND inbound_id IS NULL AND client_id IS NOT NULL AND phone_id IS NULL)),
  CHECK ((state = 'posted') = (bill_id IS NOT NULL))
);
--> statement-breakpoint
CREATE INDEX purchase_bill_drafts_due ON purchase_bill_drafts (tenant_id, state, due_at);
--> statement-breakpoint
ALTER TABLE purchase_bill_drafts ENABLE ROW LEVEL SECURITY;
--> statement-breakpoint
CREATE POLICY tenant_isolation ON purchase_bill_drafts USING (tenant_id = app_tenant()) WITH CHECK (tenant_id = app_tenant());
--> statement-breakpoint
GRANT SELECT, INSERT, UPDATE ON purchase_bill_drafts TO varchasv_app;
