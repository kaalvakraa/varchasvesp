-- Legacy rental dates cannot be inferred from payment dates. NULL explicitly denotes unreviewed evidence.
ALTER TABLE tds_deductions ADD COLUMN rental_periods jsonb;
--> statement-breakpoint
CREATE TABLE tax_challan_allocations (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), tenant_id uuid NOT NULL REFERENCES tenants(id),
 company_id uuid NOT NULL REFERENCES companies(id), challan_id uuid NOT NULL REFERENCES tds_challans(id),
 deduction_id uuid REFERENCES tds_deductions(id), collection_id uuid REFERENCES tcs_collections(id),
 amount numeric(18,2) NOT NULL CHECK(amount > 0), created_at timestamptz NOT NULL DEFAULT now(),
 CONSTRAINT tax_allocation_one_source CHECK ((deduction_id IS NOT NULL)::int + (collection_id IS NOT NULL)::int = 1)
);
--> statement-breakpoint
CREATE INDEX tax_allocations_challan ON tax_challan_allocations(challan_id);
CREATE INDEX tax_allocations_deduction ON tax_challan_allocations(deduction_id);
CREATE INDEX tax_allocations_collection ON tax_challan_allocations(collection_id);
--> statement-breakpoint
-- Backfill only deposits whose complete legacy links are consistent and fully funded.
WITH legacy AS (
 SELECT tenant_id,company_id,challan_id,id deduction_id,NULL::uuid collection_id,tds amount,'tds' kind,status FROM tds_deductions WHERE challan_id IS NOT NULL
 UNION ALL SELECT tenant_id,company_id,challan_id,NULL::uuid,id,tcs,'tcs',status FROM tcs_collections WHERE challan_id IS NOT NULL
), safe AS (
 SELECT l.challan_id FROM legacy l JOIN tds_challans c ON c.id=l.challan_id GROUP BY l.challan_id,c.amount,c.status
 HAVING sum(l.amount)<=c.amount AND c.status='posted' AND bool_and(l.status='posted' AND l.tenant_id=c.tenant_id AND l.company_id=c.company_id AND l.kind=c.kind)
)
INSERT INTO tax_challan_allocations(tenant_id,company_id,challan_id,deduction_id,collection_id,amount)
SELECT l.tenant_id,l.company_id,l.challan_id,l.deduction_id,l.collection_id,l.amount FROM legacy l JOIN safe s USING(challan_id) WHERE l.amount>0;
--> statement-breakpoint
ALTER TABLE tax_challan_allocations ENABLE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON tax_challan_allocations USING(tenant_id=app_tenant()) WITH CHECK(tenant_id=app_tenant());
GRANT SELECT,INSERT,DELETE ON tax_challan_allocations TO varchasv_app;
--> statement-breakpoint
CREATE FUNCTION enforce_tax_allocation_capacity() RETURNS trigger LANGUAGE plpgsql AS $$
DECLARE c tds_challans%ROWTYPE; source_tax numeric; source_company uuid; source_tenant uuid; source_status text; used numeric;
BEGIN
 SELECT * INTO c FROM tds_challans WHERE id=NEW.challan_id FOR UPDATE;
 IF c.id IS NULL OR c.status<>'posted' OR c.company_id<>NEW.company_id OR c.tenant_id<>NEW.tenant_id THEN RAISE EXCEPTION 'invalid_tax_challan'; END IF;
 IF NEW.deduction_id IS NOT NULL THEN
  IF c.kind<>'tds' THEN RAISE EXCEPTION 'invalid_tax_kind'; END IF;
  SELECT tds,company_id,tenant_id,status INTO source_tax,source_company,source_tenant,source_status FROM tds_deductions WHERE id=NEW.deduction_id FOR UPDATE;
  SELECT coalesce(sum(amount),0) INTO used FROM tax_challan_allocations WHERE deduction_id=NEW.deduction_id;
 ELSE
  IF c.kind<>'tcs' THEN RAISE EXCEPTION 'invalid_tax_kind'; END IF;
  SELECT tcs,company_id,tenant_id,status INTO source_tax,source_company,source_tenant,source_status FROM tcs_collections WHERE id=NEW.collection_id FOR UPDATE;
  SELECT coalesce(sum(amount),0) INTO used FROM tax_challan_allocations WHERE collection_id=NEW.collection_id;
 END IF;
 IF source_tax IS NULL OR source_status<>'posted' OR source_company<>NEW.company_id OR source_tenant<>NEW.tenant_id THEN RAISE EXCEPTION 'invalid_tax_source'; END IF;
 IF used+NEW.amount>source_tax THEN RAISE EXCEPTION 'tax_allocation_exceeds_deduction'; END IF;
 SELECT coalesce(sum(amount),0) INTO used FROM tax_challan_allocations WHERE challan_id=NEW.challan_id;
 IF used+NEW.amount>c.amount THEN RAISE EXCEPTION 'challan_allocation_exceeds_deposit'; END IF;
 RETURN NEW;
END $$;
CREATE TRIGGER tax_allocation_capacity BEFORE INSERT ON tax_challan_allocations FOR EACH ROW EXECUTE FUNCTION enforce_tax_allocation_capacity();
