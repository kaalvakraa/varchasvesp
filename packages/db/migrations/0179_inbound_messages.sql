ALTER TABLE "comm_settings" ADD COLUMN "whatsapp_phone_id" varchar(40);--> statement-breakpoint
ALTER TABLE "comm_settings" ADD COLUMN "auto_reply_availability" boolean DEFAULT false NOT NULL;--> statement-breakpoint
CREATE UNIQUE INDEX "comm_settings_whatsapp_phone_id" ON "comm_settings" USING btree ("whatsapp_phone_id") WHERE "whatsapp_phone_id" IS NOT NULL;--> statement-breakpoint
CREATE TABLE "comm_inbound" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"company_id" uuid NOT NULL,
	"channel" varchar(10) DEFAULT 'whatsapp' NOT NULL,
	"provider_id" varchar(120) NOT NULL,
	"from_contact" varchar(120) NOT NULL,
	"account_id" uuid,
	"kind" varchar(10) DEFAULT 'text' NOT NULL,
	"body" text,
	"media_id" varchar(200),
	"intent" varchar(12) DEFAULT 'other' NOT NULL,
	"parsed" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"status" varchar(8) DEFAULT 'new' NOT NULL,
	"received_at" timestamp with time zone DEFAULT now() NOT NULL,
	"handled_by" uuid,
	"handled_at" timestamp with time zone,
	"reply_outbox_id" uuid,
	"note" varchar(300),
	CONSTRAINT "comm_inbound_status_valid" CHECK ("status" IN ('new', 'replied', 'ordered', 'ignored')),
	CONSTRAINT "comm_inbound_kind_valid" CHECK ("kind" IN ('text', 'audio', 'image', 'document', 'other'))
);
--> statement-breakpoint
ALTER TABLE "comm_inbound" ADD CONSTRAINT "comm_inbound_tenant_id_tenants_id_fk" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "comm_inbound" ADD CONSTRAINT "comm_inbound_company_id_companies_id_fk" FOREIGN KEY ("company_id") REFERENCES "public"."companies"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "comm_inbound" ADD CONSTRAINT "comm_inbound_account_id_accounts_id_fk" FOREIGN KEY ("account_id") REFERENCES "public"."accounts"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "comm_inbound" ADD CONSTRAINT "comm_inbound_handled_by_users_id_fk" FOREIGN KEY ("handled_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "comm_inbound" ADD CONSTRAINT "comm_inbound_reply_outbox_id_comm_outbox_id_fk" FOREIGN KEY ("reply_outbox_id") REFERENCES "public"."comm_outbox"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "comm_inbound_provider" ON "comm_inbound" USING btree ("company_id","provider_id");--> statement-breakpoint
CREATE INDEX "comm_inbound_status" ON "comm_inbound" USING btree ("company_id","status","received_at");--> statement-breakpoint
CREATE INDEX "comm_inbound_tenant_idx" ON "comm_inbound" USING btree ("tenant_id");--> statement-breakpoint
ALTER TABLE comm_inbound ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
CREATE POLICY tenant_isolation ON comm_inbound USING (tenant_id = app_tenant()) WITH CHECK (tenant_id = app_tenant());--> statement-breakpoint
GRANT SELECT, INSERT, UPDATE, DELETE ON comm_inbound TO varchasv_app;--> statement-breakpoint
-- An inbound WhatsApp message arrives with no login, addressed to the business's own number. This says which business owns that number (the id the
-- provider calls it) and returns only the tenant id.
CREATE OR REPLACE FUNCTION comm_tenant_by_phone_id(p_id text) RETURNS uuid
  LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT tenant_id FROM comm_settings WHERE whatsapp_phone_id = p_id LIMIT 1
$$;
--> statement-breakpoint
REVOKE ALL ON FUNCTION comm_tenant_by_phone_id(text) FROM PUBLIC;--> statement-breakpoint
GRANT EXECUTE ON FUNCTION comm_tenant_by_phone_id(text) TO varchasv_app;
