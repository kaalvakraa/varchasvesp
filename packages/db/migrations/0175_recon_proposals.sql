CREATE TABLE "recon_proposals" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"company_id" uuid NOT NULL,
	"run_id" uuid NOT NULL,
	"item_id" uuid NOT NULL,
	"kind" varchar(24) NOT NULL,
	"voucher_type" varchar(16),
	"date" date NOT NULL,
	"amount" numeric(18, 2) NOT NULL,
	"reference" varchar(60) DEFAULT '' NOT NULL,
	"narration" varchar(300) NOT NULL,
	"status" varchar(9) DEFAULT 'draft' NOT NULL,
	"filed_as" varchar(60),
	"reason" varchar(300),
	"created_by" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"decided_by" uuid,
	"decided_at" timestamp with time zone,
	CONSTRAINT "recon_proposals_kind_valid" CHECK ("kind" IN ('enter_bill', 'enter_payment', 'enter_credit_note', 'ask_supplier_bill', 'ask_supplier_payment', 'fix_amount')),
	CONSTRAINT "recon_proposals_status_valid" CHECK ("status" IN ('draft', 'accepted', 'dismissed'))
);
--> statement-breakpoint
ALTER TABLE "recon_proposals" ADD CONSTRAINT "recon_proposals_tenant_id_tenants_id_fk" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "recon_proposals" ADD CONSTRAINT "recon_proposals_company_id_companies_id_fk" FOREIGN KEY ("company_id") REFERENCES "public"."companies"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "recon_proposals" ADD CONSTRAINT "recon_proposals_run_id_recon_runs_id_fk" FOREIGN KEY ("run_id") REFERENCES "public"."recon_runs"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "recon_proposals" ADD CONSTRAINT "recon_proposals_item_id_recon_items_id_fk" FOREIGN KEY ("item_id") REFERENCES "public"."recon_items"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "recon_proposals" ADD CONSTRAINT "recon_proposals_created_by_users_id_fk" FOREIGN KEY ("created_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "recon_proposals" ADD CONSTRAINT "recon_proposals_decided_by_users_id_fk" FOREIGN KEY ("decided_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "recon_proposals_item_kind" ON "recon_proposals" USING btree ("run_id","item_id","kind");--> statement-breakpoint
CREATE INDEX "recon_proposals_status" ON "recon_proposals" USING btree ("company_id","status");--> statement-breakpoint
CREATE INDEX "recon_proposals_tenant_idx" ON "recon_proposals" USING btree ("tenant_id");--> statement-breakpoint
ALTER TABLE recon_proposals ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
CREATE POLICY tenant_isolation ON recon_proposals USING (tenant_id = app_tenant()) WITH CHECK (tenant_id = app_tenant());--> statement-breakpoint
GRANT SELECT, INSERT, UPDATE, DELETE ON recon_proposals TO varchasv_app;
