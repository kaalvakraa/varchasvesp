-- CS-017, owner decision of 8 Dec 2026: seal the audit chain inside the database, key it with a server secret, and stop
-- the app role from writing entries that arrive already sealed.
--
-- The design, and why it is split this way:
--  * The chain hash (chain_seq, prev_hash, hash) is computed HERE, by seal_audit_chain(), from what each entry actually
--    says. Before, the app computed the hashes and handed them to seal_audit_entries(), so whoever held the app role could
--    seal an entry with any hash it liked. That function is dropped.
--  * The HMAC cannot be computed here: a key kept in the database (a table, a setting, a function body) is readable by
--    the database owner, and the owner is exactly who the key must defend against (someone who can rewrite audit_log
--    and recompute every hash). So the key (AUDIT_HMAC_KEY) lives only in the API server's environment, and the server
--    adds an HMAC per sealed entry, in seal_mac, in the same transaction that sealed it (services/auditchain.ts). The MAC
--    covers the entry's place in the chain, its hash, a digest of its content and the MAC before it, so a rewritten,
--    removed or appended entry cannot be made to verify without the key.
--  * set_audit_macs() can only fill an empty seal_mac on a sealed entry of the caller's own business; the immutability
--    trigger lets nothing else change.
--  * An insert that carries any chain field is refused for every role but the table's owner (whose pg_restore of a dump
--    must still load sealed rows). Entries are always written unsealed and sealed afterwards.
--  * Entries sealed before this migration keep their app-computed hash (chain_v NULL = version 1, still verified by the
--    app's formula) and are keyed once, the first time the business is sealed after this; from then on an entry without
--    its key is a break, never "pending".
ALTER TABLE "audit_log" ADD COLUMN "chain_v" smallint;--> statement-breakpoint
ALTER TABLE "audit_log" ADD COLUMN "seal_mac" char(64);--> statement-breakpoint

CREATE OR REPLACE FUNCTION audit_log_unsealed_insert() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF (NEW.chain_seq IS NOT NULL OR NEW.prev_hash IS NOT NULL OR NEW.hash IS NOT NULL OR NEW.chain_v IS NOT NULL OR NEW.seal_mac IS NOT NULL)
     AND NOT pg_has_role(current_user, (SELECT relowner FROM pg_class WHERE oid = TG_RELID), 'MEMBER') THEN
    RAISE EXCEPTION 'audit_log entries are written unsealed: only seal_audit_chain() sets the chain fields';
  END IF;
  RETURN NEW;
END $$;
--> statement-breakpoint
CREATE TRIGGER audit_log_unsealed BEFORE INSERT ON audit_log FOR EACH ROW EXECUTE FUNCTION audit_log_unsealed_insert();
--> statement-breakpoint

-- The two changes an entry may ever have: sealed once (chain fields filled, nothing else), then keyed once (seal_mac
-- filled, nothing else). The request id is now part of what may not change.
CREATE OR REPLACE FUNCTION audit_log_immutable() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF TG_OP = 'UPDATE'
     AND (NEW.id, NEW.tenant_id, NEW.user_id, NEW.action, NEW.entity, NEW.entity_id, NEW.before, NEW.after, NEW.ip, NEW.at, NEW.request_id)
         IS NOT DISTINCT FROM (OLD.id, OLD.tenant_id, OLD.user_id, OLD.action, OLD.entity, OLD.entity_id, OLD.before, OLD.after, OLD.ip, OLD.at, OLD.request_id) THEN
    IF OLD.hash IS NULL AND NEW.hash IS NOT NULL AND NEW.seal_mac IS NULL AND OLD.seal_mac IS NULL THEN
      RETURN NEW;
    END IF;
    IF OLD.hash IS NOT NULL AND OLD.seal_mac IS NULL AND NEW.seal_mac IS NOT NULL
       AND (NEW.chain_seq, NEW.prev_hash, NEW.hash, NEW.chain_v) IS NOT DISTINCT FROM (OLD.chain_seq, OLD.prev_hash, OLD.hash, OLD.chain_v) THEN
      RETURN NEW;
    END IF;
  END IF;
  RAISE EXCEPTION 'audit_log is append-only';
END $$;
--> statement-breakpoint

-- Version 2 of an entry's hash: SHA-256 of a JSON array of the previous hash and every field the entry records, built by
-- the database itself. Deterministic for the same stored values.
CREATE OR REPLACE FUNCTION audit_entry_hash_v2(p_prev text, a audit_log) RETURNS text LANGUAGE sql IMMUTABLE AS $$
  SELECT encode(sha256(convert_to(jsonb_build_array(
    p_prev, a.id::text, a.tenant_id::text, a.user_id::text, a.action, a.entity, a.entity_id, a.before, a.after, a.ip::text,
    to_char(a.at AT TIME ZONE 'utc', 'YYYY-MM-DD"T"HH24:MI:SS.US'))::text, 'UTF8')), 'hex')
$$;
--> statement-breakpoint
GRANT EXECUTE ON FUNCTION audit_entry_hash_v2(text, audit_log) TO varchasv_app;
--> statement-breakpoint

-- Seals up to p_limit unsealed entries of the caller's own business, oldest first, and returns the positions it sealed
-- (the server keys exactly those). Serialised per business on the same lock the app used before.
CREATE OR REPLACE FUNCTION seal_audit_chain(p_limit integer) RETURNS TABLE (seq bigint)
  LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  t uuid := app_tenant();
  last_seq bigint;
  prev text;
  r audit_log;
  h text;
BEGIN
  IF t IS NULL THEN RAISE EXCEPTION 'seal_audit_chain needs app.tenant_id'; END IF;
  PERFORM pg_advisory_xact_lock(hashtextextended(t::text, 51));
  SELECT a.chain_seq, a.hash INTO last_seq, prev FROM audit_log a WHERE a.tenant_id = t AND a.hash IS NOT NULL ORDER BY a.chain_seq DESC LIMIT 1;
  last_seq := coalesce(last_seq, 0);
  prev := coalesce(prev, repeat('0', 64));
  FOR r IN SELECT * FROM audit_log a WHERE a.tenant_id = t AND a.hash IS NULL ORDER BY a.id LIMIT greatest(p_limit, 1) FOR UPDATE LOOP
    last_seq := last_seq + 1;
    h := audit_entry_hash_v2(prev, r);
    UPDATE audit_log SET chain_seq = last_seq, prev_hash = prev, hash = h, chain_v = 2 WHERE id = r.id;
    prev := h;
    seq := last_seq;
    RETURN NEXT;
  END LOOP;
END $$;
--> statement-breakpoint
REVOKE ALL ON FUNCTION seal_audit_chain(integer) FROM PUBLIC;
--> statement-breakpoint
GRANT EXECUTE ON FUNCTION seal_audit_chain(integer) TO varchasv_app;
--> statement-breakpoint

-- The server's HMAC for sealed entries of the caller's own business: fills an empty seal_mac, nothing else.
CREATE OR REPLACE FUNCTION set_audit_macs(p_seqs bigint[], p_macs text[]) RETURNS integer
  LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE n integer;
BEGIN
  UPDATE audit_log a SET seal_mac = v.mac
    FROM unnest(p_seqs, p_macs) AS v(seq, mac)
   WHERE a.tenant_id = app_tenant() AND a.chain_seq = v.seq AND a.hash IS NOT NULL AND a.seal_mac IS NULL;
  GET DIAGNOSTICS n = ROW_COUNT;
  RETURN n;
END $$;
--> statement-breakpoint
REVOKE ALL ON FUNCTION set_audit_macs(bigint[], text[]) FROM PUBLIC;
--> statement-breakpoint
GRANT EXECUTE ON FUNCTION set_audit_macs(bigint[], text[]) TO varchasv_app;
--> statement-breakpoint

-- The caller-supplied-hash entry point is withdrawn.
REVOKE ALL ON FUNCTION seal_audit_entries(bigint[], bigint[], text[], text[]) FROM varchasv_app;
--> statement-breakpoint
DROP FUNCTION IF EXISTS seal_audit_entries(bigint[], bigint[], text[], text[]);
--> statement-breakpoint

-- Businesses the scheduler must visit: new entries to seal, or entries sealed the old way still to be keyed once.
-- (Unsealed entries never carry a MAC, so both have seal_mac IS NULL: online/0226 indexes exactly those.)
CREATE OR REPLACE FUNCTION tenants_with_unsealed_audit()
  RETURNS TABLE (tenant_id uuid)
  LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
    SELECT DISTINCT a.tenant_id FROM audit_log a JOIN tenants t ON t.id = a.tenant_id AND t.status = 'active'
    WHERE a.seal_mac IS NULL AND (a.hash IS NULL OR a.chain_v IS NULL) LIMIT 200
  $$;
--> statement-breakpoint

-- Businesses with a chain, for the daily anchor (which reads each one inside its own transaction).
CREATE OR REPLACE FUNCTION tenants_with_audit_chain()
  RETURNS TABLE (tenant_id uuid)
  LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
    SELECT t.id FROM tenants t WHERE t.status = 'active' AND EXISTS (SELECT 1 FROM audit_log a WHERE a.tenant_id = t.id)
  $$;
--> statement-breakpoint
REVOKE ALL ON FUNCTION tenants_with_audit_chain() FROM PUBLIC;
--> statement-breakpoint
GRANT EXECUTE ON FUNCTION tenants_with_audit_chain() TO varchasv_app;
