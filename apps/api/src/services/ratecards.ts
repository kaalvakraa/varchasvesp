import { and, asc, eq } from "drizzle-orm";
import { tables, type Tx } from "@varchasv/db";
import { dec, suggestFreight, type RateBasis, type RateCard } from "@varchasv/domain";
import { audit } from "../lib/audit.js";
import { badRequest, notFound } from "../lib/errors.js";
import { resolveCompany } from "./accounting.js";

interface Actor { tenantId: string; userId: string; ip?: string | undefined }

export interface RateCardInput {
  transporter: string; zone?: string | null | undefined; basis: RateBasis; minQty?: string | undefined; maxQty?: string | null | undefined; rate: string;
  minCharge?: string | undefined; gstRate?: string | undefined; validFrom?: string | null | undefined; validTo?: string | null | undefined; note?: string | null | undefined;
}

function check(b: Partial<RateCardInput>) {
  if (b.rate !== undefined && !dec(b.rate).gte(0)) throw badRequest("rate_invalid");
  if (b.minQty !== undefined && !dec(b.minQty).gte(0)) throw badRequest("band_invalid");
  if (b.maxQty && b.minQty !== undefined && !dec(b.maxQty).gt(b.minQty)) throw badRequest("band_invalid");
  if (b.gstRate !== undefined && (!dec(b.gstRate).gte(0) || dec(b.gstRate).gt(40))) throw badRequest("gst_rate_invalid");
  if (b.validFrom && b.validTo && b.validTo < b.validFrom) throw badRequest("dates_invalid");
}

const values = (b: Partial<RateCardInput>) => ({
  ...(b.transporter !== undefined ? { transporter: b.transporter.trim() } : {}),
  ...(b.zone !== undefined ? { zone: b.zone?.trim() || null } : {}),
  ...(b.basis !== undefined ? { basis: b.basis } : {}),
  ...(b.minQty !== undefined ? { minQty: dec(b.minQty).toFixed(3) } : {}),
  ...(b.maxQty !== undefined ? { maxQty: b.maxQty ? dec(b.maxQty).toFixed(3) : null } : {}),
  ...(b.rate !== undefined ? { rate: dec(b.rate).toFixed(4) } : {}),
  ...(b.minCharge !== undefined ? { minCharge: dec(b.minCharge).toFixed(2) } : {}),
  ...(b.gstRate !== undefined ? { gstRate: dec(b.gstRate).toFixed(2) } : {}),
  ...(b.validFrom !== undefined ? { validFrom: b.validFrom || null } : {}),
  ...(b.validTo !== undefined ? { validTo: b.validTo || null } : {}),
  ...(b.note !== undefined ? { note: b.note?.trim() || null } : {}),
});

export async function listRateCards(tx: Tx, opts: { includeArchived?: boolean | undefined } = {}) {
  const company = await resolveCompany(tx);
  return tx.select().from(tables.transporterRateCards)
    .where(and(eq(tables.transporterRateCards.companyId, company.id), opts.includeArchived ? undefined : eq(tables.transporterRateCards.archived, false)))
    .orderBy(asc(tables.transporterRateCards.transporter), asc(tables.transporterRateCards.zone), asc(tables.transporterRateCards.minQty));
}

export async function createRateCard(tx: Tx, actor: Actor, b: RateCardInput) {
  const company = await resolveCompany(tx);
  check(b);
  if (!b.transporter.trim()) throw badRequest("transporter_required");
  const [row] = await tx.insert(tables.transporterRateCards).values({ tenantId: actor.tenantId, companyId: company.id, createdBy: actor.userId, ...values(b) } as typeof tables.transporterRateCards.$inferInsert).returning();
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "create", entity: "transporter_rate_card", entityId: row!.id, after: { transporter: row!.transporter, zone: row!.zone, basis: row!.basis, rate: row!.rate }, ip: actor.ip });
  return row!;
}

export async function updateRateCard(tx: Tx, actor: Actor, id: string, b: Partial<RateCardInput> & { archived?: boolean | undefined }) {
  check(b);
  const { archived, ...rest } = b;
  const set = { ...values(rest), ...(archived !== undefined ? { archived } : {}) };
  if (!Object.keys(set).length) throw badRequest("nothing_to_change");
  const [row] = await tx.update(tables.transporterRateCards).set(set).where(eq(tables.transporterRateCards.id, id)).returning();
  if (!row) throw notFound();
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "transporter_rate_card", entityId: id, after: set, ip: actor.ip });
  return row;
}

const asCard = (c: typeof tables.transporterRateCards.$inferSelect): RateCard => ({
  id: c.id, transporter: c.transporter, zone: c.zone, basis: c.basis as RateBasis, minQty: c.minQty, maxQty: c.maxQty, rate: c.rate, minCharge: c.minCharge, gstRate: c.gstRate,
  validFrom: c.validFrom, validTo: c.validTo, archived: c.archived,
});

/** What the rate cards say a consignment should cost, or null when no card fits. The caller can use it or type something else. */
export async function suggestLrFreight(tx: Tx, q: { transporter: string; destination?: string | null | undefined; weightKg?: string | null | undefined; packages?: number | null | undefined; date: string }) {
  const cards = (await listRateCards(tx)).map(asCard);
  const hit = suggestFreight(cards, q);
  return hit ? { cardId: hit.card.id, freight: hit.freight, gstRate: hit.gstRate, basis: hit.card.basis, rate: hit.card.rate, zone: hit.card.zone, zoneMatched: hit.zoneMatched } : null;
}
