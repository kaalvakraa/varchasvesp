-- CS-007: backups go to an object-locked bucket. Each run records where the copy went, the object's key, and the
-- retention class it was locked under (daily 35 days, monthly 12 months, yearly 8 years) with the lock's end.
ALTER TABLE "backup_runs" ADD COLUMN IF NOT EXISTS "storage" varchar(8);
--> statement-breakpoint
ALTER TABLE "backup_runs" ADD COLUMN IF NOT EXISTS "object_key" text;
--> statement-breakpoint
ALTER TABLE "backup_runs" ADD COLUMN IF NOT EXISTS "retention_class" varchar(8);
--> statement-breakpoint
ALTER TABLE "backup_runs" ADD COLUMN IF NOT EXISTS "retain_until" timestamp with time zone;
--> statement-breakpoint

-- CS-017: the daily anchor reads every business's newest sealed entry in one statement (one transaction per business
-- does not scale to thousands of businesses). It returns only positions, hashes and MACs, never what an entry says.
-- Uses audit_log_tenant_chain (tenant_id, chain_seq) from 0051.
CREATE OR REPLACE FUNCTION audit_chain_heads()
  RETURNS TABLE (tenant_id uuid, seq bigint, hash text, mac text, at timestamptz)
  LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
    SELECT t.id, h.chain_seq, h.hash::text, h.seal_mac::text, h.at
    FROM tenants t
    CROSS JOIN LATERAL (
      SELECT a.chain_seq, a.hash, a.seal_mac, a.at FROM audit_log a
      WHERE a.tenant_id = t.id AND a.chain_seq IS NOT NULL
      ORDER BY a.chain_seq DESC LIMIT 1
    ) h
    WHERE t.status = 'active'
  $$;
--> statement-breakpoint
REVOKE ALL ON FUNCTION audit_chain_heads() FROM PUBLIC;
--> statement-breakpoint
GRANT EXECUTE ON FUNCTION audit_chain_heads() TO varchasv_app;
