-- CS-008 / CS-009 (DPDP Act 2023). Owner decision, 8 Dec 2026: store each consent with a timestamp and the version of
-- the notice it was given against, check opt-outs on every send, and keep a record of personal-data breaches.
--
-- Consent evidence. All new columns are nullable or carry a constant default, so no existing row is rewritten.
-- categories_set says the person (or staff for them) made an explicit choice of message categories on this channel;
-- only then does a missing category block a message on SMS, email or WhatsApp. A row that only carries an opt-out
-- or a marketing yes keeps today's behaviour for ordinary bill and order messages.
-- captured_by is a plain uuid (no foreign key): it is evidence of who recorded the consent and must survive the user.
ALTER TABLE comm_consents ADD COLUMN notice_version varchar(40);
--> statement-breakpoint
ALTER TABLE comm_consents ADD COLUMN consented_at timestamptz;
--> statement-breakpoint
ALTER TABLE comm_consents ADD COLUMN captured_by uuid;
--> statement-breakpoint
ALTER TABLE comm_consents ADD COLUMN categories_set boolean NOT NULL DEFAULT false;
--> statement-breakpoint
ALTER TABLE comm_whatsapp_party_consents ADD COLUMN notice_version varchar(40);
--> statement-breakpoint
ALTER TABLE comm_whatsapp_party_consents ADD COLUMN consented_at timestamptz;
--> statement-breakpoint
ALTER TABLE comm_whatsapp_party_consents ADD COLUMN captured_by uuid;
--> statement-breakpoint
-- The breach register (docs/dpdp-breach-process.md). A record is never deleted: the app role has no DELETE.
CREATE TABLE personal_data_breaches (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id uuid NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  company_id uuid NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  detected_at timestamptz NOT NULL,
  description text NOT NULL,
  affected_categories text[] NOT NULL DEFAULT '{}',
  affected_count integer,
  reported_to_board_at timestamptz,
  principals_notified_at timestamptz,
  recorded_by uuid,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT personal_data_breaches_count CHECK (affected_count IS NULL OR affected_count >= 0)
);
--> statement-breakpoint
CREATE INDEX personal_data_breaches_company_idx ON personal_data_breaches (company_id, detected_at);
--> statement-breakpoint
CREATE INDEX personal_data_breaches_tenant_idx ON personal_data_breaches (tenant_id);
--> statement-breakpoint
ALTER TABLE personal_data_breaches ENABLE ROW LEVEL SECURITY;
--> statement-breakpoint
CREATE POLICY tenant_isolation ON personal_data_breaches USING (tenant_id = app_tenant()) WITH CHECK (tenant_id = app_tenant());
--> statement-breakpoint
GRANT SELECT, INSERT, UPDATE ON personal_data_breaches TO varchasv_app;
