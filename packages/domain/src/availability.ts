import { dec, type Dec, type DecimalInput } from "./money.js";

/**
 * What can be promised to a customer, and when. These rules are pure; the API reads the stock, reservations and purchase orders
 * and applies them.
 *
 * A purchase order line that has not arrived counts on the date the supplier confirmed, or on the expected date when nobody has
 * confirmed. One that is past its expected date and was never confirmed counts for nothing: nobody has said it is still coming.
 * One with no date at all cannot be placed on a day, so it is reported apart and never added to a dated total.
 */
export interface IncomingLot { id: string; qty: DecimalInput; expectedOn: string | null; confirmedOn: string | null }

export const incomingDate = (l: Pick<IncomingLot, "expectedOn" | "confirmedOn">): string | null => l.confirmedOn ?? l.expectedOn;

/** Past its expected date, with no confirmed date: the goods are not counted. */
export const isStaleIncoming = (l: Pick<IncomingLot, "expectedOn" | "confirmedOn">, today: string): boolean =>
  !l.confirmedOn && !!l.expectedOn && l.expectedOn < today;

export interface AvailabilityInput {
  onHand: DecimalInput;
  /** Of the stock on hand, what sits in a quality-hold warehouse. */
  held: DecimalInput;
  reserved: DecimalInput;
  incoming: IncomingLot[];
  today: string;
  asOf: string;
}

export interface Availability {
  onHand: string; held: string; reserved: string; free: string;
  incomingByDate: { date: string; qty: string }[];
  incomingByAsOf: string;
  undatedIncoming: string;
  staleIncoming: string;
  availableOnDate: string;
}

const nonNeg = (d: Dec) => (d.gt(0) ? d : dec(0));

export function availableToPromise(i: AvailabilityInput): Availability {
  const onHand = dec(i.onHand), held = dec(i.held), reserved = dec(i.reserved);
  // Reserved stock is a subset of what the open orders want, so it is taken off once, here; open-order quantity is never taken off as well.
  const free = nonNeg(onHand.minus(held).minus(reserved));
  const byDate = new Map<string, Dec>();
  let undated = dec(0), stale = dec(0), upToAsOf = dec(0);
  for (const lot of i.incoming) {
    const qty = dec(lot.qty);
    if (!qty.gt(0)) continue;
    if (isStaleIncoming(lot, i.today)) { stale = stale.plus(qty); continue; }
    const date = incomingDate(lot);
    if (!date) { undated = undated.plus(qty); continue; }
    byDate.set(date, (byDate.get(date) ?? dec(0)).plus(qty));
    if (date <= i.asOf) upToAsOf = upToAsOf.plus(qty);
  }
  return {
    onHand: onHand.toFixed(4), held: held.toFixed(4), reserved: reserved.toFixed(4), free: free.toFixed(4),
    incomingByDate: [...byDate].sort(([a], [b]) => a.localeCompare(b)).map(([date, qty]) => ({ date, qty: qty.toFixed(4) })),
    incomingByAsOf: upToAsOf.toFixed(4), undatedIncoming: undated.toFixed(4), staleIncoming: stale.toFixed(4),
    availableOnDate: free.plus(upToAsOf).toFixed(4),
  };
}

export interface PromiseDemand { lineId: string; orderId: string; itemId: string; deliverBy: string | null; short: DecimalInput }
export interface PromiseSupply { id: string; itemId: string; qty: DecimalInput; /** The day it can be had; null when no date is known. */ date: string | null; source: "stock" | "po" }
export interface PromiseAllocation { lineId: string; supplyId: string; source: "stock" | "po"; qty: string; date: string | null }
export interface PromiseLine { lineId: string; short: string; covered: string; unmet: string; /** The day the whole covered quantity is in hand; null when nothing is covered or a covering lot has no date. */ promisedOn: string | null; undated: boolean }

/**
 * Shares free stock and incoming purchase-order quantity among the lines that are short, earliest delivery date first (a line with
 * no date goes last, then by line id so the result never depends on the order of the input). Each lot of supply is handed out once,
 * so one purchase order quantity cannot be counted as covering two orders. Within an item, stock in hand is used before goods on
 * order, and earlier arrivals before later ones.
 */
export function allocateIncoming(demands: PromiseDemand[], supplies: PromiseSupply[]): { allocations: PromiseAllocation[]; lines: PromiseLine[] } {
  const left = new Map(supplies.map((s) => [s.id, dec(s.qty)]));
  const byItem = new Map<string, PromiseSupply[]>();
  for (const s of supplies) byItem.set(s.itemId, [...(byItem.get(s.itemId) ?? []), s]);
  const rank = (s: PromiseSupply) => (s.source === "stock" ? 0 : 1);
  for (const list of byItem.values()) {
    list.sort((a, b) => rank(a) - rank(b) || (a.date ?? "9999-12-31").localeCompare(b.date ?? "9999-12-31") || a.id.localeCompare(b.id));
  }
  const ordered = [...demands].sort((a, b) => (a.deliverBy ?? "9999-12-31").localeCompare(b.deliverBy ?? "9999-12-31") || a.lineId.localeCompare(b.lineId));
  const allocations: PromiseAllocation[] = [];
  const outcomes = new Map<string, PromiseLine>();
  for (const d of ordered) {
    let need = dec(d.short);
    const want = need;
    let promisedOn: string | null = null, undated = false, covered = dec(0);
    for (const s of byItem.get(d.itemId) ?? []) {
      if (!need.gt(0)) break;
      const have = left.get(s.id) ?? dec(0);
      if (!have.gt(0)) continue;
      const take = need.lt(have) ? need : have;
      left.set(s.id, have.minus(take));
      need = need.minus(take);
      covered = covered.plus(take);
      allocations.push({ lineId: d.lineId, supplyId: s.id, source: s.source, qty: take.toFixed(4), date: s.date });
      if (s.date === null) undated = true;
      else if (promisedOn === null || s.date > promisedOn) promisedOn = s.date;
    }
    outcomes.set(d.lineId, {
      lineId: d.lineId, short: want.toFixed(4), covered: covered.toFixed(4), unmet: nonNeg(need).toFixed(4),
      promisedOn: undated ? null : promisedOn, undated,
    });
  }
  return { allocations, lines: demands.map((d) => outcomes.get(d.lineId)!) };
}
