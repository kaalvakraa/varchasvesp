-- A closed month is a boundary the database enforces: nothing is posted into it, reversed in it or moved in it until it is reopened with a reason.
-- Every ledger row and every stock movement carries a date and a company, so one trigger on each covers every path that writes to them (invoices, bills,
-- payroll, imports, cancellations, sync). A writer takes a shared advisory lock on the company and month before it looks, and closing a month takes the same
-- lock exclusively, so a posting that is under way finishes before the close looks at the month, and one that starts later waits for the close to commit and
-- then finds the month closed. The lock key must match monthCloseLockKey in the API (`company id:YYYY-MM`).
CREATE OR REPLACE FUNCTION enforce_month_close() RETURNS trigger LANGUAGE plpgsql AS $$
DECLARE per text; locked boolean;
BEGIN
  per := to_char(NEW.date, 'YYYY-MM');
  PERFORM pg_advisory_xact_lock_shared(hashtextextended(NEW.company_id::text || ':' || per, 0));
  SELECT EXISTS (SELECT 1 FROM month_closes WHERE company_id = NEW.company_id AND period = per AND reopened_at IS NULL) INTO locked;
  IF locked THEN
    RAISE EXCEPTION 'month_closed' USING ERRCODE = 'P0001', DETAIL = per;
  END IF;
  RETURN NEW;
END $$;
--> statement-breakpoint
CREATE TRIGGER gl_entries_month_close BEFORE INSERT ON gl_entries FOR EACH ROW EXECUTE FUNCTION enforce_month_close();
--> statement-breakpoint
CREATE TRIGGER stock_ledger_month_close BEFORE INSERT ON stock_ledger FOR EACH ROW EXECUTE FUNCTION enforce_month_close();
--> statement-breakpoint
-- The reports saved at a close are never edited or deleted; a restatement is a new version.
CREATE OR REPLACE FUNCTION report_snapshots_immutable() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  RAISE EXCEPTION 'report_snapshots is append-only; take a new version instead';
END $$;
--> statement-breakpoint
CREATE TRIGGER report_snapshots_no_change BEFORE UPDATE OR DELETE ON report_snapshots FOR EACH ROW EXECUTE FUNCTION report_snapshots_immutable();
--> statement-breakpoint
REVOKE UPDATE, DELETE, TRUNCATE ON report_snapshots FROM varchasv_app;
