-- Entity compliance profile (docs/compliance/APPLICABILITY.md): a firm's self-declared constitution, GST regime,
-- turnover, states, net-worth class, headcount and foreign activity. Tenant-scoped (one row per company), so the
-- applicability engine can derive what applies without any company-specific code. Standard tenant RLS.
CREATE TABLE entity_compliance_profile (
  company_id uuid PRIMARY KEY REFERENCES companies(id) ON DELETE CASCADE,
  tenant_id uuid NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  constitution varchar(20) NOT NULL,
  sector varchar(80),
  gst_regime varchar(20) NOT NULL,
  state_codes jsonb NOT NULL DEFAULT '[]',
  turnover_last_fy numeric(16,2) NOT NULL DEFAULT 0,
  turnover_current_est numeric(16,2) NOT NULL DEFAULT 0,
  employee_count integer NOT NULL DEFAULT 0,
  networth_class varchar(10) NOT NULL DEFAULT 'smc',
  foreign_txns boolean NOT NULL DEFAULT false,
  effective_from date,
  updated_by uuid REFERENCES users(id) ON DELETE SET NULL,
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX entity_compliance_profile_tenant_idx ON entity_compliance_profile(tenant_id);
ALTER TABLE entity_compliance_profile ENABLE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON entity_compliance_profile
 USING(tenant_id = nullif(current_setting('app.tenant_id',true),'')::uuid)
 WITH CHECK(tenant_id = nullif(current_setting('app.tenant_id',true),'')::uuid);
GRANT SELECT,INSERT,UPDATE,DELETE ON entity_compliance_profile TO varchasv_app;
