import { and, asc, eq, sql } from "drizzle-orm";
import { tables, type Tx } from "@varchasv/db";
import { dec, money } from "@varchasv/domain";
import { audit } from "../lib/audit.js";
import { badRequest, notFound } from "../lib/errors.js";
import { resolveCompany } from "./accounting.js";
import { saleLines } from "./insights.js";

interface Actor { tenantId: string; userId: string; ip?: string | undefined }

export const RULE_KINDS = ["all", "brand", "category", "item", "mrp_range"] as const;
type Kind = (typeof RULE_KINDS)[number];
/** The more specific a rule, the earlier it wins. */
const SPECIFICITY: Record<Kind, number> = { item: 0, brand: 1, category: 2, mrp_range: 3, all: 4 };

export interface RuleInput {
  name: string; kind: Kind; match?: string | null | undefined; itemId?: string | null | undefined; mrpFrom?: string | null | undefined; mrpTo?: string | null | undefined;
  ratePct: string; active?: boolean | undefined;
}

function check(i: RuleInput) {
  if (!dec(i.ratePct).gte(0) || dec(i.ratePct).gt(100)) throw badRequest("invalid_rate");
  if ((i.kind === "brand" || i.kind === "category") && !i.match?.trim()) throw badRequest("match_required");
  if (i.kind === "item" && !i.itemId) throw badRequest("item_required");
  if (i.kind === "mrp_range") {
    if (i.mrpFrom == null && i.mrpTo == null) throw badRequest("range_required");
    if (i.mrpFrom != null && i.mrpTo != null && dec(i.mrpFrom).gt(i.mrpTo)) throw badRequest("range_reversed");
  }
}

const fields = (i: RuleInput) => ({
  name: i.name, kind: i.kind, match: i.kind === "brand" || i.kind === "category" ? i.match!.trim() : null, itemId: i.kind === "item" ? i.itemId! : null,
  mrpFrom: i.kind === "mrp_range" && i.mrpFrom != null ? money(i.mrpFrom) : null, mrpTo: i.kind === "mrp_range" && i.mrpTo != null ? money(i.mrpTo) : null,
  ratePct: dec(i.ratePct).toFixed(2), active: i.active ?? true,
});

export async function listRules(tx: Tx) {
  const company = await resolveCompany(tx);
  return tx.select().from(tables.salesmanCommissionRules).where(eq(tables.salesmanCommissionRules.companyId, company.id)).orderBy(asc(tables.salesmanCommissionRules.createdAt));
}

export async function saveRule(tx: Tx, actor: Actor, input: RuleInput, id?: string) {
  const company = await resolveCompany(tx);
  check(input);
  if (input.itemId) {
    const [it] = await tx.select({ companyId: tables.items.companyId }).from(tables.items).where(eq(tables.items.id, input.itemId));
    if (!it || it.companyId !== company.id) throw badRequest("unknown_item");
  }
  const [row] = id
    ? await tx.update(tables.salesmanCommissionRules).set(fields(input)).where(and(eq(tables.salesmanCommissionRules.id, id), eq(tables.salesmanCommissionRules.companyId, company.id))).returning()
    : await tx.insert(tables.salesmanCommissionRules).values({ tenantId: actor.tenantId, companyId: company.id, ...fields(input) }).returning();
  if (!row) throw notFound();
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: id ? "update" : "create", entity: "salesman_commission_rule", entityId: row.id, after: { name: row.name, kind: row.kind, ratePct: row.ratePct }, ip: actor.ip });
  return row;
}

export async function deleteRule(tx: Tx, actor: Actor, id: string) {
  const company = await resolveCompany(tx);
  const gone = await tx.delete(tables.salesmanCommissionRules).where(and(eq(tables.salesmanCommissionRules.id, id), eq(tables.salesmanCommissionRules.companyId, company.id))).returning({ id: tables.salesmanCommissionRules.id });
  if (!gone.length) throw notFound();
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "delete", entity: "salesman_commission_rule", entityId: id, ip: actor.ip });
}

type Rule = typeof tables.salesmanCommissionRules.$inferSelect;
interface Sold { itemId: string; brand: string | null; category: string | null; mrp: string | null }

/** The rule that applies to a sold item: the most specific match; among equals the higher rate. */
export function ruleFor(rules: Rule[], s: Sold) {
  const hits = rules.filter((r) => r.active && (
    r.kind === "all" || (r.kind === "item" && r.itemId === s.itemId) || (r.kind === "brand" && r.match?.toLowerCase() === s.brand?.toLowerCase())
    || (r.kind === "category" && r.match?.toLowerCase() === s.category?.toLowerCase())
    || (r.kind === "mrp_range" && s.mrp !== null && (r.mrpFrom === null || dec(s.mrp).gte(r.mrpFrom)) && (r.mrpTo === null || dec(s.mrp).lte(r.mrpTo)))
  ));
  return hits.sort((a, b) => SPECIFICITY[a.kind as Kind] - SPECIFICITY[b.kind as Kind] || Number(b.ratePct) - Number(a.ratePct))[0];
}

/**
 * Each salesman's sales for a month (taxable value, net of returns and credit notes) and the commission the rules
 * give on them. Sales with no salesman are left out; sales no rule covers earn nothing and are counted apart.
 */
export async function commissionReport(tx: Tx, month: string) {
  const company = await resolveCompany(tx);
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) throw badRequest("invalid_period");
  const [y, m] = month.split("-").map(Number) as [number, number];
  const from = `${month}-01`;
  const to = new Date(Date.UTC(y, m, 0)).toISOString().slice(0, 10);
  const rules = await tx.select().from(tables.salesmanCommissionRules).where(and(eq(tables.salesmanCommissionRules.companyId, company.id), eq(tables.salesmanCommissionRules.active, true)));
  const rows = await tx.execute<{ salesman_id: string; item_id: string; amount: string; brand: string | null; category: string | null; mrp: string | null; name: string }>(sql`
    with x as (${saleLines(company.id, from, to)})
    select x.salesman_id, x.item_id, sum(x.amount)::text as amount, st.brand, st.category, coalesce(i.mrp, st.mrp)::text as mrp, e.name
    from x join items i on i.id = x.item_id left join styles st on st.id = i.style_id join employees e on e.id = x.salesman_id
    where x.salesman_id is not null group by x.salesman_id, x.item_id, st.brand, st.category, i.mrp, st.mrp, e.name`);
  const by = new Map<string, { salesmanId: string; name: string; sales: ReturnType<typeof dec>; commission: ReturnType<typeof dec>; uncovered: ReturnType<typeof dec>; byRule: Map<string, { name: string; sales: ReturnType<typeof dec>; commission: ReturnType<typeof dec> }> }>();
  for (const r of rows) {
    const e = by.get(r.salesman_id) ?? { salesmanId: r.salesman_id, name: r.name, sales: dec(0), commission: dec(0), uncovered: dec(0), byRule: new Map() };
    by.set(r.salesman_id, e);
    const amount = dec(r.amount);
    e.sales = e.sales.plus(amount);
    const rule = ruleFor(rules, { itemId: r.item_id, brand: r.brand, category: r.category, mrp: r.mrp });
    if (!rule) { e.uncovered = e.uncovered.plus(amount); continue; }
    const earned = amount.times(rule.ratePct).div(100);
    e.commission = e.commission.plus(earned);
    const b = e.byRule.get(rule.id) ?? { name: rule.name, sales: dec(0), commission: dec(0) };
    b.sales = b.sales.plus(amount);
    b.commission = b.commission.plus(earned);
    e.byRule.set(rule.id, b);
  }
  return {
    month, from, to,
    salesmen: [...by.values()].sort((a, b) => b.commission.comparedTo(a.commission)).map((e) => ({
      salesmanId: e.salesmanId, name: e.name, sales: money(e.sales), commission: money(e.commission), uncovered: money(e.uncovered),
      rules: [...e.byRule.values()].map((b) => ({ name: b.name, sales: money(b.sales), commission: money(b.commission) })),
    })),
    totalCommission: money([...by.values()].reduce((s, e) => s.plus(e.commission), dec(0))),
  };
}
