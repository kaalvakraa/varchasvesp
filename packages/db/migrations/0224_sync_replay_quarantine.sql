-- V-11 / DEV-001, owner decision of 8 Dec 2026. A device pushes documents it made offline under ids it chose itself (the
-- "sync id"). A second push of the same id is either a retry (same content) or the document changed on the device after it
-- was first sent (different content). The first must get the original answer back; the second must be refused (409),
-- never silently answered "ok", and kept for someone to review. A correction is always a new document.
--
-- sync_applied: what was applied under each sync id, the hash of the content it was applied with, and the answer given.
-- Written in the same transaction as the document, never changed afterwards.
CREATE TABLE "sync_applied" (
	"tenant_id" uuid NOT NULL,
	"kind" varchar(40) NOT NULL,
	"sync_id" uuid NOT NULL,
	"company_id" uuid,
	"device_id" uuid,
	"op_id" varchar(64),
	"payload_hash" char(64) NOT NULL,
	"result" jsonb,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "sync_applied_pk" PRIMARY KEY ("tenant_id", "kind", "sync_id")
);
--> statement-breakpoint
ALTER TABLE "sync_applied" ADD CONSTRAINT "sync_applied_tenant_id_tenants_id_fk" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "sync_applied" ADD CONSTRAINT "sync_applied_company_id_companies_id_fk" FOREIGN KEY ("company_id") REFERENCES "public"."companies"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "sync_applied" ADD CONSTRAINT "sync_applied_device_id_devices_id_fk" FOREIGN KEY ("device_id") REFERENCES "public"."devices"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE sync_applied ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
CREATE POLICY tenant_isolation ON sync_applied USING (tenant_id = app_tenant()) WITH CHECK (tenant_id = app_tenant());--> statement-breakpoint
GRANT SELECT, INSERT ON sync_applied TO varchasv_app;--> statement-breakpoint

-- sync_quarantine: a replay whose content differs from what was applied under that id. Kept once per distinct content,
-- with the device that sent it, both hashes and the content itself, for an admin to review (GET /sync/quarantine).
-- Append-only for the app role.
CREATE TABLE "sync_quarantine" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"company_id" uuid,
	"device_id" uuid NOT NULL,
	"op_id" varchar(64),
	"kind" varchar(40) NOT NULL,
	"sync_id" uuid NOT NULL,
	"original_hash" char(64) NOT NULL,
	"replay_hash" char(64) NOT NULL,
	"payload" jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "sync_quarantine" ADD CONSTRAINT "sync_quarantine_tenant_id_tenants_id_fk" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "sync_quarantine" ADD CONSTRAINT "sync_quarantine_company_id_companies_id_fk" FOREIGN KEY ("company_id") REFERENCES "public"."companies"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "sync_quarantine" ADD CONSTRAINT "sync_quarantine_device_id_devices_id_fk" FOREIGN KEY ("device_id") REFERENCES "public"."devices"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "sync_quarantine_once" ON "sync_quarantine" USING btree ("tenant_id","kind","sync_id","replay_hash");--> statement-breakpoint
CREATE INDEX "sync_quarantine_recent" ON "sync_quarantine" USING btree ("tenant_id","created_at");--> statement-breakpoint
ALTER TABLE sync_quarantine ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
CREATE POLICY tenant_isolation ON sync_quarantine USING (tenant_id = app_tenant()) WITH CHECK (tenant_id = app_tenant());--> statement-breakpoint
GRANT SELECT, INSERT ON sync_quarantine TO varchasv_app;
