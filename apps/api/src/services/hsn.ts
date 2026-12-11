import { and, asc, eq, ilike, or, sql } from "drizzle-orm";
import { tables, type Tx } from "@varchasv/db";
import { HSN_STANDARD, checkHsn } from "@varchasv/domain";
import { audit } from "../lib/audit.js";
import { badRequest, notFound } from "../lib/errors.js";
import { resolveCompany } from "./accounting.js";

interface Actor { tenantId: string; userId: string; ip?: string | undefined }

export interface HsnInput { code: string; description: string; kind?: "goods" | "service" | undefined; gstRate?: string | null | undefined; archived?: boolean | undefined }

/** The business's codes, by number; archived ones only when asked for. A search matches the number or the words. */
export async function listHsn(tx: Tx, q: { search?: string | undefined; all?: boolean | undefined }) {
  const company = await resolveCompany(tx);
  const h = tables.hsnCodes;
  const like = q.search ? `%${q.search.trim()}%` : null;
  return tx.select().from(h).where(and(
    eq(h.companyId, company.id), q.all ? undefined : eq(h.archived, false),
    like ? or(ilike(h.code, like), ilike(h.description, like)) : undefined,
  )).orderBy(asc(h.code)).limit(1000);
}

export async function saveHsn(tx: Tx, actor: Actor, input: HsnInput, id?: string) {
  const company = await resolveCompany(tx);
  const h = tables.hsnCodes;
  const code = input.code.trim();
  if (checkHsn(code, input.kind ?? "goods")) throw badRequest("invalid_hsn");
  if (id) {
    // Items and styles hold the code itself, not a link to this row, so renumbering a code they use would leave them pointing at
    // a code the master no longer has. Add the new code as its own entry instead (and archive this one once nothing uses it).
    const [current] = await tx.select({ code: h.code }).from(h).where(and(eq(h.id, id), eq(h.companyId, company.id)));
    if (!current) throw notFound();
    if (current.code !== code) {
      const [used] = await tx.execute<{ n: number }>(sql`
        select (select count(*) from items where company_id = ${company.id} and hsn = ${current.code})
             + (select count(*) from styles where company_id = ${company.id} and hsn = ${current.code}) as n`);
      if (Number(used?.n ?? 0) > 0) throw badRequest("hsn_in_use");
    }
  }
  const values = {
    code, description: input.description.trim(), ...(input.kind ? { kind: input.kind } : {}),
    ...(input.gstRate !== undefined ? { gstRate: input.gstRate } : {}), ...(input.archived !== undefined ? { archived: input.archived } : {}),
  };
  const taken = (e: { cause?: { code?: string } }): never => { if (e?.cause?.code === "23505") throw badRequest("hsn_taken"); throw e; };
  const [row] = id
    ? await tx.update(h).set(values).where(and(eq(h.id, id), eq(h.companyId, company.id))).returning().catch(taken)
    : await tx.insert(h).values({ ...values, tenantId: actor.tenantId, companyId: company.id }).returning().catch(taken);
  if (!row) throw notFound();
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: id ? "update" : "create", entity: "hsn_code", entityId: row.id, after: values, ip: actor.ip ?? null });
  return row;
}

/**
 * HSN-rate go-live validation (CA review Q18): every item's HSN and GST rate checked against the HSN master. Flags
 * items with no HSN, an HSN not in the master, or a rate that disagrees with the master's rate for that HSN. Value-slab
 * items (apparel/footwear, whose rate depends on the per-piece value) are not rate-checked, only HSN-checked.
 */
export async function hsnRateCheck(tx: Tx) {
  const company = await resolveCompany(tx);
  const i = tables.items, h = tables.hsnCodes;
  const rows = await tx
    .select({ id: i.id, name: i.name, hsn: i.hsn, gstRate: i.gstRate, gstSlab: i.gstSlab, masterRate: h.gstRate, masterId: h.id })
    .from(i)
    .leftJoin(h, and(eq(h.companyId, company.id), eq(h.code, i.hsn)))
    .where(eq(i.companyId, company.id));
  const issues: { id: string; name: string; hsn: string | null; gstRate: string; issue: "missing_hsn" | "unknown_hsn" | "rate_mismatch"; masterRate?: string | null }[] = [];
  for (const r of rows) {
    const base = { id: r.id, name: r.name, hsn: r.hsn, gstRate: r.gstRate };
    if (!r.hsn || !r.hsn.trim()) issues.push({ ...base, issue: "missing_hsn" });
    else if (!r.masterId) issues.push({ ...base, issue: "unknown_hsn" });
    else if (!r.gstSlab && r.masterRate != null && r.masterRate !== r.gstRate) issues.push({ ...base, issue: "rate_mismatch", masterRate: r.masterRate });
  }
  return { checked: rows.length, issueCount: issues.length, issues };
}

/** Adds the standard apparel, fabric, footwear and service codes the business does not have yet; never touches existing ones. */
export async function seedStandardHsn(tx: Tx, actor: Actor) {
  const company = await resolveCompany(tx);
  const added = await tx.insert(tables.hsnCodes)
    .values(HSN_STANDARD.map((e) => ({ tenantId: actor.tenantId, companyId: company.id, code: e.code, description: e.description, kind: e.kind })))
    .onConflictDoNothing().returning({ id: tables.hsnCodes.id });
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "create", entity: "hsn_code", after: { standard: added.length }, ip: actor.ip ?? null });
  return { added: added.length, total: HSN_STANDARD.length };
}
