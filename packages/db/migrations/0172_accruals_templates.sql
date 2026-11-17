CREATE TABLE "accrual_schedules" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"company_id" uuid NOT NULL,
	"kind" varchar(8) NOT NULL,
	"name" varchar(80) NOT NULL,
	"expense_account_id" uuid NOT NULL,
	"balance_account_id" uuid NOT NULL,
	"total" numeric(18, 2) NOT NULL,
	"start_date" date NOT NULL,
	"months" integer DEFAULT 1 NOT NULL,
	"reverses" boolean DEFAULT true NOT NULL,
	"narration" varchar(200),
	"status" varchar(9) DEFAULT 'active' NOT NULL,
	"created_by" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "accrual_schedules_kind_valid" CHECK ("kind" IN ('accrual', 'prepaid')),
	CONSTRAINT "accrual_schedules_status_valid" CHECK ("status" IN ('active', 'finished', 'cancelled')),
	CONSTRAINT "accrual_schedules_total_positive" CHECK ("total" > 0),
	CONSTRAINT "accrual_schedules_months_valid" CHECK ("months" BETWEEN 1 AND 120)
);
--> statement-breakpoint
ALTER TABLE "accrual_schedules" ADD CONSTRAINT "accrual_schedules_tenant_id_tenants_id_fk" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "accrual_schedules" ADD CONSTRAINT "accrual_schedules_company_id_companies_id_fk" FOREIGN KEY ("company_id") REFERENCES "public"."companies"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "accrual_schedules" ADD CONSTRAINT "accrual_schedules_expense_account_id_accounts_id_fk" FOREIGN KEY ("expense_account_id") REFERENCES "public"."accounts"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "accrual_schedules" ADD CONSTRAINT "accrual_schedules_balance_account_id_accounts_id_fk" FOREIGN KEY ("balance_account_id") REFERENCES "public"."accounts"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "accrual_schedules" ADD CONSTRAINT "accrual_schedules_created_by_users_id_fk" FOREIGN KEY ("created_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "accrual_schedules_company" ON "accrual_schedules" USING btree ("company_id","status");--> statement-breakpoint
CREATE INDEX "accrual_schedules_tenant_idx" ON "accrual_schedules" USING btree ("tenant_id");--> statement-breakpoint
ALTER TABLE accrual_schedules ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
CREATE POLICY tenant_isolation ON accrual_schedules USING (tenant_id = app_tenant()) WITH CHECK (tenant_id = app_tenant());--> statement-breakpoint
GRANT SELECT, INSERT, UPDATE, DELETE ON accrual_schedules TO varchasv_app;--> statement-breakpoint
CREATE TABLE "accrual_postings" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"company_id" uuid NOT NULL,
	"schedule_id" uuid NOT NULL,
	"seq" integer NOT NULL,
	"role" varchar(8) NOT NULL,
	"post_on" date NOT NULL,
	"amount" numeric(18, 2) NOT NULL,
	"status" varchar(9) DEFAULT 'scheduled' NOT NULL,
	"voucher_id" uuid,
	"posted_at" timestamp with time zone,
	CONSTRAINT "accrual_postings_role_valid" CHECK ("role" IN ('accrue', 'reverse', 'amortise')),
	CONSTRAINT "accrual_postings_status_valid" CHECK ("status" IN ('scheduled', 'posted', 'cancelled')),
	CONSTRAINT "accrual_postings_amount_positive" CHECK ("amount" > 0)
);
--> statement-breakpoint
ALTER TABLE "accrual_postings" ADD CONSTRAINT "accrual_postings_tenant_id_tenants_id_fk" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "accrual_postings" ADD CONSTRAINT "accrual_postings_company_id_companies_id_fk" FOREIGN KEY ("company_id") REFERENCES "public"."companies"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "accrual_postings" ADD CONSTRAINT "accrual_postings_schedule_id_accrual_schedules_id_fk" FOREIGN KEY ("schedule_id") REFERENCES "public"."accrual_schedules"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "accrual_postings" ADD CONSTRAINT "accrual_postings_voucher_id_vouchers_id_fk" FOREIGN KEY ("voucher_id") REFERENCES "public"."vouchers"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "accrual_postings_seq" ON "accrual_postings" USING btree ("schedule_id","seq");--> statement-breakpoint
CREATE INDEX "accrual_postings_due" ON "accrual_postings" USING btree ("company_id","status","post_on");--> statement-breakpoint
CREATE INDEX "accrual_postings_tenant_idx" ON "accrual_postings" USING btree ("tenant_id");--> statement-breakpoint
ALTER TABLE accrual_postings ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
CREATE POLICY tenant_isolation ON accrual_postings USING (tenant_id = app_tenant()) WITH CHECK (tenant_id = app_tenant());--> statement-breakpoint
GRANT SELECT, INSERT, UPDATE, DELETE ON accrual_postings TO varchasv_app;--> statement-breakpoint
CREATE TABLE "voucher_templates" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"company_id" uuid NOT NULL,
	"name" varchar(80) NOT NULL,
	"type" varchar(8) NOT NULL,
	"narration" varchar(200),
	"lines" jsonb NOT NULL,
	"created_by" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "voucher_templates_type_valid" CHECK ("type" IN ('journal', 'payment', 'receipt', 'contra'))
);
--> statement-breakpoint
ALTER TABLE "voucher_templates" ADD CONSTRAINT "voucher_templates_tenant_id_tenants_id_fk" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "voucher_templates" ADD CONSTRAINT "voucher_templates_company_id_companies_id_fk" FOREIGN KEY ("company_id") REFERENCES "public"."companies"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "voucher_templates" ADD CONSTRAINT "voucher_templates_created_by_users_id_fk" FOREIGN KEY ("created_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "voucher_templates_name" ON "voucher_templates" USING btree ("company_id","name");--> statement-breakpoint
CREATE INDEX "voucher_templates_tenant_idx" ON "voucher_templates" USING btree ("tenant_id");--> statement-breakpoint
ALTER TABLE voucher_templates ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
CREATE POLICY tenant_isolation ON voucher_templates USING (tenant_id = app_tenant()) WITH CHECK (tenant_id = app_tenant());--> statement-breakpoint
GRANT SELECT, INSERT, UPDATE, DELETE ON voucher_templates TO varchasv_app;
