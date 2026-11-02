import { and, eq, inArray } from "drizzle-orm";
import { tables, type Tx } from "@varchasv/db";
import { dec, money } from "@varchasv/domain";
import { audit } from "../lib/audit.js";
import { badRequest } from "../lib/errors.js";
import { resolveCompany } from "./accounting.js";

interface Actor { tenantId: string; userId: string; ip?: string | undefined }

export const RATE_FIELDS = ["saleRate", "mrp", "purchaseRate"] as const;
export const RATE_MODES = ["percent", "amount", "set"] as const;
export const RATE_ROUNDS = ["none", "1", "5", "10", "ends9"] as const;
type Field = (typeof RATE_FIELDS)[number];
type Mode = (typeof RATE_MODES)[number];
type Round = (typeof RATE_ROUNDS)[number];

export interface RateUpdateInput {
  scope: { brand?: string | undefined; category?: string | undefined; season?: string | undefined; styleId?: string | undefined; all?: boolean | undefined };
  field: Field;
  mode: Mode;
  /** Percent or amount may be negative (a markdown); a set value is the new rate itself. */
  value: string;
  round: Round;
  /** Show what would change without changing it. */
  preview: boolean;
}

const MAX_ITEMS = 5000;

/** The new rate: the change applied, then rounded. Rates never go below zero. */
export function repriced(old: string, mode: Mode, value: string, round: Round) {
  let next = mode === "percent" ? dec(old).times(dec(100).plus(value)).div(100) : mode === "amount" ? dec(old).plus(value) : dec(value);
  if (next.lt(0)) next = dec(0);
  if (round === "1") next = next.toDecimalPlaces(0, 4);
  else if (round === "5") next = next.div(5).toDecimalPlaces(0, 4).times(5);
  else if (round === "10") next = next.div(10).toDecimalPlaces(0, 4).times(10);
  else if (round === "ends9") next = next.div(10).ceil().times(10).minus(1);
  if (next.lt(0)) next = dec(0);
  return money(next);
}

/**
 * Changes sale rate, MRP or purchase rate for a group of items at once (a brand, category, season, one style, or
 * everything), by a percentage, an amount or a fixed rate, with rounding. A sale rate may not go above the MRP.
 * Each style's own rate moves the same way so new colours and sizes start from the new rate.
 */
export async function updateRates(tx: Tx, actor: Actor, input: RateUpdateInput) {
  const company = await resolveCompany(tx);
  const s = input.scope;
  if (!s.all && !s.brand && !s.category && !s.season && !s.styleId) throw badRequest("scope_required");
  if (input.mode === "set" ? !dec(input.value).gt(0) : !dec(input.value).isFinite() || dec(input.value).isZero()) throw badRequest("invalid_value");
  if (input.mode === "percent" && dec(input.value).lt(-100)) throw badRequest("invalid_value");

  const where = and(
    eq(tables.items.companyId, company.id), eq(tables.items.archived, false), eq(tables.items.kind, "goods"),
    s.brand ? eq(tables.styles.brand, s.brand) : undefined, s.category ? eq(tables.styles.category, s.category) : undefined,
    s.season ? eq(tables.styles.season, s.season) : undefined, s.styleId ? eq(tables.items.styleId, s.styleId) : undefined,
  );
  const rows = await tx.select({
    id: tables.items.id, name: tables.items.name, styleId: tables.items.styleId, mrp: tables.items.mrp,
    saleRate: tables.items.saleRate, purchaseRate: tables.items.purchaseRate, rate: tables.items[input.field],
  }).from(tables.items).leftJoin(tables.styles, eq(tables.styles.id, tables.items.styleId)).where(where).limit(MAX_ITEMS + 1);
  if (rows.length > MAX_ITEMS) throw badRequest("too_many_items");

  const changes = rows.map((r) => {
    const old = r.rate === null ? "0.00" : money(r.rate);
    const next = repriced(old, input.mode, input.value, input.round);
    // A sale rate above the printed MRP cannot be billed.
    const aboveMrp = input.field === "saleRate" && r.mrp !== null && dec(next).gt(r.mrp);
    return { itemId: r.id, name: r.name, styleId: r.styleId, old, new: next, aboveMrp };
  }).filter((c) => c.old !== c.new || c.aboveMrp);
  const blocked = changes.filter((c) => c.aboveMrp);
  if (!input.preview) {
    if (blocked.length) throw badRequest("above_mrp");
    for (const c of changes) await tx.update(tables.items).set({ [input.field]: c.new }).where(eq(tables.items.id, c.itemId));
    const styleIds = [...new Set(changes.flatMap((c) => (c.styleId ? [c.styleId] : [])))];
    if (styleIds.length) {
      const styleRows = await tx.select({ id: tables.styles.id, rate: tables.styles[input.field] }).from(tables.styles).where(inArray(tables.styles.id, styleIds));
      for (const st of styleRows) await tx.update(tables.styles).set({ [input.field]: repriced(st.rate === null ? "0" : st.rate, input.mode, input.value, input.round) }).where(eq(tables.styles.id, st.id));
    }
    await audit(tx, {
      tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "rate_update", entityId: company.id,
      after: { field: input.field, mode: input.mode, value: input.value, round: input.round, scope: s, items: changes.length }, ip: actor.ip,
    });
  }
  return { field: input.field, matched: rows.length, changed: changes.length, aboveMrp: blocked.length, applied: !input.preview, rows: changes.slice(0, 200).map(({ styleId: _s, ...r }) => r) };
}
