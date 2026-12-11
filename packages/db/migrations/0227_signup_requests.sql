-- DEV-019, owner decision of 8 Dec 2026: sign-up must answer the same whether or not the address already has an account.
-- A sign-up now waits here until the link mailed to the address is opened; only then are the user and the business made
-- (routes/auth.ts). The password is kept hashed, never in clear. The token is kept as its SHA-256, like a reset link.
CREATE TABLE "signup_requests" (
	"token_hash" char(64) PRIMARY KEY NOT NULL,
	"email" text NOT NULL,
	"password_hash" text NOT NULL,
	"details" jsonb NOT NULL,
	"expires_at" timestamp with time zone NOT NULL,
	"used_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE INDEX "signup_requests_email" ON "signup_requests" USING btree ("email");--> statement-breakpoint
-- Belongs to no business, like password_resets (0206): every path that touches it runs signed out. Inside a tenant the
-- table is simply not there.
ALTER TABLE signup_requests ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
CREATE POLICY no_tenant_signups ON signup_requests USING (app_tenant() IS NULL) WITH CHECK (app_tenant() IS NULL);--> statement-breakpoint
GRANT SELECT, INSERT, UPDATE ON signup_requests TO varchasv_app;--> statement-breakpoint
REVOKE DELETE, TRUNCATE ON signup_requests FROM varchasv_app;--> statement-breakpoint

-- V-11 follow-up to 0224: the schema's default privileges (0001) also gave the app role UPDATE and DELETE on the two sync
-- tables. What was applied under a sync id, and a quarantined replay, are records: the app only ever adds them.
REVOKE UPDATE, DELETE, TRUNCATE ON sync_applied, sync_quarantine FROM varchasv_app;
