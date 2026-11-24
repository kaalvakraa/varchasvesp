-- Signed callbacks can precede the send response. Keep their evidence even when
-- the provider id has not yet been bound to a tenant's outbox row.
CREATE TABLE comm_receipt_inbox (
  provider_id text PRIMARY KEY,
  status text NOT NULL CHECK (status IN ('delivered', 'failed')),
  error text,
  received_at timestamptz NOT NULL DEFAULT now()
);
--> statement-breakpoint
REVOKE ALL ON comm_receipt_inbox FROM PUBLIC, varchasv_app;
--> statement-breakpoint
CREATE FUNCTION retain_comm_receipt(p_id text, p_status text, p_error text) RETURNS void
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  PERFORM pg_advisory_xact_lock(hashtextextended('comm-receipt:' || p_id, 0));
  INSERT INTO comm_receipt_inbox(provider_id, status, error)
  VALUES (p_id, p_status, left(p_error, 200))
  ON CONFLICT (provider_id) DO UPDATE SET
    status = CASE WHEN comm_receipt_inbox.status = 'delivered' THEN 'delivered' ELSE excluded.status END,
    error = CASE WHEN comm_receipt_inbox.status = 'delivered' OR excluded.status = 'delivered' THEN NULL ELSE excluded.error END;
END $$;
--> statement-breakpoint
CREATE FUNCTION reconcile_comm_receipt(p_id text) RETURNS text
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE applied text;
BEGIN
  PERFORM pg_advisory_xact_lock(hashtextextended('comm-receipt:' || p_id, 0));
  UPDATE comm_outbox o SET status = r.status,
    delivered_at = CASE WHEN r.status = 'delivered' THEN coalesce(o.delivered_at, r.received_at) ELSE o.delivered_at END,
    error = CASE WHEN r.status = 'delivered' THEN NULL ELSE coalesce(r.error, 'provider_failed') END
  FROM comm_receipt_inbox r
  WHERE r.provider_id = p_id AND o.provider_id = p_id AND o.tenant_id = app_tenant()
    AND (o.status IN ('sent', 'uncertain') OR (r.status = 'delivered' AND o.status IN ('failed', 'delivered')))
  RETURNING o.status INTO applied;
  RETURN applied;
END $$;
--> statement-breakpoint
REVOKE ALL ON FUNCTION retain_comm_receipt(text,text,text), reconcile_comm_receipt(text) FROM PUBLIC;
--> statement-breakpoint
GRANT EXECUTE ON FUNCTION retain_comm_receipt(text,text,text), reconcile_comm_receipt(text) TO varchasv_app;
