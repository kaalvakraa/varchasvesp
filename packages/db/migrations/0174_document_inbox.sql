CREATE TABLE "document_inbox" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"company_id" uuid NOT NULL,
	"file_id" uuid NOT NULL,
	"kind" varchar(16) NOT NULL,
	"status" varchar(9) DEFAULT 'new' NOT NULL,
	"owner_id" uuid,
	"note" varchar(300),
	"filed_as" varchar(120),
	"reason" varchar(300),
	"document_date" date,
	"created_by" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"decided_by" uuid,
	"decided_at" timestamp with time zone,
	CONSTRAINT "document_inbox_kind_valid" CHECK ("kind" IN ('purchase_bill', 'receipt', 'bank_statement', 'notice', 'other')),
	CONSTRAINT "document_inbox_status_valid" CHECK ("status" IN ('new', 'assigned', 'filed', 'rejected'))
);
--> statement-breakpoint
ALTER TABLE "document_inbox" ADD CONSTRAINT "document_inbox_tenant_id_tenants_id_fk" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "document_inbox" ADD CONSTRAINT "document_inbox_company_id_companies_id_fk" FOREIGN KEY ("company_id") REFERENCES "public"."companies"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "document_inbox" ADD CONSTRAINT "document_inbox_file_id_files_id_fk" FOREIGN KEY ("file_id") REFERENCES "public"."files"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "document_inbox" ADD CONSTRAINT "document_inbox_owner_id_users_id_fk" FOREIGN KEY ("owner_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "document_inbox" ADD CONSTRAINT "document_inbox_created_by_users_id_fk" FOREIGN KEY ("created_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "document_inbox" ADD CONSTRAINT "document_inbox_decided_by_users_id_fk" FOREIGN KEY ("decided_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "document_inbox_file" ON "document_inbox" USING btree ("company_id","file_id");--> statement-breakpoint
CREATE INDEX "document_inbox_status" ON "document_inbox" USING btree ("company_id","status","created_at");--> statement-breakpoint
CREATE INDEX "document_inbox_tenant_idx" ON "document_inbox" USING btree ("tenant_id");--> statement-breakpoint
ALTER TABLE document_inbox ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
CREATE POLICY tenant_isolation ON document_inbox USING (tenant_id = app_tenant()) WITH CHECK (tenant_id = app_tenant());--> statement-breakpoint
GRANT SELECT, INSERT, UPDATE, DELETE ON document_inbox TO varchasv_app;
