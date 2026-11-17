CREATE TABLE "loan_plans" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"company_id" uuid NOT NULL,
	"name" varchar(80) NOT NULL,
	"lender_account_id" uuid,
	"principal" numeric(18, 2) NOT NULL,
	"annual_rate" numeric(7, 4) NOT NULL,
	"first_emi_on" date NOT NULL,
	"months" integer NOT NULL,
	"status" varchar(9) DEFAULT 'active' NOT NULL,
	"note" varchar(200),
	"created_by" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "loan_plans_status_valid" CHECK ("status" IN ('active', 'closed')),
	CONSTRAINT "loan_plans_principal_positive" CHECK ("principal" > 0),
	CONSTRAINT "loan_plans_rate_valid" CHECK ("annual_rate" >= 0 AND "annual_rate" <= 100),
	CONSTRAINT "loan_plans_months_valid" CHECK ("months" BETWEEN 1 AND 600)
);
--> statement-breakpoint
ALTER TABLE "loan_plans" ADD CONSTRAINT "loan_plans_tenant_id_tenants_id_fk" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "loan_plans" ADD CONSTRAINT "loan_plans_company_id_companies_id_fk" FOREIGN KEY ("company_id") REFERENCES "public"."companies"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "loan_plans" ADD CONSTRAINT "loan_plans_lender_account_id_accounts_id_fk" FOREIGN KEY ("lender_account_id") REFERENCES "public"."accounts"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "loan_plans" ADD CONSTRAINT "loan_plans_created_by_users_id_fk" FOREIGN KEY ("created_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "loan_plans_company" ON "loan_plans" USING btree ("company_id","status");--> statement-breakpoint
CREATE INDEX "loan_plans_tenant_idx" ON "loan_plans" USING btree ("tenant_id");--> statement-breakpoint
ALTER TABLE loan_plans ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
CREATE POLICY tenant_isolation ON loan_plans USING (tenant_id = app_tenant()) WITH CHECK (tenant_id = app_tenant());--> statement-breakpoint
GRANT SELECT, INSERT, UPDATE, DELETE ON loan_plans TO varchasv_app;--> statement-breakpoint
CREATE TABLE "capex_plans" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"company_id" uuid NOT NULL,
	"name" varchar(80) NOT NULL,
	"planned_on" date NOT NULL,
	"amount" numeric(18, 2) NOT NULL,
	"useful_life_months" integer,
	"funded_by_loan_id" uuid,
	"note" varchar(200),
	"status" varchar(9) DEFAULT 'planned' NOT NULL,
	"created_by" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "capex_plans_status_valid" CHECK ("status" IN ('planned', 'done', 'cancelled')),
	CONSTRAINT "capex_plans_amount_positive" CHECK ("amount" > 0),
	CONSTRAINT "capex_plans_life_valid" CHECK ("useful_life_months" IS NULL OR "useful_life_months" BETWEEN 1 AND 600)
);
--> statement-breakpoint
ALTER TABLE "capex_plans" ADD CONSTRAINT "capex_plans_tenant_id_tenants_id_fk" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "capex_plans" ADD CONSTRAINT "capex_plans_company_id_companies_id_fk" FOREIGN KEY ("company_id") REFERENCES "public"."companies"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "capex_plans" ADD CONSTRAINT "capex_plans_funded_by_loan_id_loan_plans_id_fk" FOREIGN KEY ("funded_by_loan_id") REFERENCES "public"."loan_plans"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "capex_plans" ADD CONSTRAINT "capex_plans_created_by_users_id_fk" FOREIGN KEY ("created_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "capex_plans_company" ON "capex_plans" USING btree ("company_id","status","planned_on");--> statement-breakpoint
CREATE INDEX "capex_plans_tenant_idx" ON "capex_plans" USING btree ("tenant_id");--> statement-breakpoint
ALTER TABLE capex_plans ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
CREATE POLICY tenant_isolation ON capex_plans USING (tenant_id = app_tenant()) WITH CHECK (tenant_id = app_tenant());--> statement-breakpoint
GRANT SELECT, INSERT, UPDATE, DELETE ON capex_plans TO varchasv_app;
