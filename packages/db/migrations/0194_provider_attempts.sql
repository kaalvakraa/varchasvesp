CREATE TABLE provider_attempts (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), tenant_id uuid NOT NULL REFERENCES tenants(id),
 provider varchar(100) NOT NULL, operation varchar(100) NOT NULL, resource_hash varchar(64) NOT NULL,
 payload_hash varchar(64) NOT NULL, resource jsonb, status varchar(12) NOT NULL CHECK(status IN ('attempting','accepted','rejected','uncertain')),
 result_enc text, error_code varchar(100), created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now(),
 UNIQUE(tenant_id,provider,operation,resource_hash,payload_hash)
);
CREATE INDEX provider_attempts_review ON provider_attempts(tenant_id,status,updated_at);
ALTER TABLE provider_attempts ENABLE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON provider_attempts USING(tenant_id=app_tenant()) WITH CHECK(tenant_id=app_tenant());
GRANT SELECT,INSERT,UPDATE ON provider_attempts TO varchasv_app;
