-- The period lock reads month_closes: while an unreopened close exists for a month, the posting trigger
-- added in 0180 refuses any entry dated in that month. 0091 gave the application role DELETE on the table,
-- so a month could be unlocked by removing the row, leaving no reopening, no reason and no audit row behind.
-- Nothing in the application ever deletes a close row, so the privilege only ever served that bypass.
REVOKE DELETE ON month_closes FROM varchasv_app;--> statement-breakpoint
-- Reopening a month is a decision that has to carry a reason: services/close.ts reopenMonth refuses without
-- one and writes an audit row. UPDATE stays granted, because closing and reopening both need it, so the
-- conditions the route enforces are held here as well. Raw SQL can then no longer reopen a month silently,
-- nor move a close onto a different company or month and unlock the one it came from.
CREATE FUNCTION protect_month_close() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
 IF NEW.tenant_id <> OLD.tenant_id OR NEW.company_id <> OLD.company_id OR NEW.period <> OLD.period THEN
  RAISE EXCEPTION 'month_close_identity_immutable';
 END IF;
 IF NEW.reopened_at IS NOT NULL AND coalesce(btrim(NEW.reopen_reason), '') = '' THEN
  RAISE EXCEPTION 'month_close_reopen_reason_required';
 END IF;
 RETURN NEW;
END $$;--> statement-breakpoint
CREATE TRIGGER month_closes_guard BEFORE UPDATE ON month_closes
FOR EACH ROW EXECUTE FUNCTION protect_month_close();
