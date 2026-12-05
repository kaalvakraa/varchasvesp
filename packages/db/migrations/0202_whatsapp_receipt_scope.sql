ALTER TABLE comm_outbox
  ADD COLUMN provider_sender_id varchar(40),
  ADD COLUMN read_at timestamptz,
  ADD COLUMN receipt_source varchar(12);
--> statement-breakpoint
CREATE UNIQUE INDEX comm_outbox_whatsapp_receipt_idx ON comm_outbox (tenant_id, provider_sender_id, provider_id)
  WHERE channel = 'whatsapp' AND provider_sender_id IS NOT NULL AND provider_id IS NOT NULL;
--> statement-breakpoint
CREATE TABLE comm_whatsapp_receipts (
  tenant_id uuid NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  sender_id varchar(40) NOT NULL,
  provider_id varchar(120) NOT NULL,
  status varchar(10) NOT NULL CHECK (status IN ('sent', 'delivered', 'read', 'failed')),
  occurred_at timestamptz NOT NULL,
  error text,
  PRIMARY KEY (tenant_id, sender_id, provider_id, status)
);
--> statement-breakpoint
ALTER TABLE comm_whatsapp_receipts ENABLE ROW LEVEL SECURITY;
--> statement-breakpoint
CREATE POLICY tenant_isolation ON comm_whatsapp_receipts USING (tenant_id = app_tenant()) WITH CHECK (tenant_id = app_tenant());
--> statement-breakpoint
GRANT SELECT, INSERT, UPDATE, DELETE ON comm_whatsapp_receipts TO varchasv_app;
--> statement-breakpoint
CREATE FUNCTION reconcile_whatsapp_receipt(p_sender text, p_id text) RETURNS text
LANGUAGE sql SET search_path = public AS $$
  WITH evidence AS (
    SELECT min(occurred_at) FILTER (WHERE status = 'sent') AS sent_at,
           min(occurred_at) FILTER (WHERE status = 'delivered') AS delivered_at,
           min(occurred_at) FILTER (WHERE status = 'read') AS read_at,
           bool_or(status = 'failed') AS failed,
           max(error) FILTER (WHERE status = 'failed') AS failure
    FROM comm_whatsapp_receipts
    WHERE tenant_id = app_tenant() AND sender_id = p_sender AND provider_id = p_id
    HAVING count(*) > 0
  )
  UPDATE comm_outbox o SET
    status = CASE
      WHEN e.read_at IS NOT NULL OR o.status = 'read' THEN 'read'
      WHEN e.delivered_at IS NOT NULL OR o.status = 'delivered' THEN 'delivered'
      WHEN e.failed OR o.status = 'failed' THEN 'failed'
      ELSE 'sent' END,
    sent_at = coalesce(e.sent_at, o.sent_at),
    delivered_at = least(o.delivered_at, e.delivered_at),
    read_at = least(o.read_at, e.read_at),
    error = CASE
      WHEN e.read_at IS NOT NULL OR e.delivered_at IS NOT NULL OR o.status IN ('read', 'delivered') THEN NULL
      WHEN e.failed OR o.status = 'failed' THEN coalesce(e.failure, o.error, 'whatsapp_failed')
      ELSE NULL END,
    receipt_source = 'provider'
  FROM evidence e
  WHERE o.tenant_id = app_tenant() AND o.channel = 'whatsapp' AND o.provider_sender_id = p_sender AND o.provider_id = p_id
    AND o.status IN ('sent', 'uncertain', 'failed', 'delivered', 'read')
  RETURNING o.status::text;
$$;
--> statement-breakpoint
REVOKE ALL ON FUNCTION reconcile_whatsapp_receipt(text, text) FROM PUBLIC;
--> statement-breakpoint
GRANT EXECUTE ON FUNCTION reconcile_whatsapp_receipt(text, text) TO varchasv_app;
--> statement-breakpoint
CREATE OR REPLACE FUNCTION comm_tenant_by_provider_id(p_id text) RETURNS uuid
  LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT (array_agg(tenant_id))[1] FROM comm_outbox WHERE channel = 'sms' AND provider_id = p_id HAVING count(*) = 1
$$;
--> statement-breakpoint
CREATE OR REPLACE FUNCTION reconcile_comm_receipt(p_id text) RETURNS text
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE applied text;
BEGIN
  PERFORM pg_advisory_xact_lock(hashtextextended('comm-receipt:' || p_id, 0));
  UPDATE comm_outbox o SET status = r.status, receipt_source = 'provider',
    delivered_at = CASE WHEN r.status = 'delivered' THEN CASE WHEN o.receipt_source = 'operator' THEN r.received_at ELSE coalesce(o.delivered_at, r.received_at) END
      WHEN o.receipt_source = 'operator' THEN NULL ELSE o.delivered_at END,
    error = CASE WHEN r.status = 'delivered' THEN NULL ELSE coalesce(r.error, 'provider_failed') END
  FROM comm_receipt_inbox r
  WHERE r.provider_id = p_id AND o.provider_id = p_id AND o.tenant_id = app_tenant() AND o.channel = 'sms'
    AND (o.status IN ('sent', 'uncertain') OR o.receipt_source = 'operator' OR (r.status = 'delivered' AND o.status IN ('failed', 'delivered')))
  RETURNING o.status INTO applied;
  RETURN applied;
END $$;
