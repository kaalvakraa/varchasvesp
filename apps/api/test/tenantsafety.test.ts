import postgres from "postgres";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { OWNER_URL } from "./helpers.js";

let owner: ReturnType<typeof postgres>;

beforeAll(() => { owner = postgres(OWNER_URL, { max: 1 }); });
afterAll(async () => { await owner.end(); });

/** Tables that hold a tenant's data must keep other tenants out at the database, whatever the application does. */
describe("tenant isolation in the database", () => {
  it("every table with a tenant_id has row level security on and a tenant policy", async () => {
    const rows = await owner<{ table: string; rls: boolean; policies: number }[]>`
      select c.relname as table, c.relrowsecurity as rls,
        (select count(*)::int from pg_policy p where p.polrelid = c.oid) as policies
      from pg_class c
      join pg_namespace n on n.oid = c.relnamespace and n.nspname = 'public'
      where c.relkind = 'r' and exists (select 1 from information_schema.columns k where k.table_schema = 'public' and k.table_name = c.relname and k.column_name = 'tenant_id')
      order by c.relname`;
    expect(rows.length).toBeGreaterThan(100);
    // sessions used to be exempt here, on the grounds that a session is looked up by token before anyone's
    // business is known. That is true of the lookup and of nothing else: once a request had chosen a
    // business, an unprotected sessions table still handed it every live token in the installation. It now
    // carries policies whose first limb covers the signed-out lookup, so no table is exempt.
    const open = rows.filter((r) => !r.rls || r.policies === 0).map((r) => r.table);
    expect(open).toEqual([]);
  });

  it("every policy compares tenant_id with the session's tenant", async () => {
    const rows = await owner<{ table: string; policy: string; cmd: string; qual: string | null; check: string | null }[]>`
      select c.relname as table, p.polname as policy, p.polcmd as cmd, pg_get_expr(p.polqual, p.polrelid) as qual,
        pg_get_expr(p.polwithcheck, p.polrelid) as "check"
      from pg_policy p join pg_class c on c.oid = p.polrelid
      where exists (select 1 from information_schema.columns k where k.table_schema = 'public' and k.table_name = c.relname and k.column_name = 'tenant_id')`;
    // A clause earns its keep by naming the session's tenant: either the tenant column is compared with it,
    // or the row is reached through the memberships this login holds. Most policies call app_tenant();
    // 0197_entity_compliance_profile reads the setting in the policy itself, which says the same thing.
    const setting = "current_setting('app.tenant_id'::text, true)";
    const tenantBound = (e: string) => e.includes("app_tenant()") || e.includes("user_tenants") || e.includes(setting);
    // An INSERT policy has no USING clause and a SELECT or DELETE policy has no WITH CHECK, so each policy
    // is judged on the clauses it actually carries, and every clause it carries has to be bound.
    const wrong = rows.filter((r) => {
      const clauses = [r.qual, r.check].filter((x): x is string => x !== null);
      return clauses.length === 0 || !clauses.every(tenantBound);
    }).map((r) => `${r.table}.${r.policy} (${r.cmd})`);
    expect(wrong).toEqual([]);
  });

  it("the application role cannot change or remove the append-only records", async () => {
    const rows = await owner<{ table: string; priv: string }[]>`
      select t.table_name as table, p.privilege_type as priv
      from information_schema.tables t
      join information_schema.role_table_grants p on p.table_name = t.table_name and p.table_schema = 'public' and p.grantee = 'varchasv_app'
      where t.table_schema = 'public' and t.table_name in ('gl_entries', 'stock_ledger', 'audit_log') and p.privilege_type in ('UPDATE', 'DELETE')`;
    // audit_log is updated only through the sealing function, never by a direct grant.
    expect(rows).toEqual([]);
  });
});
