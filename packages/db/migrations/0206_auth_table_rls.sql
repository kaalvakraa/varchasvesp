-- Row-level security for the three tables that carried none: users, sessions and password_resets.
--
-- They were left out of 0001 for a real reason — signing in has to find the account before any tenant is
-- known — but the consequence was that a request already inside a tenant still saw the whole installation:
-- every password hash, every live session token, every outstanding reset link. One query that forgot its
-- WHERE clause, or one injection reaching varchasv_app, read all of them.
--
-- Every policy below keeps the signed-out paths exactly as they were: with app.tenant_id unset, visibility
-- is unchanged, so login, signup, logout, step-up, the password change and the reset flow are untouched.
-- What changes is only what a request that has already chosen a tenant may reach.

-- Audit rows say who acted in a business. The users policy reads them, so the lookup needs its own index:
-- audit_log_tenant_at covers the tenant but not the person.
CREATE INDEX audit_log_tenant_user ON audit_log USING btree (tenant_id, user_id);--> statement-breakpoint

-- A person is visible inside a business if they belong to it, or if they ever acted in it. The second limb
-- matters: removing a member deletes the membership row (routes/team.ts DELETE /members/:id), and without it
-- every historical "signed off by", "approved by" and "closed by" name in that business would go blank.
-- Suspended members keep their membership row, so they stay visible too.
CREATE OR REPLACE FUNCTION user_in_tenant(p_user uuid) RETURNS boolean
  LANGUAGE sql STABLE AS $$
    SELECT app_tenant() IS NULL
       OR EXISTS (SELECT 1 FROM memberships m WHERE m.user_id = p_user AND m.tenant_id = app_tenant())
       OR EXISTS (SELECT 1 FROM audit_log a WHERE a.user_id = p_user AND a.tenant_id = app_tenant())
  $$;--> statement-breakpoint
GRANT EXECUTE ON FUNCTION user_in_tenant(uuid) TO varchasv_app;--> statement-breakpoint
ALTER TABLE users ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
CREATE POLICY tenant_people ON users FOR SELECT USING (user_in_tenant(id));--> statement-breakpoint
-- An account is only ever created outside a tenant: signing up, or accepting an invitation.
CREATE POLICY tenant_people_insert ON users FOR INSERT WITH CHECK (app_tenant() IS NULL);--> statement-breakpoint
CREATE POLICY tenant_people_update ON users FOR UPDATE USING (user_in_tenant(id)) WITH CHECK (user_in_tenant(id));--> statement-breakpoint
CREATE POLICY tenant_people_delete ON users FOR DELETE USING (user_in_tenant(id));--> statement-breakpoint

-- A session belongs to the business it is signed in to. Suspending or removing a member already cuts only
-- that business's sessions (routes/team.ts), so limiting the table to the current tenant takes nothing away.
ALTER TABLE sessions ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
CREATE POLICY tenant_sessions ON sessions FOR SELECT USING (app_tenant() IS NULL OR tenant_id = app_tenant());--> statement-breakpoint
-- A session is only ever created, and only ever moved between businesses, outside a tenant: signing in,
-- /auth/switch, accepting an invitation and POST /tenants all run on the plain connection. So the same
-- condition holds on the way in, and a request that has already chosen a business cannot push one of that
-- business's sessions into another one.
CREATE POLICY tenant_sessions_insert ON sessions FOR INSERT WITH CHECK (app_tenant() IS NULL OR tenant_id = app_tenant());--> statement-breakpoint
CREATE POLICY tenant_sessions_update ON sessions FOR UPDATE USING (app_tenant() IS NULL OR tenant_id = app_tenant()) WITH CHECK (app_tenant() IS NULL OR tenant_id = app_tenant());--> statement-breakpoint
CREATE POLICY tenant_sessions_delete ON sessions FOR DELETE USING (app_tenant() IS NULL OR tenant_id = app_tenant());--> statement-breakpoint

-- A reset link is a credential and belongs to no business: every path that touches the table (routes/auth.ts
-- password/forgot and password/reset) runs signed out. Inside a tenant the table is simply not there.
ALTER TABLE password_resets ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
CREATE POLICY no_tenant_resets ON password_resets USING (app_tenant() IS NULL) WITH CHECK (app_tenant() IS NULL);
