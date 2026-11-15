ALTER TABLE "items" ADD COLUMN "weight_g" numeric(14, 3);--> statement-breakpoint
ALTER TABLE "items" ADD COLUMN "volume_cc" numeric(14, 3);--> statement-breakpoint
ALTER TABLE "goods_receipt_lines" ADD COLUMN "landed_total" numeric(18, 2) DEFAULT '0' NOT NULL;--> statement-breakpoint
ALTER TABLE "goods_receipt_landed_charges" ADD COLUMN "bill_id" uuid;--> statement-breakpoint
ALTER TABLE "goods_receipt_landed_charges" ADD COLUMN "added_late" boolean DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE "goods_receipt_landed_charges" ADD CONSTRAINT "goods_receipt_landed_charges_bill_id_purchase_bills_id_fk" FOREIGN KEY ("bill_id") REFERENCES "public"."purchase_bills"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "stock_ledger" ADD COLUMN "source_line_id" uuid;--> statement-breakpoint
CREATE TABLE "stock_lots" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"company_id" uuid NOT NULL,
	"item_id" uuid NOT NULL,
	"warehouse_id" uuid NOT NULL,
	"ledger_id" bigint NOT NULL,
	"receipt_line_id" uuid,
	"source_type" varchar(20) NOT NULL,
	"source_id" uuid NOT NULL,
	"batch_no" varchar(40),
	"received_on" date NOT NULL,
	"qty_received" numeric(18, 4) NOT NULL,
	"total_cost" numeric(18, 2) NOT NULL,
	"unit_cost" numeric(18, 4) NOT NULL,
	"landed_total" numeric(18, 2) DEFAULT '0' NOT NULL,
	"qty_remaining" numeric(18, 4) NOT NULL,
	CONSTRAINT "stock_lots_qty_positive" CHECK ("qty_received" > 0)
);
--> statement-breakpoint
ALTER TABLE "stock_lots" ADD CONSTRAINT "stock_lots_tenant_id_tenants_id_fk" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "stock_lots" ADD CONSTRAINT "stock_lots_company_id_companies_id_fk" FOREIGN KEY ("company_id") REFERENCES "public"."companies"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "stock_lots" ADD CONSTRAINT "stock_lots_item_id_items_id_fk" FOREIGN KEY ("item_id") REFERENCES "public"."items"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "stock_lots" ADD CONSTRAINT "stock_lots_warehouse_id_warehouses_id_fk" FOREIGN KEY ("warehouse_id") REFERENCES "public"."warehouses"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "stock_lots_ledger" ON "stock_lots" USING btree ("ledger_id");--> statement-breakpoint
CREATE INDEX "stock_lots_item_wh" ON "stock_lots" USING btree ("item_id","warehouse_id","received_on");--> statement-breakpoint
CREATE INDEX "stock_lots_tenant_idx" ON "stock_lots" USING btree ("tenant_id");--> statement-breakpoint
ALTER TABLE stock_lots ENABLE ROW LEVEL SECURITY;
--> statement-breakpoint
CREATE POLICY tenant_isolation ON stock_lots USING (tenant_id = app_tenant()) WITH CHECK (tenant_id = app_tenant());
--> statement-breakpoint
GRANT SELECT, INSERT, UPDATE, DELETE ON stock_lots TO varchasv_app;--> statement-breakpoint
CREATE TABLE "lot_consumptions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"company_id" uuid NOT NULL,
	"item_id" uuid NOT NULL,
	"warehouse_id" uuid NOT NULL,
	"lot_id" uuid,
	"ledger_id" bigint NOT NULL,
	"qty" numeric(18, 4) NOT NULL,
	"cost" numeric(18, 2) NOT NULL,
	"uncosted" boolean DEFAULT false NOT NULL,
	CONSTRAINT "lot_consumptions_qty_positive" CHECK ("qty" > 0)
);
--> statement-breakpoint
ALTER TABLE "lot_consumptions" ADD CONSTRAINT "lot_consumptions_tenant_id_tenants_id_fk" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "lot_consumptions" ADD CONSTRAINT "lot_consumptions_company_id_companies_id_fk" FOREIGN KEY ("company_id") REFERENCES "public"."companies"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "lot_consumptions" ADD CONSTRAINT "lot_consumptions_lot_id_stock_lots_id_fk" FOREIGN KEY ("lot_id") REFERENCES "public"."stock_lots"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "lot_consumptions_ledger" ON "lot_consumptions" USING btree ("ledger_id");--> statement-breakpoint
CREATE INDEX "lot_consumptions_item_wh" ON "lot_consumptions" USING btree ("company_id","item_id","warehouse_id");--> statement-breakpoint
CREATE INDEX "lot_consumptions_tenant_idx" ON "lot_consumptions" USING btree ("tenant_id");--> statement-breakpoint
ALTER TABLE lot_consumptions ENABLE ROW LEVEL SECURITY;
--> statement-breakpoint
CREATE POLICY tenant_isolation ON lot_consumptions USING (tenant_id = app_tenant()) WITH CHECK (tenant_id = app_tenant());
--> statement-breakpoint
GRANT SELECT, INSERT, UPDATE, DELETE ON lot_consumptions TO varchasv_app;--> statement-breakpoint
CREATE TABLE "valuation_policy_log" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"company_id" uuid NOT NULL,
	"from_method" varchar(8) NOT NULL,
	"to_method" varchar(8) NOT NULL,
	"reason" varchar(300) NOT NULL,
	"user_id" uuid,
	"at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "valuation_policy_log" ADD CONSTRAINT "valuation_policy_log_tenant_id_tenants_id_fk" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "valuation_policy_log" ADD CONSTRAINT "valuation_policy_log_company_id_companies_id_fk" FOREIGN KEY ("company_id") REFERENCES "public"."companies"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "valuation_policy_log" ADD CONSTRAINT "valuation_policy_log_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "valuation_policy_log_company" ON "valuation_policy_log" USING btree ("company_id","at");--> statement-breakpoint
CREATE INDEX "valuation_policy_log_tenant_idx" ON "valuation_policy_log" USING btree ("tenant_id");--> statement-breakpoint
ALTER TABLE valuation_policy_log ENABLE ROW LEVEL SECURITY;
--> statement-breakpoint
CREATE POLICY tenant_isolation ON valuation_policy_log USING (tenant_id = app_tenant()) WITH CHECK (tenant_id = app_tenant());
--> statement-breakpoint
GRANT SELECT, INSERT, UPDATE, DELETE ON valuation_policy_log TO varchasv_app;
