import { dec, money, type DecimalInput } from "./money.js";

/**
 * Supplier quotes for one item, side by side. The estimated landed cost per piece is the quoted rate plus the freight and
 * other costs the buyer expects on it, before GST (recoverable GST is not a cost). A quote that gives no extra cost takes the
 * supplier's usual freight per piece from their profile, and says so. Quotes past their validity are shown but never ranked, a
 * quote whose minimum quantity is above what is wanted ranks below those that can supply it, and the cheapest of the rest is marked.
 */
export interface Quote {
  id: string; supplier: string; rate: DecimalInput; extraCost: DecimalInput;
  minQty: DecimalInput | null; leadDays: number | null; validUntil: string | null; quotedOn: string;
  /** The supplier's usual freight per piece, used when the quote has no extra cost of its own. */
  profileFreight?: DecimalInput | null;
}

export interface RankedQuote extends Quote {
  landed: string;
  expired: boolean;
  /** The quote's minimum quantity is more than the quantity wanted. */
  belowMoq: boolean;
  /** The extra cost was not on the quote; the supplier's usual freight was used. */
  freightEstimated: boolean;
  /** Dearer than the cheapest valid quote, in percent (0 for the cheapest). Null for an expired quote. */
  overCheapestPct: string | null;
  /** Landed cost against the last price actually paid, in percent (negative: cheaper). Null when nothing was bought before. */
  vsLastPaidPct: string | null;
  cheapest: boolean;
}

export function rankQuotes(quotes: Quote[], today: string, lastPaid: DecimalInput | null, wantedQty: DecimalInput | null = null): RankedQuote[] {
  const rows = quotes.map((q) => {
    const estimated = dec(q.extraCost).isZero() && q.profileFreight != null && dec(q.profileFreight).gt(0);
    const landed = dec(q.rate).plus(estimated ? q.profileFreight! : q.extraCost);
    const belowMoq = wantedQty !== null && q.minQty !== null && dec(q.minQty).gt(wantedQty);
    return { q, landed, estimated, belowMoq, expired: !!q.validUntil && q.validUntil < today };
  });
  const rankable = rows.filter((r) => !r.expired && !r.belowMoq);
  const low = rankable.length ? rankable.reduce((m, r) => (r.landed.lt(m) ? r.landed : m), rankable[0]!.landed) : null;
  const tier = (r: { expired: boolean; belowMoq: boolean }) => (r.expired ? 2 : r.belowMoq ? 1 : 0);
  return rows
    .map(({ q, landed, estimated, belowMoq, expired }): RankedQuote => ({
      ...q, landed: money(landed), expired, belowMoq, freightEstimated: estimated,
      overCheapestPct: expired || belowMoq || low === null || low.isZero() ? null : landed.minus(low).div(low).times(100).toDecimalPlaces(1).toFixed(1),
      vsLastPaidPct: lastPaid === null || dec(lastPaid).isZero() ? null : landed.minus(lastPaid).div(lastPaid).times(100).toDecimalPlaces(1).toFixed(1),
      cheapest: !expired && !belowMoq && low !== null && landed.eq(low),
    }))
    .sort((a, b) => tier(a) - tier(b) || Number(a.landed) - Number(b.landed) || (a.leadDays ?? 9999) - (b.leadDays ?? 9999) || a.supplier.localeCompare(b.supplier));
}
