-- Abandoned attempts must become visible as uncertain even without any queued work.
CREATE OR REPLACE FUNCTION due_comm_tenants(p_now timestamptz)
  RETURNS TABLE (tenant_id uuid)
  LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
    SELECT DISTINCT o.tenant_id FROM comm_outbox o
    JOIN tenants t ON t.id = o.tenant_id AND t.status = 'active'
    WHERE o.status IN ('queued', 'attempting') AND o.next_attempt_at <= p_now
    LIMIT 200
  $$;
--> statement-breakpoint
REVOKE ALL ON FUNCTION due_comm_tenants(timestamptz) FROM PUBLIC;
--> statement-breakpoint
GRANT EXECUTE ON FUNCTION due_comm_tenants(timestamptz) TO varchasv_app;
