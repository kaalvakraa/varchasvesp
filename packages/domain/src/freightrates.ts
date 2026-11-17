import { dec, round2, type DecimalInput } from "./money.js";

/**
 * Transporter rate cards and GST on freight. A card says what a transporter charges to a destination or zone: per kg, per carton or a flat rate for the
 * consignment, for a band of weight (or cartons), with a minimum charge and the GST on it. The suggestion is only a starting point for a new LR; whoever
 * enters the LR can type a different freight. GST on freight we paid is input credit, so it is booked as input tax and is not part of the cost of the goods.
 */
export type RateBasis = "kg" | "carton" | "flat";

export interface RateCard {
  id: string; transporter: string; zone: string | null; basis: RateBasis;
  minQty: DecimalInput; maxQty: DecimalInput | null; rate: DecimalInput; minCharge: DecimalInput; gstRate: DecimalInput;
  validFrom: string | null; validTo: string | null; archived: boolean;
}

export interface FreightQuery { transporter: string; destination?: string | null | undefined; weightKg?: DecimalInput | null | undefined; packages?: number | null | undefined; date: string }

const same = (a: string | null | undefined, b: string | null | undefined) => (a ?? "").trim().toLowerCase() === (b ?? "").trim().toLowerCase();

/** What one card charges for a consignment, or null when the card cannot price it (it needs a weight that is not known). */
export function cardFreight(card: Pick<RateCard, "basis" | "rate" | "minCharge">, q: Pick<FreightQuery, "weightKg" | "packages">): string | null {
  const kg = q.weightKg === null || q.weightKg === undefined || q.weightKg === "" ? null : dec(q.weightKg);
  let raw;
  if (card.basis === "kg") { if (!kg || !kg.gt(0)) return null; raw = kg.times(card.rate); }
  else if (card.basis === "carton") { if (!q.packages || q.packages < 1) return null; raw = dec(q.packages).times(card.rate); }
  else raw = dec(card.rate);
  const floor = dec(card.minCharge);
  const charged = round2(raw);
  return (charged.lt(floor) ? floor : charged).toFixed(2);
}

/** The band a card covers is measured in cartons for a carton rate, and in kg for the others. */
const bandQty = (card: RateCard, q: FreightQuery) => (card.basis === "carton" ? dec(q.packages ?? 0) : dec(q.weightKg ?? 0));

export function suggestFreight(cards: RateCard[], q: FreightQuery): { card: RateCard; freight: string; gstRate: string; zoneMatched: boolean } | null {
  const hits: { card: RateCard; freight: string; zone: boolean }[] = [];
  for (const card of cards) {
    if (card.archived || !same(card.transporter, q.transporter)) continue;
    if (card.validFrom && q.date < card.validFrom) continue;
    if (card.validTo && q.date > card.validTo) continue;
    const zone = !!card.zone && same(card.zone, q.destination);
    if (card.zone && !zone) continue;
    const qty = bandQty(card, q);
    if (qty.lt(card.minQty) || (card.maxQty !== null && qty.gt(card.maxQty))) continue;
    const freight = cardFreight(card, q);
    if (freight === null) continue;
    hits.push({ card, freight, zone });
  }
  // A card for the destination beats a general one; within those, the band that starts higher (the narrower one) wins, then the newer start date.
  hits.sort((a, b) => Number(b.zone) - Number(a.zone) || dec(b.card.minQty).comparedTo(a.card.minQty) || (b.card.validFrom ?? "").localeCompare(a.card.validFrom ?? ""));
  const best = hits[0];
  return best ? { card: best.card, freight: best.freight, gstRate: dec(best.card.gstRate).toFixed(2), zoneMatched: best.zone } : null;
}

export interface FreightTax { cgst: string; sgst: string; igst: string; total: string; intra: boolean }

/**
 * GST on freight: CGST and SGST (UTGST where the business is in a Union Territory) when the transporter and the business are in the same state, IGST
 * otherwise. With no state recorded for the transporter the supply is taken as within the state. The two halves add up to the tax to the paisa.
 */
export function freightGst(freight: DecimalInput, gstRate: DecimalInput, supplierState: string | null | undefined, businessState: string): FreightTax {
  const tax = round2(dec(freight).times(gstRate).div(100));
  const intra = !supplierState || supplierState === businessState;
  if (!tax.gt(0)) return { cgst: "0.00", sgst: "0.00", igst: "0.00", total: "0.00", intra };
  if (!intra) return { cgst: "0.00", sgst: "0.00", igst: tax.toFixed(2), total: tax.toFixed(2), intra };
  const half = round2(tax.div(2));
  return { cgst: half.toFixed(2), sgst: tax.minus(half).toFixed(2), igst: "0.00", total: tax.toFixed(2), intra };
}
