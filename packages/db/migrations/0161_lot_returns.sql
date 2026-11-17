-- What a return put back into which lot (a POS return goes back into the lots its goods were sold from).
CREATE TABLE "lot_returns" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"company_id" uuid NOT NULL,
	"item_id" uuid NOT NULL,
	"warehouse_id" uuid NOT NULL,
	"lot_id" uuid NOT NULL,
	"return_ledger_id" bigint NOT NULL,
	"qty" numeric(18, 4) NOT NULL,
	"cost" numeric(18, 2) NOT NULL,
	CONSTRAINT "lot_returns_qty_positive" CHECK ("qty" > 0)
);
--> statement-breakpoint
ALTER TABLE "lot_returns" ADD CONSTRAINT "lot_returns_tenant_id_tenants_id_fk" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "lot_returns" ADD CONSTRAINT "lot_returns_company_id_companies_id_fk" FOREIGN KEY ("company_id") REFERENCES "public"."companies"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "lot_returns" ADD CONSTRAINT "lot_returns_lot_id_stock_lots_id_fk" FOREIGN KEY ("lot_id") REFERENCES "public"."stock_lots"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "lot_returns_lot" ON "lot_returns" USING btree ("lot_id");--> statement-breakpoint
CREATE INDEX "lot_returns_tenant_idx" ON "lot_returns" USING btree ("tenant_id");--> statement-breakpoint
ALTER TABLE lot_returns ENABLE ROW LEVEL SECURITY;
--> statement-breakpoint
CREATE POLICY tenant_isolation ON lot_returns USING (tenant_id = app_tenant()) WITH CHECK (tenant_id = app_tenant());
--> statement-breakpoint
GRANT SELECT, INSERT, UPDATE, DELETE ON lot_returns TO varchasv_app;
