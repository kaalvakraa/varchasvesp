-- Bins: each godown has a receiving bin, where received and returned pieces land; pieces picked and waiting to leave are tracked per pick line.
ALTER TABLE "warehouse_bins" ADD COLUMN "is_receiving" boolean DEFAULT false NOT NULL;--> statement-breakpoint
UPDATE "warehouse_bins" b SET "is_receiving" = true
  WHERE b."archived" = false AND b."id" = (SELECT b2."id" FROM "warehouse_bins" b2 WHERE b2."warehouse_id" = b."warehouse_id" AND b2."archived" = false ORDER BY b2."created_at", b2."code" LIMIT 1);--> statement-breakpoint
CREATE UNIQUE INDEX "warehouse_bins_receiving" ON "warehouse_bins" USING btree ("warehouse_id") WHERE "is_receiving" AND NOT "archived";--> statement-breakpoint
ALTER TABLE "bin_stock_moves" DROP CONSTRAINT "bin_stock_moves_kind_valid";--> statement-breakpoint
ALTER TABLE "bin_stock_moves" ADD CONSTRAINT "bin_stock_moves_kind_valid" CHECK ("kind" IN ('put_away', 'move_in', 'move_out', 'pick', 'receive', 'dispatch'));--> statement-breakpoint
ALTER TABLE "pick_list_lines" ADD COLUMN "dispatched_qty" numeric(18, 4) DEFAULT '0' NOT NULL;--> statement-breakpoint
-- Freight: the voucher an LR's freight was posted with, and the size of each carton.
ALTER TABLE "lr_entries" ADD COLUMN "voucher_id" uuid;--> statement-breakpoint
ALTER TABLE "lr_entries" ADD CONSTRAINT "lr_entries_voucher_id_vouchers_id_fk" FOREIGN KEY ("voucher_id") REFERENCES "public"."vouchers"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "packing_boxes" ADD COLUMN "weight_kg" numeric(10, 3);--> statement-breakpoint
ALTER TABLE "packing_boxes" ADD COLUMN "length_cm" numeric(8, 1);--> statement-breakpoint
ALTER TABLE "packing_boxes" ADD COLUMN "width_cm" numeric(8, 1);--> statement-breakpoint
ALTER TABLE "packing_boxes" ADD COLUMN "height_cm" numeric(8, 1);--> statement-breakpoint
ALTER TABLE "packing_boxes" ADD CONSTRAINT "packing_boxes_size_non_negative" CHECK (coalesce("weight_kg", 0) >= 0 AND coalesce("length_cm", 0) >= 0 AND coalesce("width_cm", 0) >= 0 AND coalesce("height_cm", 0) >= 0);--> statement-breakpoint
-- Requests for quotation with several lines, sent to several suppliers.
CREATE TABLE "rfqs" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"company_id" uuid NOT NULL,
	"number" varchar(20) NOT NULL,
	"date" date NOT NULL,
	"respond_by" date,
	"status" varchar(10) DEFAULT 'open' NOT NULL,
	"narration" text,
	"created_by" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "rfqs_status_valid" CHECK ("status" IN ('open', 'awarded', 'closed', 'cancelled'))
);
--> statement-breakpoint
CREATE TABLE "rfq_lines" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"rfq_id" uuid NOT NULL,
	"line_no" integer NOT NULL,
	"item_id" uuid NOT NULL,
	"qty" numeric(18, 4) NOT NULL,
	"note" varchar(200),
	CONSTRAINT "rfq_lines_qty_positive" CHECK ("qty" > 0)
);
--> statement-breakpoint
CREATE TABLE "rfq_suppliers" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"rfq_id" uuid NOT NULL,
	"supplier_id" uuid NOT NULL
);
--> statement-breakpoint
CREATE TABLE "rfq_responses" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"rfq_id" uuid NOT NULL,
	"rfq_line_id" uuid NOT NULL,
	"supplier_id" uuid NOT NULL,
	"rate" numeric(18, 4) NOT NULL,
	"extra_cost" numeric(18, 4) DEFAULT '0' NOT NULL,
	"min_qty" numeric(18, 4),
	"lead_days" integer,
	"valid_until" date,
	"note" varchar(200),
	"supplier_quote_id" uuid,
	"created_by" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "rfq_responses_non_negative" CHECK ("rate" >= 0 AND "extra_cost" >= 0 AND coalesce("min_qty", 0) >= 0)
);
--> statement-breakpoint
CREATE TABLE "rfq_awards" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"rfq_id" uuid NOT NULL,
	"rfq_line_id" uuid NOT NULL,
	"response_id" uuid NOT NULL,
	"supplier_id" uuid NOT NULL,
	"qty" numeric(18, 4) NOT NULL,
	"purchase_order_id" uuid,
	"created_by" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "rfq_awards_qty_positive" CHECK ("qty" > 0)
);
--> statement-breakpoint
ALTER TABLE "rfqs" ADD CONSTRAINT "rfqs_tenant_id_tenants_id_fk" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "rfqs" ADD CONSTRAINT "rfqs_company_id_companies_id_fk" FOREIGN KEY ("company_id") REFERENCES "public"."companies"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "rfqs" ADD CONSTRAINT "rfqs_created_by_users_id_fk" FOREIGN KEY ("created_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "rfq_lines" ADD CONSTRAINT "rfq_lines_tenant_id_tenants_id_fk" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "rfq_lines" ADD CONSTRAINT "rfq_lines_rfq_id_rfqs_id_fk" FOREIGN KEY ("rfq_id") REFERENCES "public"."rfqs"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "rfq_lines" ADD CONSTRAINT "rfq_lines_item_id_items_id_fk" FOREIGN KEY ("item_id") REFERENCES "public"."items"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "rfq_suppliers" ADD CONSTRAINT "rfq_suppliers_tenant_id_tenants_id_fk" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "rfq_suppliers" ADD CONSTRAINT "rfq_suppliers_rfq_id_rfqs_id_fk" FOREIGN KEY ("rfq_id") REFERENCES "public"."rfqs"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "rfq_suppliers" ADD CONSTRAINT "rfq_suppliers_supplier_id_accounts_id_fk" FOREIGN KEY ("supplier_id") REFERENCES "public"."accounts"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "rfq_responses" ADD CONSTRAINT "rfq_responses_tenant_id_tenants_id_fk" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "rfq_responses" ADD CONSTRAINT "rfq_responses_rfq_id_rfqs_id_fk" FOREIGN KEY ("rfq_id") REFERENCES "public"."rfqs"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "rfq_responses" ADD CONSTRAINT "rfq_responses_rfq_line_id_rfq_lines_id_fk" FOREIGN KEY ("rfq_line_id") REFERENCES "public"."rfq_lines"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "rfq_responses" ADD CONSTRAINT "rfq_responses_supplier_id_accounts_id_fk" FOREIGN KEY ("supplier_id") REFERENCES "public"."accounts"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "rfq_responses" ADD CONSTRAINT "rfq_responses_supplier_quote_id_supplier_quotes_id_fk" FOREIGN KEY ("supplier_quote_id") REFERENCES "public"."supplier_quotes"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "rfq_responses" ADD CONSTRAINT "rfq_responses_created_by_users_id_fk" FOREIGN KEY ("created_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "rfq_awards" ADD CONSTRAINT "rfq_awards_tenant_id_tenants_id_fk" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "rfq_awards" ADD CONSTRAINT "rfq_awards_rfq_id_rfqs_id_fk" FOREIGN KEY ("rfq_id") REFERENCES "public"."rfqs"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "rfq_awards" ADD CONSTRAINT "rfq_awards_rfq_line_id_rfq_lines_id_fk" FOREIGN KEY ("rfq_line_id") REFERENCES "public"."rfq_lines"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "rfq_awards" ADD CONSTRAINT "rfq_awards_response_id_rfq_responses_id_fk" FOREIGN KEY ("response_id") REFERENCES "public"."rfq_responses"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "rfq_awards" ADD CONSTRAINT "rfq_awards_supplier_id_accounts_id_fk" FOREIGN KEY ("supplier_id") REFERENCES "public"."accounts"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "rfq_awards" ADD CONSTRAINT "rfq_awards_purchase_order_id_purchase_orders_id_fk" FOREIGN KEY ("purchase_order_id") REFERENCES "public"."purchase_orders"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "rfq_awards" ADD CONSTRAINT "rfq_awards_created_by_users_id_fk" FOREIGN KEY ("created_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "rfqs_number" ON "rfqs" USING btree ("company_id","number");--> statement-breakpoint
CREATE INDEX "rfqs_tenant_idx" ON "rfqs" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX "rfq_lines_rfq" ON "rfq_lines" USING btree ("rfq_id");--> statement-breakpoint
CREATE INDEX "rfq_lines_tenant_idx" ON "rfq_lines" USING btree ("tenant_id");--> statement-breakpoint
CREATE UNIQUE INDEX "rfq_suppliers_unique" ON "rfq_suppliers" USING btree ("rfq_id","supplier_id");--> statement-breakpoint
CREATE INDEX "rfq_suppliers_tenant_idx" ON "rfq_suppliers" USING btree ("tenant_id");--> statement-breakpoint
CREATE UNIQUE INDEX "rfq_responses_unique" ON "rfq_responses" USING btree ("rfq_line_id","supplier_id");--> statement-breakpoint
CREATE INDEX "rfq_responses_rfq" ON "rfq_responses" USING btree ("rfq_id");--> statement-breakpoint
CREATE INDEX "rfq_responses_tenant_idx" ON "rfq_responses" USING btree ("tenant_id");--> statement-breakpoint
CREATE UNIQUE INDEX "rfq_awards_unique" ON "rfq_awards" USING btree ("rfq_line_id","response_id");--> statement-breakpoint
CREATE INDEX "rfq_awards_rfq" ON "rfq_awards" USING btree ("rfq_id");--> statement-breakpoint
CREATE INDEX "rfq_awards_tenant_idx" ON "rfq_awards" USING btree ("tenant_id");--> statement-breakpoint
ALTER TABLE rfqs ENABLE ROW LEVEL SECURITY;
--> statement-breakpoint
CREATE POLICY tenant_isolation ON rfqs USING (tenant_id = app_tenant()) WITH CHECK (tenant_id = app_tenant());
--> statement-breakpoint
GRANT SELECT, INSERT, UPDATE, DELETE ON rfqs TO varchasv_app;
--> statement-breakpoint
ALTER TABLE rfq_lines ENABLE ROW LEVEL SECURITY;
--> statement-breakpoint
CREATE POLICY tenant_isolation ON rfq_lines USING (tenant_id = app_tenant()) WITH CHECK (tenant_id = app_tenant());
--> statement-breakpoint
GRANT SELECT, INSERT, UPDATE, DELETE ON rfq_lines TO varchasv_app;
--> statement-breakpoint
ALTER TABLE rfq_suppliers ENABLE ROW LEVEL SECURITY;
--> statement-breakpoint
CREATE POLICY tenant_isolation ON rfq_suppliers USING (tenant_id = app_tenant()) WITH CHECK (tenant_id = app_tenant());
--> statement-breakpoint
GRANT SELECT, INSERT, UPDATE, DELETE ON rfq_suppliers TO varchasv_app;
--> statement-breakpoint
ALTER TABLE rfq_responses ENABLE ROW LEVEL SECURITY;
--> statement-breakpoint
CREATE POLICY tenant_isolation ON rfq_responses USING (tenant_id = app_tenant()) WITH CHECK (tenant_id = app_tenant());
--> statement-breakpoint
GRANT SELECT, INSERT, UPDATE, DELETE ON rfq_responses TO varchasv_app;
--> statement-breakpoint
ALTER TABLE rfq_awards ENABLE ROW LEVEL SECURITY;
--> statement-breakpoint
CREATE POLICY tenant_isolation ON rfq_awards USING (tenant_id = app_tenant()) WITH CHECK (tenant_id = app_tenant());
--> statement-breakpoint
GRANT SELECT, INSERT, UPDATE, DELETE ON rfq_awards TO varchasv_app;
