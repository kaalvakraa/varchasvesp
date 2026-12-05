import { sql } from "drizzle-orm";
import type { Tx } from "@varchasv/db";

/** A shared number is deliberately ambiguous, even when one match appears first in the address book. */
export async function customerByPhone(tx: Tx, companyId: string, from: string) {
  const local = from.slice(2);
  const rows = await tx.execute<{ id: string; name: string }>(sql`
    select a.id, a.name from accounts a join account_groups g on g.id = a.group_id left join account_groups p on p.id = g.parent_id
    where a.company_id = ${companyId} and (g.key = 'sundry_debtors' or p.key = 'sundry_debtors') and a.phone is not null and not a.archived
      and regexp_replace(a.phone, '\\D', '', 'g') in (${local}, ${from}, ${'0' + local})
    limit 2`);
  return rows.length === 1 ? [...rows][0]! : null;
}
