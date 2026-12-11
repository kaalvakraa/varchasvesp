import { dec, type Dec } from "@varchasv/domain";

/**
 * Counter-screen money, worked out with the same decimal type the server uses (DEV-027).
 * Floating point made a discount of exactly the limit look 0.000000000000002% over it, and
 * needed 0.001 / 0.004 fudges elsewhere; here every figure is exact and shown to the paisa.
 */
type Line = { itemId: string; qty: string; price?: string | undefined; discount?: string | undefined };
type Item = { id: string; saleRate: string };
type Limits = { allowRateChange?: boolean | undefined; maxLineDiscountPct?: string | null | undefined; maxBillDiscountPct?: string | null | undefined };

/** A typed amount: blank or unreadable counts as zero, as the old `Number(x || 0)` did. */
const amt = (x: string | number | undefined | null): Dec => {
  if (x === undefined || x === null || x === "") return dec(0);
  try { return dec(x); } catch { return dec(0); }
};
const min = (a: Dec, b: Dec) => (a.lt(b) ? a : b);
const atLeast0 = (a: Dec) => (a.isNeg() ? dec(0) : a);

/** Sum of amounts, as a two-decimal string. */
export const addMoney = (...xs: (string | undefined | null)[]) => xs.reduce<Dec>((s, x) => s.plus(amt(x)), dec(0)).toFixed(2);

/** Which counter limits a cart breaks. Same rule as the server (`services/pos.ts`): strictly over the percentage. */
export function limitsBroken(lines: Line[], items: Item[], billDiscount: string, s: Limits) {
  const out: ("rate" | "line_discount" | "bill_discount")[] = [];
  let net = dec(0);
  for (const l of lines) {
    const it = items.find((x) => x.id === l.itemId);
    if (!it) continue;
    const price = amt(l.price ?? it.saleRate);
    const gross = price.times(amt(l.qty));
    const discount = amt(l.discount);
    net = net.plus(gross).minus(discount);
    if (l.price !== undefined && !price.eq(amt(it.saleRate)) && !s.allowRateChange && !out.includes("rate")) out.push("rate");
    if (s.maxLineDiscountPct != null && gross.gt(0) && discount.div(gross).times(100).gt(s.maxLineDiscountPct) && !out.includes("line_discount")) out.push("line_discount");
  }
  if (s.maxBillDiscountPct != null && net.gt(0) && amt(billDiscount).div(net).times(100).gt(s.maxBillDiscountPct)) out.push("bill_discount");
  return out;
}

/**
 * The payment side of a bill: exchange credit pays first (as the server applies it), then gift
 * vouchers, then the tenders typed in. All amounts are two-decimal strings.
 */
export function tender(a: { total: string; exchangeCredit: string | null; vouchers: string[]; payments: string[] }) {
  const total = amt(a.total);
  const vTotal = a.vouchers.reduce<Dec>((s, v) => s.plus(amt(v)), dec(0));
  const credit = a.exchangeCredit != null ? amt(a.exchangeCredit) : null;
  const exUsed = credit ? min(credit, total) : dec(0);
  const left = atLeast0(total.minus(exUsed).minus(vTotal));
  const paid = a.payments.reduce<Dec>((s, p) => s.plus(amt(p)), dec(0));
  return {
    vTotal: vTotal.toFixed(2), exUsed: exUsed.toFixed(2), toPay: left.toFixed(2), paid: paid.toFixed(2),
    due: atLeast0(left.minus(paid)).toFixed(2),
    voucherOverBill: vTotal.plus(exUsed).gt(total),
    creditLeft: credit ? atLeast0(credit.minus(exUsed)).toFixed(2) : "0.00",
    /** How much a voucher with this balance may take off what is left. */
    voucherRoom: (balance: string) => min(amt(balance), left).toFixed(2),
  };
}
