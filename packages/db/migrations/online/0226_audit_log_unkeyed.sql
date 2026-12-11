-- CS-017: the scheduler looks for audit entries still to be sealed or keyed (tenants_with_unsealed_audit, migration 0226).
-- Once every business is keyed, only the newest few entries per business match, so this index stays small.
CREATE INDEX CONCURRENTLY IF NOT EXISTS "audit_log_unkeyed" ON "audit_log" USING btree ("tenant_id") WHERE "seal_mac" IS NULL;
