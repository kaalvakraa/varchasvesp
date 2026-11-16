CREATE TABLE "check_runs" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"company_id" uuid NOT NULL,
	"ran_at" timestamp with time zone DEFAULT now() NOT NULL,
	"as_of" date NOT NULL,
	"source" varchar(8) DEFAULT 'nightly' NOT NULL,
	"checks" integer DEFAULT 0 NOT NULL,
	"failing" integer DEFAULT 0 NOT NULL,
	"errors" integer DEFAULT 0 NOT NULL,
	"results" jsonb DEFAULT '[]'::jsonb NOT NULL,
	CONSTRAINT "check_runs_source_valid" CHECK ("source" IN ('nightly', 'manual'))
);
--> statement-breakpoint
ALTER TABLE "check_runs" ADD CONSTRAINT "check_runs_tenant_id_tenants_id_fk" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "check_runs" ADD CONSTRAINT "check_runs_company_id_companies_id_fk" FOREIGN KEY ("company_id") REFERENCES "public"."companies"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "check_runs_company_ran" ON "check_runs" USING btree ("company_id","ran_at");--> statement-breakpoint
CREATE INDEX "check_runs_tenant_idx" ON "check_runs" USING btree ("tenant_id");--> statement-breakpoint
ALTER TABLE check_runs ENABLE ROW LEVEL SECURITY;
--> statement-breakpoint
CREATE POLICY tenant_isolation ON check_runs USING (tenant_id = app_tenant()) WITH CHECK (tenant_id = app_tenant());
--> statement-breakpoint
GRANT SELECT, INSERT, DELETE ON check_runs TO varchasv_app;
--> statement-breakpoint
-- The scheduler runs outside any business: it may only learn which active businesses have had no check run since a moment (at most 25 at a time,
-- or the one asked for). A run that could not be made is kept as a failed run, so a business that cannot be read does not hold up the others.
CREATE OR REPLACE FUNCTION tenants_due_checks(p_since timestamptz, p_only uuid DEFAULT NULL)
  RETURNS TABLE (tenant_id uuid)
  LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
    SELECT t.id FROM tenants t
    WHERE t.status = 'active' AND (p_only IS NULL OR t.id = p_only) AND EXISTS (SELECT 1 FROM companies c WHERE c.tenant_id = t.id)
      AND NOT EXISTS (SELECT 1 FROM check_runs r WHERE r.tenant_id = t.id AND r.ran_at >= p_since)
    ORDER BY t.id LIMIT 25
  $$;--> statement-breakpoint
REVOKE ALL ON FUNCTION tenants_due_checks(timestamptz, uuid) FROM PUBLIC;--> statement-breakpoint
GRANT EXECUTE ON FUNCTION tenants_due_checks(timestamptz, uuid) TO varchasv_app;
