-- CS-001, owner decision of 8 Dec 2026: turn the bank-change hold ON for businesses that already existed too.
-- 0209 made it the default for new businesses only and left the backfill to the owner; the owner has now decided.
-- A changed bank account on a party or an employee is the commonest payment-fraud route there is.
--
-- The notice: there is no in-app announcements board, so each business whose hold this switches on gets one entry in
-- its own activity log (the same entity and shape services/changes.ts writes when someone switches the hold by hand),
-- saying what changed and why. A business whose hold was already on is not touched and gets no entry. Running this
-- again changes nothing: no business is left with the hold off.
INSERT INTO audit_log (tenant_id, user_id, action, entity, entity_id, before, after)
SELECT c.tenant_id, NULL, 'update', 'approval_settings', c.id::text,
       '{"bankChange": false}'::jsonb,
       '{"bankChange": true, "by": "system", "reason": "Bank-detail changes now wait for a second person to approve them, in every business (owner decision, Dec 2026). Changes already saved are not affected. The owner can switch this off in Settings, Approvals, with a confirmed password."}'::jsonb
  FROM companies c
 WHERE c.bank_change_approval = false;
--> statement-breakpoint
UPDATE companies SET bank_change_approval = true WHERE bank_change_approval = false;
