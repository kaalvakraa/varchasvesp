-- Slice 9: GST on freight and transporter rate cards, per-person approval limits, supplier-facing RFQ answer links, lot links for returns.
CREATE TABLE "transporter_rate_cards" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"company_id" uuid NOT NULL,
	"transporter" varchar(80) NOT NULL,
	"zone" varchar(120),
	"basis" varchar(8) NOT NULL,
	"min_qty" numeric(12, 3) DEFAULT '0' NOT NULL,
	"max_qty" numeric(12, 3),
	"rate" numeric(18, 4) NOT NULL,
	"min_charge" numeric(18, 2) DEFAULT '0' NOT NULL,
	"gst_rate" numeric(5, 2) DEFAULT '0' NOT NULL,
	"valid_from" date,
	"valid_to" date,
	"archived" boolean DEFAULT false NOT NULL,
	"note" varchar(200),
	"created_by" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "transporter_rate_cards_basis_valid" CHECK ("basis" IN ('kg', 'carton', 'flat')),
	CONSTRAINT "transporter_rate_cards_non_negative" CHECK ("min_qty" >= 0 AND coalesce("max_qty", 0) >= 0 AND "rate" >= 0 AND "min_charge" >= 0 AND "gst_rate" >= 0 AND "gst_rate" <= 40),
	CONSTRAINT "transporter_rate_cards_band_valid" CHECK ("max_qty" IS NULL OR "max_qty" > "min_qty"),
	CONSTRAINT "transporter_rate_cards_dates_valid" CHECK ("valid_to" IS NULL OR "valid_from" IS NULL OR "valid_to" >= "valid_from")
);
--> statement-breakpoint
ALTER TABLE "transporter_rate_cards" ADD CONSTRAINT "transporter_rate_cards_tenant_id_tenants_id_fk" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "transporter_rate_cards" ADD CONSTRAINT "transporter_rate_cards_company_id_companies_id_fk" FOREIGN KEY ("company_id") REFERENCES "public"."companies"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "transporter_rate_cards" ADD CONSTRAINT "transporter_rate_cards_created_by_users_id_fk" FOREIGN KEY ("created_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "transporter_rate_cards_lookup" ON "transporter_rate_cards" USING btree ("company_id", lower("transporter"));--> statement-breakpoint
CREATE INDEX "transporter_rate_cards_tenant_idx" ON "transporter_rate_cards" USING btree ("tenant_id");--> statement-breakpoint
ALTER TABLE transporter_rate_cards ENABLE ROW LEVEL SECURITY;
--> statement-breakpoint
CREATE POLICY tenant_isolation ON transporter_rate_cards USING (tenant_id = app_tenant()) WITH CHECK (tenant_id = app_tenant());
--> statement-breakpoint
GRANT SELECT, INSERT, UPDATE, DELETE ON transporter_rate_cards TO varchasv_app;
--> statement-breakpoint
-- Freight on an LR: the GST charged on it, the state it is supplied from (decides CGST+SGST or IGST), the tax booked with it, and the rate card it was suggested from.
ALTER TABLE "lr_entries" ADD COLUMN "freight_gst_rate" numeric(5, 2) DEFAULT '0' NOT NULL;--> statement-breakpoint
ALTER TABLE "lr_entries" ADD COLUMN "freight_state_code" char(2);--> statement-breakpoint
ALTER TABLE "lr_entries" ADD COLUMN "freight_tax" numeric(18, 2) DEFAULT '0' NOT NULL;--> statement-breakpoint
ALTER TABLE "lr_entries" ADD COLUMN "rate_card_id" uuid;--> statement-breakpoint
ALTER TABLE "lr_entries" ADD CONSTRAINT "lr_entries_rate_card_id_fk" FOREIGN KEY ("rate_card_id") REFERENCES "public"."transporter_rate_cards"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "lr_entries" ADD CONSTRAINT "lr_entries_freight_gst_valid" CHECK ("freight_gst_rate" >= 0 AND "freight_gst_rate" <= 40 AND "freight_tax" >= 0);--> statement-breakpoint
-- A limit set for one person overrides the limit of their role.
CREATE TABLE "purchase_user_approval_limits" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"company_id" uuid NOT NULL,
	"user_id" uuid NOT NULL,
	"limit_amount" numeric(18, 2) NOT NULL,
	"updated_by" uuid,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "purchase_user_approval_limits_non_negative" CHECK ("limit_amount" >= 0)
);
--> statement-breakpoint
ALTER TABLE "purchase_user_approval_limits" ADD CONSTRAINT "purchase_user_approval_limits_tenant_id_tenants_id_fk" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "purchase_user_approval_limits" ADD CONSTRAINT "purchase_user_approval_limits_company_id_companies_id_fk" FOREIGN KEY ("company_id") REFERENCES "public"."companies"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "purchase_user_approval_limits" ADD CONSTRAINT "purchase_user_approval_limits_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "purchase_user_approval_limits" ADD CONSTRAINT "purchase_user_approval_limits_updated_by_users_id_fk" FOREIGN KEY ("updated_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "purchase_user_approval_limits_user" ON "purchase_user_approval_limits" USING btree ("company_id", "user_id");--> statement-breakpoint
CREATE INDEX "purchase_user_approval_limits_tenant_idx" ON "purchase_user_approval_limits" USING btree ("tenant_id");--> statement-breakpoint
ALTER TABLE purchase_user_approval_limits ENABLE ROW LEVEL SECURITY;
--> statement-breakpoint
CREATE POLICY tenant_isolation ON purchase_user_approval_limits USING (tenant_id = app_tenant()) WITH CHECK (tenant_id = app_tenant());
--> statement-breakpoint
GRANT SELECT, INSERT, UPDATE, DELETE ON purchase_user_approval_limits TO varchasv_app;
--> statement-breakpoint
-- A supplier's own link to answer a request for quotation: one link per supplier, expiring, used once.
CREATE TABLE "rfq_invites" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"rfq_id" uuid NOT NULL,
	"supplier_id" uuid NOT NULL,
	"token_hash" text NOT NULL,
	"expires_at" timestamp with time zone NOT NULL,
	"used_at" timestamp with time zone,
	"opened_at" timestamp with time zone,
	"created_by" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "rfq_invites" ADD CONSTRAINT "rfq_invites_tenant_id_tenants_id_fk" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "rfq_invites" ADD CONSTRAINT "rfq_invites_rfq_id_rfqs_id_fk" FOREIGN KEY ("rfq_id") REFERENCES "public"."rfqs"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "rfq_invites" ADD CONSTRAINT "rfq_invites_supplier_id_accounts_id_fk" FOREIGN KEY ("supplier_id") REFERENCES "public"."accounts"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "rfq_invites" ADD CONSTRAINT "rfq_invites_created_by_users_id_fk" FOREIGN KEY ("created_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "rfq_invites_token" ON "rfq_invites" USING btree ("token_hash");--> statement-breakpoint
CREATE UNIQUE INDEX "rfq_invites_unique" ON "rfq_invites" USING btree ("rfq_id", "supplier_id");--> statement-breakpoint
CREATE INDEX "rfq_invites_tenant_idx" ON "rfq_invites" USING btree ("tenant_id");--> statement-breakpoint
ALTER TABLE rfq_invites ENABLE ROW LEVEL SECURITY;
--> statement-breakpoint
CREATE POLICY tenant_isolation ON rfq_invites USING (tenant_id = app_tenant()) WITH CHECK (tenant_id = app_tenant());
--> statement-breakpoint
GRANT SELECT, INSERT, UPDATE, DELETE ON rfq_invites TO varchasv_app;
--> statement-breakpoint
-- The link opens without signing in: this only says which business, request and supplier a live token belongs to; everything else is read inside that business's context.
CREATE OR REPLACE FUNCTION rfq_invite_by_token(p_hash text)
  RETURNS TABLE (tenant_id uuid, invite_id uuid, rfq_id uuid, supplier_id uuid, used_at timestamptz)
  LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
    SELECT i.tenant_id, i.id, i.rfq_id, i.supplier_id, i.used_at FROM rfq_invites i
    JOIN tenants t ON t.id = i.tenant_id AND t.status = 'active'
    WHERE i.token_hash = p_hash AND i.expires_at > now()
  $$;--> statement-breakpoint
REVOKE ALL ON FUNCTION rfq_invite_by_token(text) FROM PUBLIC;--> statement-breakpoint
GRANT EXECUTE ON FUNCTION rfq_invite_by_token(text) TO varchasv_app;--> statement-breakpoint
ALTER TABLE "rfq_responses" ADD COLUMN "source" varchar(6) DEFAULT 'buyer' NOT NULL;--> statement-breakpoint
ALTER TABLE "rfq_responses" ADD CONSTRAINT "rfq_responses_source_valid" CHECK ("source" IN ('buyer', 'online'));--> statement-breakpoint
-- A return's lot points back at the lot its goods were sold from (by the stock ledger row that made that lot).
ALTER TABLE "stock_lots" ADD COLUMN "origin_ledger_id" bigint;--> statement-breakpoint
ALTER TABLE "stock_lots" ADD COLUMN "origin_note" varchar(80);
