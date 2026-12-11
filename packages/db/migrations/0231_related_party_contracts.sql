-- CS-018. Owner decision, 8 Dec 2026: for company users, keep the register of contracts or arrangements in which
-- directors are interested (Companies Act 2013 s.189, Form MBP-4), covering contracts with related parties (s.188).
-- One row per contract or arrangement. A row is never deleted: removing it from the register archives it (audited),
-- so the app role has no DELETE. The API refuses writes unless the compliance profile says the business is a company.
CREATE TABLE related_party_contracts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id uuid NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  company_id uuid NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  party_name varchar(200) NOT NULL,
  relationship varchar(200) NOT NULL,
  contract_details text NOT NULL,
  contract_date date NOT NULL,
  approval_date date,
  board_meeting_ref varchar(100),
  amount numeric(16, 2),
  archived boolean NOT NULL DEFAULT false,
  created_by uuid,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT related_party_contracts_amount CHECK (amount IS NULL OR amount >= 0)
);
--> statement-breakpoint
CREATE INDEX related_party_contracts_company_idx ON related_party_contracts (company_id, contract_date);
--> statement-breakpoint
CREATE INDEX related_party_contracts_tenant_idx ON related_party_contracts (tenant_id);
--> statement-breakpoint
ALTER TABLE related_party_contracts ENABLE ROW LEVEL SECURITY;
--> statement-breakpoint
CREATE POLICY tenant_isolation ON related_party_contracts USING (tenant_id = app_tenant()) WITH CHECK (tenant_id = app_tenant());
--> statement-breakpoint
GRANT SELECT, INSERT, UPDATE ON related_party_contracts TO varchasv_app;
