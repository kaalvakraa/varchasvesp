"use client";

import { Plus, Search, Trash2 } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useMemo, useRef, useState } from "react";
import { applySchemes, loyaltyRedeemable, posBill, promoDiscounts, settlePayments, type CouponRule, type PayMode, type Scheme } from "@varchasv/domain";
import { ApiError, api } from "@/lib/client-api";
import { errorText } from "@/lib/error-text";
import { localName, rupees, todayIso } from "@/lib/format";
import { Alert, Button, Field, Input, Select } from "../ui";

export const POS_NS = ["pos.errors", "pos.promo.errors", "sales.errors", "items.errors"];

export interface PosItem {
  id: string; name: string; nameHi: string | null; kind: "goods" | "service"; archived: boolean; uom: string;
  saleRate: string; gstRate: string; cessRate: string; barcode: string | null; sku: string | null; gstSlab?: string | null; slabPieces?: number;
}
export interface PosSettings {
  pricesIncludeTax: boolean; serviceChargePct: string; serviceChargeGstRate: string; restaurant: boolean;
  loyaltyEnabled: boolean; loyaltyPointsPer100: number; loyaltyPointValue: string; loyaltyMaxRedeemPct: string; receiptFooter: string | null; referralPoints?: number;
  /** Switched-on store schemes, resolved to item ids (the server applies the same ones). */
  schemes?: Scheme[];
}
export interface CartLine { itemId: string; qty: string; note?: string }
export interface Bill { id: string; number: string; total: string; change: string; loyaltyEarned: number }
type Customer = { id: string; name: string; nameHi: string | null };


/** Search box that adds on Enter: an exact barcode or SKU first, else the first name match. */
export function ItemSearch({ items, onAdd }: { items: PosItem[]; onAdd: (id: string) => void }) {
  const t = useTranslations();
  const locale = useLocale();
  const [q, setQ] = useState("");
  const ref = useRef<HTMLInputElement>(null);
  const active = items.filter((i) => !i.archived);
  const s = q.trim().toLowerCase();
  const matches = s ? active.filter((i) => i.name.toLowerCase().includes(s) || (i.nameHi ?? "").includes(s) || i.barcode === s || (i.sku ?? "").toLowerCase() === s) : active;
  const add = (id: string) => { onAdd(id); setQ(""); ref.current?.focus(); };
  return (
    <div className="flex flex-col gap-3">
      <div className="relative">
        <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted" aria-hidden />
        <Input ref={ref} value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("pos.billing.search")} aria-label={t("pos.billing.search")} className="pl-9" autoFocus
          onKeyDown={(e) => {
            if (e.key !== "Enter") return;
            e.preventDefault();
            const exact = active.find((i) => i.barcode === q.trim() || (i.sku && i.sku.toLowerCase() === s));
            const hit = exact ?? matches[0];
            if (hit) add(hit.id);
          }} />
      </div>
      <div className="grid max-h-[60vh] grid-cols-2 gap-2 overflow-y-auto sm:grid-cols-3 2xl:grid-cols-4">
        {matches.slice(0, 60).map((i) => (
          <button key={i.id} type="button" onClick={() => add(i.id)} className="flex min-h-16 flex-col items-start justify-between rounded-lg border border-border bg-surface p-2.5 text-left text-sm hover:border-primary hover:bg-primary-soft">
            <span className="line-clamp-2 font-medium">{localName(i, locale)}</span>
            <span className="num text-muted">{rupees(i.saleRate)}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

/** Editable cart lines. */
export function CartTable({ lines, items, onChange, notes }: { lines: CartLine[]; items: PosItem[]; onChange: (l: CartLine[]) => void; notes?: boolean }) {
  const t = useTranslations();
  const locale = useLocale();
  const set = (i: number, patch: Partial<CartLine>) => onChange(lines.map((l, j) => (j === i ? { ...l, ...patch } : l)));
  if (!lines.length) return <p className="py-6 text-center text-sm text-muted">{t("pos.billing.empty")}</p>;
  return (
    <ul className="divide-y divide-border">
      {lines.map((l, i) => {
        const it = items.find((x) => x.id === l.itemId);
        return (
          <li key={`${l.itemId}-${i}`} className="flex flex-wrap items-center gap-2 py-2 text-sm">
            <span className="min-w-0 flex-1">
              <span className="block truncate font-medium">{it ? localName(it, locale) : ""}</span>
              <span className="num text-xs text-muted">{rupees(it?.saleRate ?? 0)} · {Number(it?.gstRate ?? 0)}%</span>
            </span>
            <div className="flex items-center">
              <button type="button" className="size-8 rounded-l-md border border-border hover:bg-surface-2" onClick={() => (Number(l.qty) <= 1 ? onChange(lines.filter((_, j) => j !== i)) : set(i, { qty: String(Number(l.qty) - 1) }))} aria-label="−">−</button>
              <Input value={l.qty} onChange={(e) => set(i, { qty: e.target.value })} inputMode="decimal" className="num h-8 w-14 rounded-none text-center" aria-label={t("pos.billing.qty")} />
              <button type="button" className="size-8 rounded-r-md border border-border hover:bg-surface-2" onClick={() => set(i, { qty: String(Number(l.qty) + 1) })} aria-label="+">+</button>
            </div>
            <span className="num w-20 text-right">{rupees(Number(l.qty || 0) * Number(it?.saleRate ?? 0))}</span>
            <button type="button" onClick={() => onChange(lines.filter((_, j) => j !== i))} className="rounded-md p-1.5 text-muted hover:text-danger" title={t("common.remove")}><Trash2 className="size-4" aria-hidden /></button>
            {notes ? <Input value={l.note ?? ""} onChange={(e) => set(i, { note: e.target.value })} placeholder={t("pos.tables.note")} maxLength={80} className="h-8 basis-full text-xs" /> : null}
          </li>
        );
      })}
    </ul>
  );
}

export const addToCart = (lines: CartLine[], itemId: string) => {
  const i = lines.findIndex((l) => l.itemId === itemId && !l.note);
  return i >= 0 ? lines.map((l, j) => (j === i ? { ...l, qty: String(Number(l.qty) + 1) } : l)) : [...lines, { itemId, qty: "1" }];
};

/**
 * Totals, customer, loyalty and split payment for a bill. It works the bill out with the same
 * domain function the server uses, then sends the bill; the server's figures are the ones kept.
 */
export function Checkout({ lines, items, settings, customers, submit, onDone, voucherCode: initialVoucher }: {
  lines: CartLine[]; items: PosItem[]; settings: PosSettings; customers: Customer[]; voucherCode?: string | undefined;
  submit: (body: Record<string, unknown>) => Promise<Bill>; onDone: (b: Bill) => void;
}) {
  const t = useTranslations();
  const locale = useLocale();
  const [discount, setDiscount] = useState("");
  const [service, setService] = useState(true);
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [balance, setBalance] = useState<number | null>(null);
  const [redeem, setRedeem] = useState("");
  const [accountId, setAccountId] = useState("");
  const [payments, setPayments] = useState<{ mode: PayMode; amount: string; reference: string }[]>([{ mode: "cash", amount: "", reference: "" }]);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  // Coupon, discount card and gift vouchers (checked with the server as they are entered; the bill checks again).
  const [couponCode, setCouponCode] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [coupon, setCoupon] = useState<(CouponRule & { code: string }) | null>(null);
  const [card, setCard] = useState<{ number: string; holder: string; pct: string } | null>(null);
  const [promoError, setPromoError] = useState<string | null>(null);
  const [voucherCode, setVoucherCode] = useState(initialVoucher ?? "");
  const [vouchers, setVouchers] = useState<{ code: string; amount: string; balance: string }[]>([]);
  const [referredBy, setReferredBy] = useState("");
  const rule = { pointsPer100: settings.loyaltyPointsPer100, pointValue: settings.loyaltyPointValue, maxRedeemPct: settings.loyaltyMaxRedeemPct };

  const billed = lines.filter((l) => Number(l.qty) > 0).map((l) => ({ l, it: items.find((i) => i.id === l.itemId)! }));
  const offers = applySchemes(billed.map(({ l, it }) => ({ itemId: it.id, qty: l.qty, price: it.saleRate })), settings.schemes ?? [], todayIso());
  const priced = billed.map(({ l, it }, i) => ({
    qty: l.qty, price: it.saleRate, gstRate: it.gstRate, cessRate: it.cessRate, gstSlab: it.gstSlab, slabPieces: it.slabPieces, discount: offers.discounts[i],
  }));
  const opts = { inclusive: settings.pricesIncludeTax, date: todayIso(), serviceChargePct: service ? settings.serviceChargePct : "0", serviceChargeGstRate: settings.serviceChargeGstRate };
  const calc = useMemo(() => {
    try {
      // Same order as the server: card and coupon on the bill after schemes and the bill discount, then points.
      let off = { card: "0.00", coupon: "0.00" };
      let promoErr: string | null = null;
      if (card || coupon) {
        const pre = posBill(priced, { ...opts, billDiscount: discount || "0" });
        try { off = promoDiscounts((Number(pre.total) - Number(pre.serviceCharge.total)).toFixed(2), card, coupon); } catch (e) { promoErr = (e as Error).message; }
      }
      const promoTotal = Number(off.card) + Number(off.coupon);
      const before = posBill(priced, { ...opts, billDiscount: (Number(discount || 0) + promoTotal).toFixed(2) });
      const can = balance ? loyaltyRedeemable(balance, before.total, rule) : { points: 0, value: "0.00" };
      const pts = Math.min(Number(redeem || 0), can.points);
      const bill = posBill(priced, { ...opts, billDiscount: (Number(discount || 0) + promoTotal + pts * Number(settings.loyaltyPointValue)).toFixed(2) });
      return { bill, can, pts, off, promoErr, err: null as string | null };
    } catch (e) { return { bill: null, can: { points: 0, value: "0.00" }, pts: 0, off: { card: "0.00", coupon: "0.00" }, promoErr: null, err: (e as Error).message }; }
  }, [JSON.stringify(priced), discount, service, balance, redeem, coupon, card]); // eslint-disable-line react-hooks/exhaustive-deps

  const total = calc.bill?.total ?? "0";
  const vTotal = vouchers.reduce((s, v) => s + Number(v.amount), 0);
  const toPay = Math.max(0, Number(total) - vTotal);
  const paid = payments.reduce((s, p) => s + Number(p.amount || 0), 0);
  let settle: { change: string } | null = null;
  try {
    if (vTotal > Number(total)) throw new Error("voucher_more_than_bill");
    settle = settlePayments(toPay.toFixed(2), payments.filter((p) => Number(p.amount) > 0).map((p) => ({ mode: p.mode, amount: p.amount })));
  } catch { settle = null; }

  const promoText = (err: unknown) => {
    const code = err instanceof ApiError ? err.code : typeof err === "string" ? err : "generic";
    return t.has(`pos.promo.errors.${code}`) ? t(`pos.promo.errors.${code}`) : t("auth.errors.generic");
  };
  async function checkPromo(kind: "coupon" | "card") {
    const v = (kind === "coupon" ? couponCode : cardNumber).trim();
    setPromoError(null);
    if (!v) { if (kind === "coupon") setCoupon(null); else setCard(null); return; }
    try {
      const r = await api<{ coupon: (CouponRule & { code: string }) | null; card: { number: string; holder: string; pct: string } | null }>(`/pos/promo?${kind}=${encodeURIComponent(v)}`);
      if (kind === "coupon") setCoupon(r.coupon); else setCard(r.card);
    } catch (err) {
      if (kind === "coupon") setCoupon(null); else setCard(null);
      setPromoError(promoText(err));
    }
  }
  async function addVoucher() {
    const code = voucherCode.trim().toUpperCase();
    setPromoError(null);
    if (!code || vouchers.some((v) => v.code === code)) return;
    try {
      const v = await api<{ code: string; balance: string; status: string; expiresOn: string }>(`/gift-vouchers/${encodeURIComponent(code)}`);
      if (v.status !== "active" || v.expiresOn < todayIso()) { setPromoError(promoText("voucher_not_usable")); return; }
      const amount = Math.min(Number(v.balance), Math.max(0, Number(total) - vTotal));
      if (amount <= 0) return;
      setVouchers([...vouchers, { code: v.code, balance: v.balance, amount: amount.toFixed(2) }]);
      setVoucherCode("");
    } catch (err) { setPromoError(promoText(err instanceof ApiError && err.status === 404 ? "voucher_not_found" : err)); }
  }

  async function lookup(v: string) {
    setPhone(v);
    setBalance(null);
    if (!settings.loyaltyEnabled || !/^[6-9]\d{9}$/.test(v)) return;
    try {
      const m = await api<{ points: number; name: string | null }>(`/pos/loyalty/${v}`);
      setBalance(m.points);
      if (m.name && !name) setName(m.name);
    } catch { /* unknown customer: they join on this bill */ }
  }
  async function pay() {
    setBusy(true);
    setError(null);
    try {
      const body = {
        payments: payments.filter((p) => Number(p.amount) > 0).map((p) => ({ mode: p.mode, amount: p.amount, ...(p.reference ? { reference: p.reference } : {}) })),
        ...(Number(discount) ? { billDiscount: discount } : {}), ...(Number(settings.serviceChargePct) ? { serviceCharge: service } : {}),
        ...(phone ? { customerPhone: phone } : {}), ...(name ? { customerName: name } : {}), ...(calc.pts ? { redeemPoints: calc.pts } : {}),
        ...(accountId ? { customerAccountId: accountId } : {}),
        ...(coupon ? { couponCode: coupon.code } : {}), ...(card ? { cardNumber: card.number } : {}),
        ...(vouchers.length ? { giftVouchers: vouchers.map((v) => ({ code: v.code, amount: v.amount })) } : {}),
        ...(referredBy.length === 10 && balance === null ? { referredBy } : {}),
      };
      onDone(await submit(body));
    } catch (err) { setError(errorText(t, err, POS_NS)); } finally { setBusy(false); }
  }
  const row = (label: string, v: string, strong = false) => (
    <div className={`flex justify-between ${strong ? "text-lg font-semibold" : "text-sm text-muted"}`}><span>{label}</span><span className="num">{v}</span></div>
  );
  const b = calc.bill;
  return (
    <div className="flex flex-col gap-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label={t("pos.billing.discount")} htmlFor="co-disc"><Input id="co-disc" value={discount} onChange={(e) => setDiscount(e.target.value)} inputMode="decimal" className="num" /></Field>
        <Field label={t("pos.billing.customer")} htmlFor="co-phone" hint={balance !== null ? t("pos.billing.points", { points: balance }) : undefined}>
          <Input id="co-phone" value={phone} onChange={(e) => void lookup(e.target.value.replace(/\D/g, "").slice(0, 10))} inputMode="tel" className="num" />
        </Field>
        {phone.length === 10 ? <Field label={t("pos.billing.customerName")} htmlFor="co-name"><Input id="co-name" value={name} onChange={(e) => setName(e.target.value)} maxLength={80} /></Field> : null}
        {settings.loyaltyEnabled && settings.referralPoints && phone.length === 10 && balance === null ? (
          <Field label={t("pos.promo.referredBy")} htmlFor="co-ref" hint={t("pos.promo.referredHint", { points: settings.referralPoints })}>
            <Input id="co-ref" value={referredBy} onChange={(e) => setReferredBy(e.target.value.replace(/\D/g, "").slice(0, 10))} inputMode="tel" className="num" />
          </Field>
        ) : null}
        <Field label={t("pos.promo.coupon")} htmlFor="co-coupon" hint={coupon ? t("pos.promo.couponOk", { off: coupon.kind === "percent" ? `${Number(coupon.value)}%` : rupees(String(coupon.value)) }) : undefined}>
          <Input id="co-coupon" value={couponCode} onChange={(e) => { setCouponCode(e.target.value.toUpperCase()); if (coupon) setCoupon(null); }} onBlur={() => void checkPromo("coupon")}
            onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); void checkPromo("coupon"); } }} maxLength={20} className="uppercase" />
        </Field>
        <Field label={t("pos.promo.card")} htmlFor="co-card" hint={card ? `${card.holder} · ${Number(card.pct)}%` : undefined}>
          <Input id="co-card" value={cardNumber} onChange={(e) => { setCardNumber(e.target.value.toUpperCase()); if (card) setCard(null); }} onBlur={() => void checkPromo("card")}
            onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); void checkPromo("card"); } }} maxLength={20} className="uppercase" />
        </Field>
        {calc.can.points > 0 ? (
          <Field label={t("pos.billing.redeem")} htmlFor="co-redeem" hint={t("pos.billing.redeemable", { points: calc.can.points, value: calc.can.value })}>
            <Input id="co-redeem" value={redeem} onChange={(e) => setRedeem(e.target.value.replace(/\D/g, ""))} inputMode="numeric" className="num" />
          </Field>
        ) : null}
      </div>
      {promoError || calc.promoErr ? <Alert>{promoError ?? promoText(calc.promoErr)}</Alert> : null}
      {Number(settings.serviceChargePct) ? (
        <label className="flex items-center gap-2 text-sm" title={t("pos.settings.serviceChargeHint")}>
          <input type="checkbox" checked={service} onChange={(e) => setService(e.target.checked)} className="size-4 accent-[var(--primary)]" />
          {t("pos.billing.serviceCharge")} {Number(settings.serviceChargePct)}%
        </label>
      ) : null}
      {b ? (
        <div className="flex flex-col gap-1 rounded-lg bg-surface-2 p-3">
          {row(t("pos.billing.taxable"), rupees(b.taxable))}
          {row(t("pos.billing.tax"), rupees(Number(b.cgst) + Number(b.sgst) + Number(b.cess)))}
          {offers.applied.map((o) => <div key={o.schemeId}>{row(o.name, `− ${rupees(o.discount)}`)}</div>)}
          {Number(calc.off.card) ? row(t("pos.promo.cardOff"), `− ${rupees(calc.off.card)}`) : null}
          {Number(calc.off.coupon) ? row(t("pos.promo.couponOff", { code: coupon?.code ?? "" }), `− ${rupees(calc.off.coupon)}`) : null}
          {Number(b.discount) - Number(calc.off.card) - Number(calc.off.coupon) > 0.004 ? row(t("pos.billing.discount"), `− ${rupees(Number(b.discount) - Number(calc.off.card) - Number(calc.off.coupon))}`) : null}
          {Number(b.serviceCharge.total) ? row(t("pos.billing.serviceCharge"), rupees(b.serviceCharge.total)) : null}
          {Number(b.roundOff) ? row(t("pos.billing.roundOff"), b.roundOff) : null}
          {row(t("pos.billing.total"), rupees(b.total), true)}
          {vouchers.map((v) => (
            <div key={v.code} className="flex items-center justify-between text-sm text-muted">
              <span>{t("pos.promo.voucher", { code: v.code })}</span>
              <span className="flex items-center gap-2"><span className="num">− {rupees(v.amount)}</span>
                <button type="button" onClick={() => setVouchers(vouchers.filter((x) => x.code !== v.code))} className="text-muted hover:text-danger" title={t("common.remove")}><Trash2 className="size-3.5" aria-hidden /></button>
              </span>
            </div>
          ))}
          {vTotal > 0 ? row(t("pos.promo.toPay"), rupees(toPay), true) : null}
        </div>
      ) : calc.err && lines.length ? <Alert>{t.has(`pos.errors.${calc.err}`) ? t(`pos.errors.${calc.err}`) : t("auth.errors.generic")}</Alert> : null}
      <div className="flex flex-col gap-2">
        <span className="text-sm font-medium">{t("pos.billing.payments")}</span>
        <div className="flex gap-2">
          <Input value={voucherCode} onChange={(e) => setVoucherCode(e.target.value.toUpperCase())} placeholder={t("pos.promo.voucherCode")} aria-label={t("pos.promo.voucherCode")} maxLength={16} className="uppercase"
            onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); void addVoucher(); } }} />
          <Button type="button" variant="outline" onClick={() => void addVoucher()} disabled={!voucherCode.trim() || !b}>{t("pos.promo.useVoucher")}</Button>
        </div>
        {payments.map((p, i) => (
          <div key={i} className="grid grid-cols-[110px_1fr_1fr_auto] items-center gap-2">
            <Select value={p.mode} onChange={(e) => setPayments(payments.map((x, j) => (j === i ? { ...x, mode: e.target.value as PayMode } : x)))} aria-label={t("pos.billing.payments")}>
              {(["cash", "upi", "card", "credit"] as const).map((m) => <option key={m} value={m}>{t(`pos.billing.modes.${m}`)}</option>)}
            </Select>
            <Input value={p.amount} onChange={(e) => setPayments(payments.map((x, j) => (j === i ? { ...x, amount: e.target.value } : x)))} placeholder={b ? String(toPay - paid + Number(p.amount || 0)) : ""} inputMode="decimal" className="num" aria-label={t("pos.billing.amount")}
              onFocus={() => { if (!p.amount && b) setPayments(payments.map((x, j) => (j === i ? { ...x, amount: String(Math.max(0, toPay - paid)) } : x))); }} />
            <Input value={p.reference} onChange={(e) => setPayments(payments.map((x, j) => (j === i ? { ...x, reference: e.target.value } : x)))} placeholder={t("pos.billing.reference")} maxLength={40} disabled={p.mode === "cash"} />
            {payments.length > 1 ? <button type="button" onClick={() => setPayments(payments.filter((_, j) => j !== i))} className="rounded-md p-1.5 text-muted hover:text-danger" title={t("common.remove")}><Trash2 className="size-4" aria-hidden /></button> : <span />}
          </div>
        ))}
        {payments.some((p) => p.mode === "credit") ? (
          <Select value={accountId} onChange={(e) => setAccountId(e.target.value)} aria-label={t("sales.customer")}>
            <option value="">{t("sales.customer")}</option>
            {customers.map((c) => <option key={c.id} value={c.id}>{localName(c, locale)}</option>)}
          </Select>
        ) : null}
        {payments.length < 6 ? <div><Button type="button" variant="ghost" className="-ml-3" onClick={() => setPayments([...payments, { mode: "upi", amount: "", reference: "" }])}><Plus className="size-4" aria-hidden />{t("pos.billing.addPayment")}</Button></div> : null}
        {b && paid > 0 ? (
          settle && Number(settle.change) > 0 ? <p className="text-lg font-semibold text-success">{t("pos.billing.change")}: <span className="num">{rupees(settle.change)}</span></p>
            : !settle && paid < toPay ? <p className="text-sm text-danger">{t("pos.billing.due")}: <span className="num">{rupees(toPay - paid)}</span></p> : null
        ) : null}
      </div>
      {error ? <Alert>{error}</Alert> : null}
      <Button onClick={pay} disabled={busy || !b || !settle} className="h-12 text-base">{t("pos.billing.pay")}{b ? ` · ${rupees(b.total)}` : ""}</Button>
    </div>
  );
}
