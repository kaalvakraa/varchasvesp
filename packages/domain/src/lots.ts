import { dec, round2, type Dec, type DecimalInput } from "./money.js";

/**
 * Lots from the stock ledger. Every incoming row is a lot with what it cost; every outgoing row uses the oldest lots first, or only
 * the lots of the batch it names when that batch has stock. The last piece of a lot takes whatever cost is left in it, so the cost
 * that leaves a lot always adds up to what went in. Stock that goes out before it comes in is uncosted until a later receipt covers it.
 */
export interface LotEvent {
  id: number;
  qtyIn: DecimalInput;
  qtyOut: DecimalInput;
  batchNo?: string | null | undefined;
  /** Incoming rows: the exact cost of the whole lot, when it is known (landed cost to the paisa). Otherwise qty x unitCost. */
  totalCost?: DecimalInput | null | undefined;
  unitCost?: DecimalInput | undefined;
  /**
   * Incoming rows that are a return: the lots the goods were sold from, and how much of the return goes back into each (quantity and the cost
   * that left with it). What does not fit (a lot that is not in this store, or already full) becomes a lot of its own at the cost it left at.
   */
  restore?: LotRestore[] | undefined;
}

export interface LotRestore { lotLedgerId: number; qty: DecimalInput; cost: DecimalInput }
/** What a return put back into which lot. */
export interface LotRestored { returnLedgerId: number; lotLedgerId: number; qty: string; cost: string }

export interface LotState { ledgerId: number; batchNo: string | null; qtyReceived: string; totalCost: string; unitCost: string; qtyRemaining: string }
export interface LotConsumption { lotLedgerId: number | null; outLedgerId: number; qty: string; cost: string; uncosted: boolean }

interface Live { ledgerId: number; batchNo: string | null; qty: Dec; cost: Dec; left: Dec; costLeft: Dec }

export function replayLots(events: LotEvent[]): { lots: LotState[]; consumptions: LotConsumption[]; restored: LotRestored[] } {
  const lots: Live[] = [];
  const consumptions: LotConsumption[] = [];
  const restored: LotRestored[] = [];
  const deficits: { outId: number; qty: Dec }[] = [];

  const take = (lot: Live, want: Dec, outId: number) => {
    const qty = lot.left.lte(want) ? lot.left : want;
    const cost = qty.eq(lot.left) ? lot.costLeft : round2(lot.costLeft.times(qty).div(lot.left));
    lot.left = lot.left.minus(qty);
    lot.costLeft = lot.costLeft.minus(cost);
    consumptions.push({ lotLedgerId: lot.ledgerId, outLedgerId: outId, qty: qty.toFixed(4), cost: cost.toFixed(2), uncosted: false });
    return qty;
  };

  for (const e of events) {
    const qIn = dec(e.qtyIn).toDecimalPlaces(4), qOut = dec(e.qtyOut).toDecimalPlaces(4);
    if (qIn.gt(0)) {
      let total = e.totalCost !== null && e.totalCost !== undefined ? round2(e.totalCost) : round2(qIn.times(e.unitCost ?? 0));
      let inQty = qIn;
      // A return goes back into the lots its goods were sold from, so those lots show what is really left of them.
      for (const r of e.restore ?? []) {
        const lot = lots.find((l) => l.ledgerId === r.lotLedgerId);
        if (!lot || inQty.lte(0)) continue;
        const room = lot.qty.minus(lot.left);
        const put = dec(r.qty).toDecimalPlaces(4);
        const qty = put.lte(room) ? put : room;
        if (!qty.gt(0) || qty.gt(inQty)) continue;
        const cost = qty.eq(put) ? round2(r.cost) : round2(dec(r.cost).times(qty).div(put));
        lot.left = lot.left.plus(qty);
        lot.costLeft = lot.costLeft.plus(cost);
        inQty = inQty.minus(qty);
        total = total.minus(cost);
        restored.push({ returnLedgerId: e.id, lotLedgerId: lot.ledgerId, qty: qty.toFixed(4), cost: cost.toFixed(2) });
      }
      if (!inQty.gt(0)) continue;
      const lot: Live = { ledgerId: e.id, batchNo: e.batchNo ?? null, qty: inQty, cost: total, left: inQty, costLeft: total };
      lots.push(lot);
      // Stock that went out before this came in is now covered by it.
      while (deficits.length && lot.left.gt(0)) {
        const d = deficits[0]!;
        const used = take(lot, d.qty, d.outId);
        const row = consumptions.findIndex((c) => c.outLedgerId === d.outId && c.uncosted);
        if (row >= 0) {
          const unc = consumptions[row]!;
          const remaining = dec(unc.qty).minus(used);
          if (remaining.gt(0)) unc.qty = remaining.toFixed(4); else consumptions.splice(row, 1);
        }
        d.qty = d.qty.minus(used);
        if (d.qty.lte(0)) deficits.shift();
      }
    } else if (qOut.gt(0)) {
      let need = qOut;
      const named = e.batchNo ? lots.filter((l) => l.batchNo === e.batchNo && l.left.gt(0)) : [];
      for (const lot of named.length ? named : lots) {
        if (need.lte(0)) break;
        if (lot.left.lte(0)) continue;
        need = need.minus(take(lot, need, e.id));
      }
      // A named batch that ran short continues into the other lots, oldest first.
      if (named.length && need.gt(0)) {
        for (const lot of lots) {
          if (need.lte(0)) break;
          if (lot.left.gt(0)) need = need.minus(take(lot, need, e.id));
        }
      }
      if (need.gt(0)) {
        consumptions.push({ lotLedgerId: null, outLedgerId: e.id, qty: need.toFixed(4), cost: "0.00", uncosted: true });
        deficits.push({ outId: e.id, qty: need });
      }
    }
  }
  return {
    lots: lots.map((l) => ({
      ledgerId: l.ledgerId, batchNo: l.batchNo, qtyReceived: l.qty.toFixed(4), totalCost: l.cost.toFixed(2),
      unitCost: l.qty.gt(0) ? l.cost.div(l.qty).toFixed(4) : "0.0000", qtyRemaining: l.left.toFixed(4),
    })),
    consumptions,
    restored,
  };
}
