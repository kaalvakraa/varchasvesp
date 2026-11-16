import { dec, money, type DecimalInput } from "./money.js";
import { rankQuotes, type Quote } from "./quotes.js";

/**
 * A request for quotation with several lines sent to several suppliers. For each line the answers are ranked as one item's quotes are.
 * For the whole request, each supplier's basket is what it would cost if every line went to them, and counts as complete only when they
 * quoted every line with an answer that can be used (in date, and with a minimum within the quantity wanted).
 */
export interface RfqLineView { lineId: string; itemId: string; qty: DecimalInput }
export interface RfqAnswer extends Quote { lineId: string; supplierId: string }

export function rfqGrid(lines: RfqLineView[], answers: RfqAnswer[], today: string) {
  const rows = lines.map((l) => {
    const mine = answers.filter((a) => a.lineId === l.lineId);
    const ranked = rankQuotes(mine, today, null, l.qty).map((r) => ({ ...r, supplierId: mine.find((m) => m.id === r.id)!.supplierId }));
    return { lineId: l.lineId, itemId: l.itemId, qty: dec(l.qty).toFixed(4), quotes: ranked, cheapestId: ranked.find((q) => q.cheapest)?.id ?? null };
  });
  const suppliers = [...new Set(answers.map((a) => a.supplierId))];
  const baskets = suppliers.map((supplierId) => {
    let total = dec(0);
    let complete = true;
    let quoted = 0;
    for (const r of rows) {
      const q = r.quotes.find((x) => x.supplierId === supplierId);
      if (!q || q.expired || q.belowMoq) { complete = false; continue; }
      total = total.plus(dec(q.landed).times(r.qty));
      quoted++;
    }
    return { supplierId, total: money(total), complete, quotedLines: quoted };
  }).sort((a, b) => Number(b.complete) - Number(a.complete) || Number(a.total) - Number(b.total));
  const cheapestWhole = baskets.find((b) => b.complete)?.supplierId ?? null;
  return { rows, baskets, cheapestWholeSupplierId: cheapestWhole };
}
export type RfqGrid = ReturnType<typeof rfqGrid>;

/** Awards on one line may split the quantity between suppliers but never exceed it, and each award must be within its quote's minimum. */
export function checkAwards(line: { qty: DecimalInput }, awards: { qty: DecimalInput; minQty: DecimalInput | null }[]): "ok" | "over_awarded" | "below_quote_moq" | "qty_must_be_positive" {
  let sum = dec(0);
  for (const a of awards) {
    if (!dec(a.qty).gt(0)) return "qty_must_be_positive";
    if (a.minQty !== null && dec(a.qty).lt(a.minQty)) return "below_quote_moq";
    sum = sum.plus(a.qty);
  }
  return sum.gt(line.qty) ? "over_awarded" : "ok";
}
