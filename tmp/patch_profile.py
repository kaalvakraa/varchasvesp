def patch(path, pairs):
    s = open(path, encoding="utf-8").read()
    for old, new in pairs:
        assert s.count(old) == 1, (path, s.count(old), old[:70])
        s = s.replace(old, new)
    open(path, "w", encoding="utf-8").write(s)


patch("apps/api/src/services/supplierprofile.ts", [
    ('''async function loadSupplier(tx: Tx, companyId: string, supplierId: string) {
  const [a] = await tx.select({ id: tables.accounts.id, name: tables.accounts.name }).from(tables.accounts).where(and(eq(tables.accounts.id, supplierId), eq(tables.accounts.companyId, companyId)));
  if (!a) throw badRequest("unknown_supplier");
  return a;
}''',
     '''/** The account must be a ledger under Sundry Creditors (or a sub-group of it). */
async function loadSupplier(tx: Tx, companyId: string, supplierId: string) {
  const [row] = await tx
    .select({ id: tables.accounts.id, name: tables.accounts.name, companyId: tables.accounts.companyId, groupKey: tables.accountGroups.key, parentKey: sql<string | null>`(select g2.key from account_groups g2 where g2.id = ${tables.accountGroups.parentId})` })
    .from(tables.accounts).innerJoin(tables.accountGroups, eq(tables.accountGroups.id, tables.accounts.groupId)).where(eq(tables.accounts.id, supplierId));
  if (!row || row.companyId !== companyId) throw badRequest("unknown_supplier");
  if (row.groupKey !== "sundry_creditors" && row.parentKey !== "sundry_creditors") throw badRequest("not_a_supplier");
  return row;
}'''),
    ('import { and, eq } from "drizzle-orm";', 'import { and, eq, sql } from "drizzle-orm";'),
])
print("ok")
