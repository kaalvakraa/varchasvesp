CREATE TABLE stock_reporting_policies (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), tenant_id uuid NOT NULL REFERENCES tenants(id),
 company_id uuid NOT NULL REFERENCES companies(id), basis varchar(8) NOT NULL CHECK(basis IN ('ledger','register')),
 status varchar(20) NOT NULL CHECK(status IN ('baseline','automatic','approved','review_required','legacy_review')),
 effective_from date NOT NULL, ledger_opening numeric(18,2), register_opening numeric(18,2),
 evidence jsonb NOT NULL, created_by uuid REFERENCES users(id), created_at timestamptz NOT NULL DEFAULT now(),
 UNIQUE(company_id,basis,status)
);
--> statement-breakpoint
INSERT INTO stock_reporting_policies(tenant_id,company_id,basis,status,effective_from,evidence)
SELECT tenant_id,id,'ledger','baseline',books_begin_on,'{"source":"migration_0192","baseline":"ledger"}'::jsonb FROM companies;
--> statement-breakpoint
-- Preserve the old date-bounded basis, explicitly without inventing approval or a bridge.
INSERT INTO stock_reporting_policies(tenant_id,company_id,basis,status,effective_from,evidence)
SELECT c.tenant_id,c.id,'register','legacy_review',greatest(c.books_begin_on,min(l.date)),
 jsonb_build_object('source','migration_0192','approval','unknown','openingBridge','unreviewed','firstStockDate',min(l.date))
FROM companies c JOIN stock_ledger l ON l.company_id=c.id GROUP BY c.tenant_id,c.id,c.books_begin_on;
--> statement-breakpoint
ALTER TABLE stock_reporting_policies ENABLE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON stock_reporting_policies USING(tenant_id=app_tenant()) WITH CHECK(tenant_id=app_tenant());
GRANT SELECT,INSERT ON stock_reporting_policies TO varchasv_app;
--> statement-breakpoint
CREATE FUNCTION protect_stock_reporting_policy() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN RAISE EXCEPTION 'stock_reporting_policy_immutable'; END $$;
CREATE TRIGGER stock_reporting_policy_immutable BEFORE UPDATE OR DELETE ON stock_reporting_policies
FOR EACH ROW EXECUTE FUNCTION protect_stock_reporting_policy();
