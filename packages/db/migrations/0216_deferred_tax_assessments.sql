-- CA-010: a deferred tax asset on unabsorbed depreciation or carried-forward losses is recognised only when a certainty
-- assessment is recorded for the year: a yes/no on virtual certainty (AS 22) and a note of the evidence relied on.
CREATE TABLE deferred_tax_assessments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id uuid NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  company_id uuid NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  fy varchar(7) NOT NULL,
  virtually_certain boolean NOT NULL,
  note text NOT NULL CHECK (length(btrim(note)) > 0),
  recorded_by uuid REFERENCES users(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
--> statement-breakpoint
CREATE UNIQUE INDEX deferred_tax_assessments_company_fy ON deferred_tax_assessments (company_id, fy);
--> statement-breakpoint
ALTER TABLE deferred_tax_assessments ENABLE ROW LEVEL SECURITY;
--> statement-breakpoint
CREATE POLICY tenant_isolation ON deferred_tax_assessments USING (tenant_id = app_tenant()) WITH CHECK (tenant_id = app_tenant());
--> statement-breakpoint
GRANT SELECT, INSERT, UPDATE ON deferred_tax_assessments TO varchasv_app;
