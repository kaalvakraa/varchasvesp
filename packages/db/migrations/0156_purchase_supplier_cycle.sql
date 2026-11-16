ALTER TABLE "purchase_orders" ADD COLUMN "supplier_ref" varchar(40);--> statement-breakpoint
ALTER TABLE "purchase_orders" ADD COLUMN "promised_on" date;--> statement-breakpoint
ALTER TABLE "purchase_orders" ADD COLUMN "confirmed_by" uuid;--> statement-breakpoint
ALTER TABLE "purchase_orders" ADD COLUMN "confirmed_at" timestamp with time zone;--> statement-breakpoint
ALTER TABLE "purchase_orders" ADD COLUMN "quote_id" uuid;--> statement-breakpoint
ALTER TABLE "purchase_orders" ADD CONSTRAINT "purchase_orders_confirmed_by_users_id_fk" FOREIGN KEY ("confirmed_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "purchase_orders" ADD CONSTRAINT "purchase_orders_quote_id_supplier_quotes_id_fk" FOREIGN KEY ("quote_id") REFERENCES "public"."supplier_quotes"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "purchase_bills" ADD COLUMN "match_status" varchar(10) DEFAULT 'unchecked' NOT NULL;--> statement-breakpoint
ALTER TABLE "purchase_bills" ADD COLUMN "payment_hold" boolean DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE "purchase_bills" ADD COLUMN "hold_reason" varchar(200);--> statement-breakpoint
ALTER TABLE "purchase_bills" ADD COLUMN "hold_released_by" uuid;--> statement-breakpoint
ALTER TABLE "purchase_bills" ADD COLUMN "hold_released_at" timestamp with time zone;--> statement-breakpoint
ALTER TABLE "purchase_bills" ADD COLUMN "hold_override_reason" varchar(200);--> statement-breakpoint
ALTER TABLE "purchase_bills" ADD CONSTRAINT "purchase_bills_hold_released_by_users_id_fk" FOREIGN KEY ("hold_released_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "purchase_bills" ADD CONSTRAINT "purchase_bills_match_status_valid" CHECK ("match_status" IN ('unchecked', 'matched', 'exception'));--> statement-breakpoint
ALTER TABLE "goods_receipt_lines" ADD COLUMN "ordered_item_id" uuid;--> statement-breakpoint
ALTER TABLE "goods_receipt_lines" ADD COLUMN "substitute_note" varchar(200);--> statement-breakpoint
ALTER TABLE "goods_receipt_lines" ADD CONSTRAINT "goods_receipt_lines_ordered_item_id_items_id_fk" FOREIGN KEY ("ordered_item_id") REFERENCES "public"."items"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
CREATE TABLE "supplier_profiles" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"company_id" uuid NOT NULL,
	"supplier_id" uuid NOT NULL,
	"lead_days" integer,
	"min_order_value" numeric(18, 2),
	"moq" numeric(18, 4),
	"payment_terms_days" integer,
	"freight_terms" varchar(10),
	"freight_per_unit" numeric(18, 4),
	"default_warehouse_id" uuid,
	"notes" text,
	"updated_by" uuid,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "supplier_profiles_freight_terms_valid" CHECK ("freight_terms" IS NULL OR "freight_terms" IN ('paid', 'to_pay', 'included')),
	CONSTRAINT "supplier_profiles_non_negative" CHECK (coalesce("lead_days", 0) >= 0 AND coalesce("payment_terms_days", 0) >= 0 AND coalesce("min_order_value", 0) >= 0 AND coalesce("moq", 0) >= 0 AND coalesce("freight_per_unit", 0) >= 0)
);
--> statement-breakpoint
ALTER TABLE "supplier_profiles" ADD CONSTRAINT "supplier_profiles_tenant_id_tenants_id_fk" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "supplier_profiles" ADD CONSTRAINT "supplier_profiles_company_id_companies_id_fk" FOREIGN KEY ("company_id") REFERENCES "public"."companies"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "supplier_profiles" ADD CONSTRAINT "supplier_profiles_supplier_id_accounts_id_fk" FOREIGN KEY ("supplier_id") REFERENCES "public"."accounts"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "supplier_profiles" ADD CONSTRAINT "supplier_profiles_default_warehouse_id_warehouses_id_fk" FOREIGN KEY ("default_warehouse_id") REFERENCES "public"."warehouses"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "supplier_profiles" ADD CONSTRAINT "supplier_profiles_updated_by_users_id_fk" FOREIGN KEY ("updated_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "supplier_profiles_supplier" ON "supplier_profiles" USING btree ("company_id","supplier_id");--> statement-breakpoint
CREATE INDEX "supplier_profiles_tenant_idx" ON "supplier_profiles" USING btree ("tenant_id");--> statement-breakpoint
ALTER TABLE supplier_profiles ENABLE ROW LEVEL SECURITY;
--> statement-breakpoint
CREATE POLICY tenant_isolation ON supplier_profiles USING (tenant_id = app_tenant()) WITH CHECK (tenant_id = app_tenant());
--> statement-breakpoint
GRANT SELECT, INSERT, UPDATE, DELETE ON supplier_profiles TO varchasv_app;--> statement-breakpoint
CREATE TABLE "purchase_order_eta_changes" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"order_id" uuid NOT NULL,
	"kind" varchar(10) NOT NULL,
	"old_on" date,
	"new_on" date,
	"reason" varchar(200),
	"by" uuid,
	"at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "purchase_order_eta_changes_kind_valid" CHECK ("kind" IN ('expected', 'confirmed', 'promised'))
);
--> statement-breakpoint
ALTER TABLE "purchase_order_eta_changes" ADD CONSTRAINT "purchase_order_eta_changes_tenant_id_tenants_id_fk" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "purchase_order_eta_changes" ADD CONSTRAINT "purchase_order_eta_changes_order_id_purchase_orders_id_fk" FOREIGN KEY ("order_id") REFERENCES "public"."purchase_orders"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "purchase_order_eta_changes" ADD CONSTRAINT "purchase_order_eta_changes_by_users_id_fk" FOREIGN KEY ("by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "purchase_order_eta_changes_order" ON "purchase_order_eta_changes" USING btree ("order_id");--> statement-breakpoint
CREATE INDEX "purchase_order_eta_changes_tenant_idx" ON "purchase_order_eta_changes" USING btree ("tenant_id");--> statement-breakpoint
ALTER TABLE purchase_order_eta_changes ENABLE ROW LEVEL SECURITY;
--> statement-breakpoint
CREATE POLICY tenant_isolation ON purchase_order_eta_changes USING (tenant_id = app_tenant()) WITH CHECK (tenant_id = app_tenant());
--> statement-breakpoint
GRANT SELECT, INSERT, UPDATE, DELETE ON purchase_order_eta_changes TO varchasv_app;--> statement-breakpoint
CREATE TABLE "purchase_approval_limits" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"company_id" uuid NOT NULL,
	"role_key" varchar(40) NOT NULL,
	"limit_amount" numeric(18, 2) NOT NULL,
	"updated_by" uuid,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "purchase_approval_limits_amount_valid" CHECK ("limit_amount" >= 0)
);
--> statement-breakpoint
ALTER TABLE "purchase_approval_limits" ADD CONSTRAINT "purchase_approval_limits_tenant_id_tenants_id_fk" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "purchase_approval_limits" ADD CONSTRAINT "purchase_approval_limits_company_id_companies_id_fk" FOREIGN KEY ("company_id") REFERENCES "public"."companies"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "purchase_approval_limits" ADD CONSTRAINT "purchase_approval_limits_updated_by_users_id_fk" FOREIGN KEY ("updated_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "purchase_approval_limits_role" ON "purchase_approval_limits" USING btree ("company_id","role_key");--> statement-breakpoint
CREATE INDEX "purchase_approval_limits_tenant_idx" ON "purchase_approval_limits" USING btree ("tenant_id");--> statement-breakpoint
ALTER TABLE purchase_approval_limits ENABLE ROW LEVEL SECURITY;
--> statement-breakpoint
CREATE POLICY tenant_isolation ON purchase_approval_limits USING (tenant_id = app_tenant()) WITH CHECK (tenant_id = app_tenant());
--> statement-breakpoint
GRANT SELECT, INSERT, UPDATE, DELETE ON purchase_approval_limits TO varchasv_app;--> statement-breakpoint
CREATE TABLE "goods_receipt_exceptions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"receipt_id" uuid NOT NULL,
	"line_id" uuid,
	"kind" varchar(12) NOT NULL,
	"item_id" uuid,
	"qty" numeric(18, 4) NOT NULL,
	"note" text,
	"by" uuid,
	"at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "goods_receipt_exceptions_kind_valid" CHECK ("kind" IN ('over', 'substitute', 'not_on_order', 'damaged', 'short')),
	CONSTRAINT "goods_receipt_exceptions_qty_positive" CHECK ("qty" > 0)
);
--> statement-breakpoint
ALTER TABLE "goods_receipt_exceptions" ADD CONSTRAINT "goods_receipt_exceptions_tenant_id_tenants_id_fk" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "goods_receipt_exceptions" ADD CONSTRAINT "goods_receipt_exceptions_receipt_id_goods_receipts_id_fk" FOREIGN KEY ("receipt_id") REFERENCES "public"."goods_receipts"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "goods_receipt_exceptions" ADD CONSTRAINT "goods_receipt_exceptions_line_id_goods_receipt_lines_id_fk" FOREIGN KEY ("line_id") REFERENCES "public"."goods_receipt_lines"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "goods_receipt_exceptions" ADD CONSTRAINT "goods_receipt_exceptions_item_id_items_id_fk" FOREIGN KEY ("item_id") REFERENCES "public"."items"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "goods_receipt_exceptions" ADD CONSTRAINT "goods_receipt_exceptions_by_users_id_fk" FOREIGN KEY ("by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "goods_receipt_exceptions_receipt" ON "goods_receipt_exceptions" USING btree ("receipt_id");--> statement-breakpoint
CREATE INDEX "goods_receipt_exceptions_tenant_idx" ON "goods_receipt_exceptions" USING btree ("tenant_id");--> statement-breakpoint
ALTER TABLE goods_receipt_exceptions ENABLE ROW LEVEL SECURITY;
--> statement-breakpoint
CREATE POLICY tenant_isolation ON goods_receipt_exceptions USING (tenant_id = app_tenant()) WITH CHECK (tenant_id = app_tenant());
--> statement-breakpoint
GRANT SELECT, INSERT, UPDATE, DELETE ON goods_receipt_exceptions TO varchasv_app;--> statement-breakpoint
CREATE TABLE "supplier_claims" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"company_id" uuid NOT NULL,
	"receipt_id" uuid NOT NULL,
	"receipt_line_id" uuid NOT NULL,
	"supplier_id" uuid NOT NULL,
	"kind" varchar(8) NOT NULL,
	"qty" numeric(18, 4) NOT NULL,
	"value" numeric(18, 2) NOT NULL,
	"status" varchar(8) DEFAULT 'open' NOT NULL,
	"owner_id" uuid,
	"deadline" date NOT NULL,
	"debit_note_id" uuid,
	"settled_on" date,
	"note" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "supplier_claims_kind_valid" CHECK ("kind" IN ('short', 'damaged', 'returned')),
	CONSTRAINT "supplier_claims_status_valid" CHECK ("status" IN ('open', 'settled', 'waived')),
	CONSTRAINT "supplier_claims_qty_positive" CHECK ("qty" > 0)
);
--> statement-breakpoint
ALTER TABLE "supplier_claims" ADD CONSTRAINT "supplier_claims_tenant_id_tenants_id_fk" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "supplier_claims" ADD CONSTRAINT "supplier_claims_company_id_companies_id_fk" FOREIGN KEY ("company_id") REFERENCES "public"."companies"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "supplier_claims" ADD CONSTRAINT "supplier_claims_receipt_id_goods_receipts_id_fk" FOREIGN KEY ("receipt_id") REFERENCES "public"."goods_receipts"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "supplier_claims" ADD CONSTRAINT "supplier_claims_receipt_line_id_goods_receipt_lines_id_fk" FOREIGN KEY ("receipt_line_id") REFERENCES "public"."goods_receipt_lines"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "supplier_claims" ADD CONSTRAINT "supplier_claims_supplier_id_accounts_id_fk" FOREIGN KEY ("supplier_id") REFERENCES "public"."accounts"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "supplier_claims" ADD CONSTRAINT "supplier_claims_owner_id_users_id_fk" FOREIGN KEY ("owner_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "supplier_claims" ADD CONSTRAINT "supplier_claims_debit_note_id_purchase_returns_id_fk" FOREIGN KEY ("debit_note_id") REFERENCES "public"."purchase_returns"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "supplier_claims_line_kind" ON "supplier_claims" USING btree ("receipt_line_id","kind");--> statement-breakpoint
CREATE INDEX "supplier_claims_supplier" ON "supplier_claims" USING btree ("company_id","supplier_id","status");--> statement-breakpoint
CREATE INDEX "supplier_claims_tenant_idx" ON "supplier_claims" USING btree ("tenant_id");--> statement-breakpoint
ALTER TABLE supplier_claims ENABLE ROW LEVEL SECURITY;
--> statement-breakpoint
CREATE POLICY tenant_isolation ON supplier_claims USING (tenant_id = app_tenant()) WITH CHECK (tenant_id = app_tenant());
--> statement-breakpoint
GRANT SELECT, INSERT, UPDATE, DELETE ON supplier_claims TO varchasv_app;
--> statement-breakpoint
INSERT INTO supplier_claims (tenant_id, company_id, receipt_id, receipt_line_id, supplier_id, kind, qty, value, deadline, owner_id, note)
SELECT r.tenant_id, r.company_id, r.id, l.id, r.supplier_id, 'short', l.short_qty, round(l.short_qty * l.rate, 2), r.date + 15, r.created_by, 'From an earlier receipt, value before GST'
FROM goods_receipt_lines l JOIN goods_receipts r ON r.id = l.receipt_id WHERE r.status <> 'cancelled' AND l.short_qty > 0;
--> statement-breakpoint
INSERT INTO supplier_claims (tenant_id, company_id, receipt_id, receipt_line_id, supplier_id, kind, qty, value, deadline, owner_id, note)
SELECT r.tenant_id, r.company_id, r.id, l.id, r.supplier_id, 'damaged', l.damaged_qty, round(l.damaged_qty * l.rate, 2), r.date + 15, r.created_by, 'From an earlier receipt, value before GST'
FROM goods_receipt_lines l JOIN goods_receipts r ON r.id = l.receipt_id WHERE r.status <> 'cancelled' AND l.damaged_qty > 0;
