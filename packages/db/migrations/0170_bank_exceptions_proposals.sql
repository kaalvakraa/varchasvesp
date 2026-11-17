CREATE TABLE "bank_line_reviews" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"company_id" uuid NOT NULL,
	"bank_line_id" uuid NOT NULL,
	"reason_code" varchar(24),
	"owner_id" uuid,
	"note" text,
	"due_on" date,
	"updated_by" uuid,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "bank_line_reviews" ADD CONSTRAINT "bank_line_reviews_tenant_id_tenants_id_fk" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bank_line_reviews" ADD CONSTRAINT "bank_line_reviews_company_id_companies_id_fk" FOREIGN KEY ("company_id") REFERENCES "public"."companies"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bank_line_reviews" ADD CONSTRAINT "bank_line_reviews_bank_line_id_bank_lines_id_fk" FOREIGN KEY ("bank_line_id") REFERENCES "public"."bank_lines"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bank_line_reviews" ADD CONSTRAINT "bank_line_reviews_owner_id_users_id_fk" FOREIGN KEY ("owner_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bank_line_reviews" ADD CONSTRAINT "bank_line_reviews_updated_by_users_id_fk" FOREIGN KEY ("updated_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "bank_line_reviews_line" ON "bank_line_reviews" USING btree ("bank_line_id");--> statement-breakpoint
CREATE INDEX "bank_line_reviews_owner" ON "bank_line_reviews" USING btree ("company_id","owner_id");--> statement-breakpoint
CREATE INDEX "bank_line_reviews_tenant_idx" ON "bank_line_reviews" USING btree ("tenant_id");--> statement-breakpoint
ALTER TABLE bank_line_reviews ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
CREATE POLICY tenant_isolation ON bank_line_reviews USING (tenant_id = app_tenant()) WITH CHECK (tenant_id = app_tenant());--> statement-breakpoint
GRANT SELECT, INSERT, UPDATE, DELETE ON bank_line_reviews TO varchasv_app;--> statement-breakpoint
CREATE TABLE "bank_proposals" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"company_id" uuid NOT NULL,
	"bank_line_id" uuid NOT NULL,
	"account_id" uuid NOT NULL,
	"counter_account_id" uuid NOT NULL,
	"narration" varchar(200),
	"basis" varchar(8) NOT NULL,
	"basis_detail" text,
	"status" varchar(10) DEFAULT 'proposed' NOT NULL,
	"voucher_id" uuid,
	"proposed_by" uuid,
	"proposed_at" timestamp with time zone DEFAULT now() NOT NULL,
	"decided_by" uuid,
	"decided_at" timestamp with time zone,
	"decision_note" text,
	CONSTRAINT "bank_proposals_basis_valid" CHECK ("basis" IN ('rule', 'history', 'manual')),
	CONSTRAINT "bank_proposals_status_valid" CHECK ("status" IN ('proposed', 'posted', 'rejected', 'superseded'))
);
--> statement-breakpoint
ALTER TABLE "bank_proposals" ADD CONSTRAINT "bank_proposals_tenant_id_tenants_id_fk" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bank_proposals" ADD CONSTRAINT "bank_proposals_company_id_companies_id_fk" FOREIGN KEY ("company_id") REFERENCES "public"."companies"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bank_proposals" ADD CONSTRAINT "bank_proposals_bank_line_id_bank_lines_id_fk" FOREIGN KEY ("bank_line_id") REFERENCES "public"."bank_lines"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bank_proposals" ADD CONSTRAINT "bank_proposals_account_id_accounts_id_fk" FOREIGN KEY ("account_id") REFERENCES "public"."accounts"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bank_proposals" ADD CONSTRAINT "bank_proposals_counter_account_id_accounts_id_fk" FOREIGN KEY ("counter_account_id") REFERENCES "public"."accounts"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bank_proposals" ADD CONSTRAINT "bank_proposals_voucher_id_vouchers_id_fk" FOREIGN KEY ("voucher_id") REFERENCES "public"."vouchers"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bank_proposals" ADD CONSTRAINT "bank_proposals_proposed_by_users_id_fk" FOREIGN KEY ("proposed_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bank_proposals" ADD CONSTRAINT "bank_proposals_decided_by_users_id_fk" FOREIGN KEY ("decided_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "bank_proposals_open_line" ON "bank_proposals" USING btree ("bank_line_id") WHERE status = 'proposed';--> statement-breakpoint
CREATE INDEX "bank_proposals_status" ON "bank_proposals" USING btree ("company_id","status");--> statement-breakpoint
CREATE INDEX "bank_proposals_tenant_idx" ON "bank_proposals" USING btree ("tenant_id");--> statement-breakpoint
ALTER TABLE bank_proposals ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
CREATE POLICY tenant_isolation ON bank_proposals USING (tenant_id = app_tenant()) WITH CHECK (tenant_id = app_tenant());--> statement-breakpoint
GRANT SELECT, INSERT, UPDATE, DELETE ON bank_proposals TO varchasv_app;
