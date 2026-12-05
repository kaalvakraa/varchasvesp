ALTER TABLE comm_templates ADD COLUMN provider_template jsonb;
--> statement-breakpoint
ALTER TABLE comm_outbox ADD COLUMN provider_template jsonb;
--> statement-breakpoint
ALTER TABLE comm_outbox ADD COLUMN require_matched_account boolean NOT NULL DEFAULT false;
--> statement-breakpoint
ALTER TABLE comm_settings ADD COLUMN auto_reply_balance boolean NOT NULL DEFAULT false;
--> statement-breakpoint
ALTER TABLE comm_consents ADD COLUMN opt_in_categories text[] NOT NULL DEFAULT '{}';
--> statement-breakpoint
ALTER TABLE comm_inbound ADD COLUMN provider_sent_at timestamptz;
--> statement-breakpoint
ALTER TABLE comm_inbound ADD COLUMN order_id uuid REFERENCES sales_orders(id) ON DELETE SET NULL;
--> statement-breakpoint
ALTER TABLE comm_inbound ADD COLUMN file_id uuid REFERENCES files(id) ON DELETE SET NULL;
--> statement-breakpoint
ALTER TABLE promises ADD COLUMN kind varchar(10) NOT NULL DEFAULT 'delivery';
--> statement-breakpoint
ALTER TABLE comm_inbound ADD COLUMN payment_promise_id uuid REFERENCES promises(id) ON DELETE SET NULL;
--> statement-breakpoint
CREATE OR REPLACE FUNCTION comm_reminder_tenants() RETURNS SETOF uuid
  LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT DISTINCT s.tenant_id FROM comm_settings s
  JOIN tenants t ON t.id = s.tenant_id AND t.status = 'active'
  WHERE s.auto_events ?| ARRAY['payment_reminders', 'approval_due', 'owner_digest']
$$;
--> statement-breakpoint
CREATE OR REPLACE FUNCTION comm_tenant_by_phone_id(p_id text) RETURNS uuid
  LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT (array_agg(s.tenant_id))[1] FROM comm_settings s
  JOIN tenants t ON t.id = s.tenant_id AND t.status = 'active'
  WHERE s.whatsapp_phone_id = p_id HAVING count(*) = 1
$$;
--> statement-breakpoint
CREATE INDEX comm_outbox_whatsapp_order_idx ON comm_outbox (company_id, "to", created_at, id)
  WHERE channel = 'whatsapp' AND status IN ('queued', 'attempting');
--> statement-breakpoint
CREATE TABLE comm_purchase_approvals (
  token_hash char(64) PRIMARY KEY,
  tenant_id uuid NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  company_id uuid NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  order_id uuid NOT NULL REFERENCES purchase_orders(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  session_hash char(64) NOT NULL REFERENCES sessions(token_hash) ON DELETE CASCADE,
  sender varchar(12) NOT NULL,
  fingerprint char(64) NOT NULL,
  expires_at timestamptz NOT NULL,
  used_at timestamptz
);
--> statement-breakpoint
CREATE INDEX comm_purchase_approvals_order_idx ON comm_purchase_approvals (tenant_id, order_id, user_id);
--> statement-breakpoint
ALTER TABLE comm_purchase_approvals ENABLE ROW LEVEL SECURITY;
--> statement-breakpoint
CREATE POLICY tenant_isolation ON comm_purchase_approvals USING (tenant_id = app_tenant()) WITH CHECK (tenant_id = app_tenant());
--> statement-breakpoint
GRANT SELECT, INSERT, UPDATE, DELETE ON comm_purchase_approvals TO varchasv_app;
