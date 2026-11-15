ALTER TABLE "purchase_orders" ADD COLUMN "confirmed_on" date;--> statement-breakpoint
CREATE TABLE "order_line_promises" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"company_id" uuid NOT NULL,
	"order_line_id" uuid NOT NULL,
	"promised_on" date NOT NULL,
	"source" varchar(8) NOT NULL,
	"po_line_id" uuid,
	"qty" numeric(18, 4) NOT NULL,
	"note" text,
	"by" uuid,
	"at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "order_line_promises_source_valid" CHECK ("source" IN ('stock', 'po', 'manual')),
	CONSTRAINT "order_line_promises_qty_positive" CHECK ("qty" > 0)
);
--> statement-breakpoint
ALTER TABLE "order_line_promises" ADD CONSTRAINT "order_line_promises_tenant_id_tenants_id_fk" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "order_line_promises" ADD CONSTRAINT "order_line_promises_company_id_companies_id_fk" FOREIGN KEY ("company_id") REFERENCES "public"."companies"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "order_line_promises" ADD CONSTRAINT "order_line_promises_order_line_id_sales_order_lines_id_fk" FOREIGN KEY ("order_line_id") REFERENCES "public"."sales_order_lines"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "order_line_promises" ADD CONSTRAINT "order_line_promises_po_line_id_purchase_order_lines_id_fk" FOREIGN KEY ("po_line_id") REFERENCES "public"."purchase_order_lines"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "order_line_promises" ADD CONSTRAINT "order_line_promises_by_users_id_fk" FOREIGN KEY ("by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "order_line_promises_line" ON "order_line_promises" USING btree ("order_line_id");--> statement-breakpoint
CREATE INDEX "order_line_promises_tenant_idx" ON "order_line_promises" USING btree ("tenant_id");--> statement-breakpoint
ALTER TABLE order_line_promises ENABLE ROW LEVEL SECURITY;
--> statement-breakpoint
CREATE POLICY tenant_isolation ON order_line_promises USING (tenant_id = app_tenant()) WITH CHECK (tenant_id = app_tenant());
--> statement-breakpoint
GRANT SELECT, INSERT, UPDATE, DELETE ON order_line_promises TO varchasv_app;--> statement-breakpoint
CREATE TABLE "promises" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"company_id" uuid NOT NULL,
	"customer_id" uuid NOT NULL,
	"order_id" uuid,
	"channel" varchar(10) NOT NULL,
	"promised_on" date,
	"text" text NOT NULL,
	"status" varchar(6) DEFAULT 'open' NOT NULL,
	"by" uuid,
	"at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "promises_channel_valid" CHECK ("channel" IN ('whatsapp', 'phone', 'visit', 'other')),
	CONSTRAINT "promises_status_valid" CHECK ("status" IN ('open', 'kept', 'broken'))
);
--> statement-breakpoint
ALTER TABLE "promises" ADD CONSTRAINT "promises_tenant_id_tenants_id_fk" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "promises" ADD CONSTRAINT "promises_company_id_companies_id_fk" FOREIGN KEY ("company_id") REFERENCES "public"."companies"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "promises" ADD CONSTRAINT "promises_customer_id_accounts_id_fk" FOREIGN KEY ("customer_id") REFERENCES "public"."accounts"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "promises" ADD CONSTRAINT "promises_order_id_sales_orders_id_fk" FOREIGN KEY ("order_id") REFERENCES "public"."sales_orders"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "promises" ADD CONSTRAINT "promises_by_users_id_fk" FOREIGN KEY ("by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "promises_customer" ON "promises" USING btree ("customer_id","at");--> statement-breakpoint
CREATE INDEX "promises_order" ON "promises" USING btree ("order_id");--> statement-breakpoint
CREATE INDEX "promises_tenant_idx" ON "promises" USING btree ("tenant_id");--> statement-breakpoint
ALTER TABLE promises ENABLE ROW LEVEL SECURITY;
--> statement-breakpoint
CREATE POLICY tenant_isolation ON promises USING (tenant_id = app_tenant()) WITH CHECK (tenant_id = app_tenant());
--> statement-breakpoint
GRANT SELECT, INSERT, UPDATE, DELETE ON promises TO varchasv_app;--> statement-breakpoint
-- The scheduler runs outside any business: it may only learn which businesses have a stock hold that has lapsed.
CREATE OR REPLACE FUNCTION tenants_with_lapsed_holds(p_today date)
  RETURNS TABLE (tenant_id uuid)
  LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
    SELECT DISTINCT r.tenant_id FROM stock_reservations r
    JOIN tenants t ON t.id = r.tenant_id AND t.status = 'active'
    WHERE NOT r.released AND r.hold_until IS NOT NULL AND r.hold_until < p_today
    LIMIT 200
  $$;--> statement-breakpoint
REVOKE ALL ON FUNCTION tenants_with_lapsed_holds(date) FROM PUBLIC;--> statement-breakpoint
GRANT EXECUTE ON FUNCTION tenants_with_lapsed_holds(date) TO varchasv_app;
