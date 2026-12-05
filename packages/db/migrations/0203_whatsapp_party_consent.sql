CREATE TABLE comm_whatsapp_party_consents (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id uuid NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  company_id uuid NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  account_id uuid NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  contact varchar(120) NOT NULL,
  opt_in_categories text[] NOT NULL DEFAULT '{}',
  source varchar(30),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT comm_whatsapp_party_consent_key UNIQUE (company_id, contact, account_id)
);
--> statement-breakpoint
CREATE INDEX comm_whatsapp_party_consent_tenant_idx ON comm_whatsapp_party_consents (tenant_id);
--> statement-breakpoint
ALTER TABLE comm_whatsapp_party_consents ENABLE ROW LEVEL SECURITY;
--> statement-breakpoint
CREATE POLICY tenant_isolation ON comm_whatsapp_party_consents USING (tenant_id = app_tenant()) WITH CHECK (tenant_id = app_tenant());
--> statement-breakpoint
GRANT SELECT, INSERT, UPDATE, DELETE ON comm_whatsapp_party_consents TO varchasv_app;
--> statement-breakpoint
-- Historic grants did not record who agreed. Preserve suppression and require fresh evidence.
UPDATE comm_consents SET marketing_opt_in = false, opt_in_categories = '{}' WHERE channel = 'whatsapp';
