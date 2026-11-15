"use client";

import { Plus, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useMemo, useState } from "react";
import { GST_RATES, GST_STATES, amountInWords, computeInvoiceTax, dec, lineGstRate, wordsLang, devanagari } from "@varchasv/domain";
import { ApiError, api } from "@/lib/client-api";
import { localName, rupees, todayIso } from "@/lib/format";
import type { CustomerOption, ItemOption, WarehouseOption } from "@/lib/masters";
import { StyleGridPicker } from "../inventory/StyleGridPicker";
import { ImportLinesButton } from "./ImportLinesButton";
import { Alert, Button, Card, Field, Input, Select } from "../ui";
import { useWorkDate } from "@/components/WorkingDate";

export interface SalesDraftLine {
  itemId: string; qty: string; rate: string; discount?: string; gstRate?: string;
  /** Entered in another unit (a dozen = 12): quantity and rate are converted to the item's own unit. */
  per?: { code: string; factor: string };
  deliveryLineId?: string; orderLineId?: string; warehouseId?: string; locked?: boolean;
}
interface Line extends SalesDraftLine { key: number }
let nextKey = 1;
const QTY = /^\d+(\.\d{1,4})?$/;

const plusDays = (iso: string, days: number) => new Date(Date.parse(`${iso}T00:00:00Z`) + days * 86_400_000).toISOString().slice(0, 10);
const PATH = { quotation: "quotations", proforma: "proformas", order: "orders", invoice: "invoices" } as const;
const ENDPOINT = { quotation: "/quotations", proforma: "/quotations", order: "/sales-orders", invoice: "/sales-invoices" } as const;

/**
 * Quotation, sales order or invoice with a live GST preview. Place of supply is the customer's state unless
 * changed; exports go to "96". The same computeInvoiceTax the server uses produces the preview.
 */
/** On a phone each line is a card: the item takes the full width and the figures sit two to a row, each under its own label (the labels come from data-label). */
const M = "max-lg:block max-lg:py-0 max-lg:pr-0 max-lg:before:mb-1 max-lg:before:block max-lg:before:text-xs max-lg:before:text-muted max-lg:before:content-[attr(data-label)]";

export function SalesForm({ mode, customers, items, warehouses, homeState, initial }: {
  mode: "quotation" | "proforma" | "order" | "invoice"; customers: CustomerOption[]; items: ItemOption[]; warehouses: WarehouseOption[]; homeState: string;
  initial?: {
    customerId?: string; orderId?: string; quotationId?: string; lines?: SalesDraftLine[];
    agentId?: string | null; agentPct?: string | null; salesmanId?: string | null;
    supply?: { placeOfSupply?: string; export?: boolean; sez?: boolean; lut?: boolean };
  };
}) {
  const t = useTranslations();
  const locale = useLocale();
  const router = useRouter();
  const [customerId, setCustomerId] = useState(initial?.customerId ?? "");
  const customer = customers.find((c) => c.id === customerId);
  const [pos, setPos] = useState<string>(initial?.supply?.export ? "" : initial?.supply?.placeOfSupply ?? "");
  const [exportSale, setExportSale] = useState(!!initial?.supply?.export);
  const [sez, setSez] = useState(!!initial?.supply?.sez);
  const [lut, setLut] = useState(!!initial?.supply?.lut);
  const workDate = useWorkDate();
  const [date, setDate] = useState(workDate);
  const [dueOn, setDueOn] = useState("");
  const [validUntil, setValidUntil] = useState(plusDays(todayIso(), 15));
  const [narration, setNarration] = useState("");
  const [cartons, setCartons] = useState("");
  const [special, setSpecial] = useState("");
  const [cash, setCash] = useState("");
  const [earlyPct, setEarlyPct] = useState("");
  const [earlyDays, setEarlyDays] = useState("");
  const [basis, setBasis] = useState<"wholesale" | "mrp">("wholesale");
  const [advanceDue, setAdvanceDue] = useState("");
  const quoteLike = mode === "quotation" || mode === "proforma";
  const [lines, setLines] = useState<Line[]>(() => (initial?.lines?.length ? initial.lines : [{ itemId: "", qty: "", rate: "" }]).map((l) => ({ ...l, key: nextKey++ })));
  const [error, setError] = useState<string | null>(null);
  const [blocked, setBlocked] = useState(false);
  const [busy, setBusy] = useState(false);
  // A customer on a price list gets its rates for the items added from now on.
  const [listRates, setListRates] = useState<Record<string, string>>({});
  // Orders and invoices record who brought the sale; the customer's (or the order's) people fill in.
  const people = mode === "order" || mode === "invoice";
  const [agentId, setAgentId] = useState(initial?.orderId ? (initial.agentId ?? "") : (initial?.agentId ?? customer?.agentId ?? ""));
  const [agentPct, setAgentPct] = useState(initial?.agentPct ? String(Number(initial.agentPct)) : "");
  const [salesmanId, setSalesmanId] = useState(initial?.orderId ? (initial.salesmanId ?? "") : (initial?.salesmanId ?? customer?.salesmanId ?? ""));
  const [agents, setAgents] = useState<{ id: string; name: string; commissionPct: string | null; archived: boolean }[]>([]);
  const [salesmen, setSalesmen] = useState<{ id: string; name: string }[]>([]);
  useEffect(() => {
    if (!people) return;
    api<typeof agents>("/agents").then(setAgents).catch(() => setAgents([]));
    api<typeof salesmen>("/salesmen").then(setSalesmen).catch(() => setSalesmen([]));
  }, [people]);
  const chooseCustomer = (id: string) => {
    const c = customers.find((x) => x.id === id);
    setCustomerId(id);
    setPos("");
    setAgentId(c?.agentId ?? "");
    setAgentPct("");
    setSalesmanId(c?.salesmanId ?? "");
  };
  useEffect(() => {
    const id = customer?.priceListId;
    if (!id) { setListRates({}); return; }
    api<Record<string, string>>(`/price-lists/${id}/rates`).then(setListRates).catch(() => setListRates({}));
  }, [customer?.priceListId]);

  const byId = useMemo(() => new Map(items.map((i) => [i.id, i])), [items]);
  const sorted = useMemo(() => [...items].filter((i) => !i.archived).sort((a, b) => localName(a, locale).localeCompare(localName(b, locale))), [items, locale]);
  const update = (key: number, patch: Partial<Line>) => setLines((ls) => ls.map((l) => (l.key === key ? { ...l, ...patch } : l)));
  const placeOfSupply = exportSale ? "96" : pos || customer?.stateCode || homeState;
  const eff = (l: Line) => (l.per && QTY.test(l.qty) && QTY.test(l.rate)
    ? { qty: dec(l.qty).times(l.per.factor).toString(), rate: dec(l.rate).div(l.per.factor).toDecimalPlaces(4).toString() }
    : { qty: l.qty, rate: l.rate });
  // The rate shown is the one the server will use: the line's own if changed, else the item's, which for
  // apparel and footwear depends on the price per piece after discount.
  const gstOf = (l: Line) => {
    if (l.gstRate) return l.gstRate;
    const it = byId.get(l.itemId);
    if (!it) return "0";
    if (!QTY.test(l.qty) || !Number(l.qty) || !QTY.test(l.rate) || (l.discount && !QTY.test(l.discount))) return it.gstRate;
    return lineGstRate(it, { ...eff(l), discount: l.discount || "0" }, date);
  };
  const valid = lines.filter((l) => l.itemId && QTY.test(l.qty) && Number(l.qty) > 0 && QTY.test(l.rate) && (!l.discount || QTY.test(l.discount)));
  const tax = useMemo(() => {
    try {
      return computeInvoiceTax(valid.map((l) => ({ ...eff(l), discount: l.discount || "0", gstRate: gstOf(l) })), { supplierState: homeState, placeOfSupply, sez, lut: (exportSale || sez) && lut });
    } catch {
      return null;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(valid), placeOfSupply, homeState, sez, lut, exportSale, date]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    void send(false);
  }

  async function send(overrideCredit: boolean) {
    let reason = "";
    if (overrideCredit) {
      reason = (window.prompt(t("sales.overrideReasonPrompt")) ?? "").trim();
      if (reason.length < 3) return;
    }
    setBusy(true);
    setError(null);
    setBlocked(false);
    const supply = { ...(pos && !exportSale ? { placeOfSupply: pos } : {}), ...(exportSale ? { export: true } : {}), ...(sez ? { sez: true } : {}), ...((exportSale || sez) && lut ? { lut: true } : {}) };
    const payloadLines = valid.map((l) => ({
      itemId: l.itemId, ...eff(l), ...(l.gstRate ? { gstRate: String(Number(l.gstRate)) } : {}), ...(l.discount ? { discount: l.discount } : {}),
      ...(mode === "invoice" && l.deliveryLineId ? { deliveryLineId: l.deliveryLineId } : {}),
      ...(mode === "invoice" && l.orderLineId && !l.deliveryLineId ? { orderLineId: l.orderLineId } : {}),
      ...(mode === "invoice" && !l.deliveryLineId && l.warehouseId ? { warehouseId: l.warehouseId } : {}),
    }));
    try {
      const doc = await api<{ id: string; warnings?: { code: string; lineNo?: number; detail?: string }[] }>(ENDPOINT[mode], {
        body: {
          customerId, date, supply, narration: narration || undefined, lines: payloadLines, ...(overrideCredit ? { overrideCredit: true, overrideReason: reason } : {}),
          ...(quoteLike ? { validUntil } : { quotationId: initial?.quotationId }),
          ...(mode === "proforma" ? { kind: "proforma", advanceDue: advanceDue || undefined } : {}),
          ...(mode === "invoice" ? { dueOn: dueOn || undefined, orderId: initial?.orderId, ...(Number(cartons) > 0 ? { cartons: Number(cartons) } : {}),
            ...(Number(special) > 0 || Number(cash) > 0 ? { discounts: { ...(Number(special) > 0 ? { special } : {}), ...(Number(cash) > 0 ? { cash } : {}) } } : {}),
            ...(Number(earlyPct) > 0 && Number(earlyDays) > 0 ? { earlyPay: { pct: earlyPct, days: Number(earlyDays) } } : {}) } : {}),
          ...(people ? { agentId: agentId || null, salesmanId: salesmanId || null, ...(agentId && agentPct ? { agentPct } : {}) } : {}),
        },
      });
      const w = `?saved=1${doc.warnings?.length ? `&w=${encodeURIComponent(JSON.stringify(doc.warnings))}` : ""}`;
      router.push(`/sales/${PATH[mode]}/${doc.id}${w}`);
      router.refresh();
    } catch (err) {
      const code = err instanceof ApiError ? (err.issues?.[0]?.message ?? err.code) : "generic";
      const key = [`sales.errors.${code}`, `purchase.errors.${code}`, `vouchers.errors.${code}`, `items.errors.${code}`].find((k) => t.has(k));
      setError(key ? t(key) : t("auth.errors.generic"));
      setBlocked(code === "credit_blocked" || code === "overdue_blocked");
      setBusy(false);
    }
  }

  const defaultWh = warehouses.find((w) => w.isDefault)?.id ?? warehouses[0]?.id;
  const stateName = (code: string) => { const s = GST_STATES.find((x) => x.code === code); return s ? `${code} · ${devanagari(locale) ? s.nameHi : s.name}` : code; };

  return (
    <form onSubmit={submit} className="flex flex-col gap-6">
      <Card>
        <div className="grid grid-cols-2 gap-x-3 gap-y-4 md:gap-x-4 md:grid-cols-2 xl:grid-cols-4">
          <div className="col-span-2 md:col-span-1"><Field label={t("sales.customer")} htmlFor="s-customer" hint={customer?.gstin ?? undefined}>
            <Select id="s-customer" value={customerId} onChange={(e) => chooseCustomer(e.target.value)} required disabled={!!initial?.customerId}>
              <option value="">{t("sales.chooseCustomer")}</option>
              {customers.map((c) => <option key={c.id} value={c.id}>{localName(c, locale)}</option>)}
            </Select>
          </Field></div>
          <Field label={t("common.date")} htmlFor="s-date"><Input id="s-date" type="date" value={date} onChange={(e) => setDate(e.target.value)} required /></Field>
          <Field label={t("sales.placeOfSupply")} htmlFor="s-pos">
            <Select id="s-pos" value={placeOfSupply} onChange={(e) => setPos(e.target.value)} disabled={exportSale}>
              {GST_STATES.filter((s) => s.code !== "96").map((s) => <option key={s.code} value={s.code}>{stateName(s.code)}</option>)}
              {exportSale ? <option value="96">{stateName("96")}</option> : null}
            </Select>
          </Field>
          {mode === "invoice" ? (
            <Field label={t("sales.invoices.dueOn")} htmlFor="s-due" hint={customer?.creditDays ? `+${customer.creditDays}` : undefined}>
              <Input id="s-due" type="date" value={dueOn} onChange={(e) => setDueOn(e.target.value)} />
            </Field>
          ) : quoteLike ? (
            <Field label={t("sales.quotations.validUntil")} htmlFor="s-valid">
              <Input id="s-valid" type="date" value={validUntil} min={date} onChange={(e) => setValidUntil(e.target.value)} required />
            </Field>
          ) : <div />}
          {mode === "proforma" ? (
            <Field label={t("sales.proformas.advanceDue")} htmlFor="s-adv" hint={t("sales.proformas.advanceHint")}>
              <Input id="s-adv" value={advanceDue} onChange={(e) => setAdvanceDue(e.target.value)} inputMode="decimal" className="num" />
            </Field>
          ) : null}
          {people ? (
            <>
              <Field label={t("agents.agent")} htmlFor="s-agent">
                <Select id="s-agent" value={agentId} onChange={(e) => { setAgentId(e.target.value); setAgentPct(""); }}>
                  <option value="">{t("agents.noAgent")}</option>
                  {agents.filter((a) => !a.archived || a.id === agentId).map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}
                </Select>
              </Field>
              {agentId ? (
                <Field label={t("agents.commissionPct")} htmlFor="s-agent-pct">
                  <Input id="s-agent-pct" value={agentPct} onChange={(e) => setAgentPct(e.target.value)} inputMode="decimal" maxLength={5} className="num"
                    placeholder={(() => { const a = agents.find((x) => x.id === agentId); return a?.commissionPct ? String(Number(a.commissionPct)) : "0"; })()} />
                </Field>
              ) : null}
              <Field label={t("agents.salesman")} htmlFor="s-salesman">
                <Select id="s-salesman" value={salesmanId} onChange={(e) => setSalesmanId(e.target.value)}>
                  <option value="">{t("agents.noSalesman")}</option>
                  {salesmen.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
                </Select>
              </Field>
            </>
          ) : null}
          <Field label={t("sales.rateBasis")} htmlFor="s-basis">
            <Select id="s-basis" value={basis} onChange={(e) => {
              const next = e.target.value as "wholesale" | "mrp";
              setBasis(next);
              // Re-price the lines already on the bill: the item's MRP, or back to its list or sale rate.
              setLines((ls) => ls.map((l) => {
                const it = byId.get(l.itemId) as (ItemOption & { saleRate?: string }) | undefined;
                if (!it) return l;
                const wholesale = listRates[l.itemId] || (it.saleRate && Number(it.saleRate) ? String(Number(it.saleRate)) : "");
                return { ...l, rate: next === "mrp" && it.mrp ? String(Number(it.mrp)) : wholesale };
              }));
            }}>
              <option value="wholesale">{t("sales.basisWholesale")}</option>
              <option value="mrp">{t("sales.basisMrp")}</option>
            </Select>
          </Field>
          {mode === "invoice" ? <Field label={t("sales.cartons")} htmlFor="s-cartons"><Input id="s-cartons" inputMode="numeric" value={cartons} onChange={(e) => setCartons(e.target.value.replace(/\D/g, "").slice(0, 6))} className="num w-28 text-right" /></Field> : null}
          {mode === "invoice" ? (
            <>
              <Field label={t("sales.specialDiscount")} htmlFor="s-spec" hint={t("sales.billDiscountHint")}><Input id="s-spec" inputMode="decimal" value={special} onChange={(e) => setSpecial(e.target.value.replace(/[^\d.]/g, "").slice(0, 5))} className="num w-24 text-right" /></Field>
              <Field label={t("sales.cashDiscount")} htmlFor="s-cash"><Input id="s-cash" inputMode="decimal" value={cash} onChange={(e) => setCash(e.target.value.replace(/[^\d.]/g, "").slice(0, 5))} className="num w-24 text-right" /></Field>
              <Field label={t("sales.earlyPay")} htmlFor="s-early" hint={t("sales.earlyPayHint")}>
                <span className="flex flex-wrap items-center gap-2"><Input id="s-early" inputMode="decimal" value={earlyPct} onChange={(e) => setEarlyPct(e.target.value.replace(/[^\d.]/g, "").slice(0, 5))} className="num w-20 text-right" aria-label={t("sales.earlyPayPct")} /><span className="text-sm text-muted">%</span><Input inputMode="numeric" value={earlyDays} onChange={(e) => setEarlyDays(e.target.value.replace(/\D/g, "").slice(0, 3))} className="num w-16 text-right" aria-label={t("sales.earlyPayDays")} /><span className="text-sm text-muted">{t("sales.days")}</span></span>
              </Field>
            </>
          ) : null}
          <div className="col-span-2 xl:col-span-3"><Field label={t("common.narration")} htmlFor="s-narr"><Input id="s-narr" value={narration} onChange={(e) => setNarration(e.target.value)} maxLength={300} /></Field></div>
          <div className="flex flex-wrap items-end gap-4 pb-2 text-sm">
            <label className="flex items-center gap-2"><input type="checkbox" checked={exportSale} onChange={(e) => { setExportSale(e.target.checked); if (e.target.checked) setSez(false); }} className="size-4 accent-[var(--primary)]" />{t("sales.export")}</label>
            <label className="flex items-center gap-2"><input type="checkbox" checked={sez} onChange={(e) => { setSez(e.target.checked); if (e.target.checked) setExportSale(false); }} className="size-4 accent-[var(--primary)]" />{t("sales.sez")}</label>
            {exportSale || sez ? <label className="flex items-center gap-2"><input type="checkbox" checked={lut} onChange={(e) => setLut(e.target.checked)} className="size-4 accent-[var(--primary)]" />{t("sales.lut")}</label> : null}
          </div>
        </div>

        <div className="mt-6 overflow-x-auto">
          <table data-no-stack className="w-full text-sm max-lg:block lg:min-w-[900px]">
            <thead className="text-left text-muted max-lg:hidden">
              <tr className="border-b border-border">
                <th className="py-2 pr-3 font-medium">{t("purchase.item")}</th>
                <th className="w-28 py-2 pr-3 text-right font-medium">{t("purchase.qty")}</th>
                <th className="w-32 py-2 pr-3 text-right font-medium">{t("purchase.rate")}</th>
                <th className="w-28 py-2 pr-3 text-right font-medium">{t("purchase.discount")}</th>
                <th className="w-24 py-2 pr-3 font-medium">{t("purchase.gst")}</th>
                {mode === "invoice" ? <th className="w-40 py-2 pr-3 font-medium">{t("stock.warehouse")}</th> : null}
                <th className="w-32 py-2 pr-3 text-right font-medium">{t("purchase.amount")}</th>
                <th className="w-10" />
              </tr>
            </thead>
            <tbody className="max-lg:block">
              {lines.map((l, i) => {
                const item = byId.get(l.itemId);
                const lineTax = tax?.lines[valid.indexOf(l)];
                return (
                  <tr key={l.key} className="border-b border-border align-top max-lg:mb-3 max-lg:grid max-lg:grid-cols-2 max-lg:gap-x-3 max-lg:gap-y-2 max-lg:rounded-lg max-lg:border max-lg:p-3">
                    <td data-label={t("purchase.item")} className={`py-2 pr-3 max-lg:col-span-2 ${M}`}>
                      <Select value={l.itemId} disabled={l.locked} aria-label={`${t("purchase.item")} ${i + 1}`}
                        onChange={(e) => { const it = byId.get(e.target.value) as (ItemOption & { saleRate?: string }) | undefined; update(l.key, { itemId: e.target.value, rate: l.rate || (basis === "mrp" && it?.mrp ? String(Number(it.mrp)) : "") || listRates[e.target.value] || (it?.saleRate && Number(it.saleRate) ? String(Number(it.saleRate)) : ""), gstRate: undefined, per: undefined }); }}>
                        <option value="">{t("purchase.chooseItem")}</option>
                        {sorted.map((it) => <option key={it.id} value={it.id}>{localName(it, locale)}{it.kind === "goods" ? ` (${Number(it.stockQty).toLocaleString("en-IN")} ${it.uom})` : ""}</option>)}
                      </Select>
                    </td>
                    <td data-label={t("purchase.qty")} className={`py-2 pr-3 ${M}`}><Input value={l.qty} onChange={(e) => update(l.key, { qty: e.target.value })} inputMode="decimal" className="num text-right" aria-label={t("purchase.qty")} aria-invalid={!!l.qty && !QTY.test(l.qty)} />{item?.units?.length ? (
                      <select value={l.per?.code ?? ""} onChange={(e) => { const u = item.units!.find((x) => x.code === e.target.value); update(l.key, { per: u ? { code: u.code, factor: u.factor } : undefined }); }}
                        className="mt-0.5 block w-full bg-transparent text-right text-xs text-muted" aria-label={t("items.uom")}>
                        <option value="">{item.uom}</option>
                        {item.units.map((u) => <option key={u.code} value={u.code}>{u.code} ({Number(u.factor)} {item.uom})</option>)}
                      </select>
                    ) : item ? <span className="block pt-0.5 text-right text-xs text-muted">{item.uom}</span> : null}</td>
                    <td data-label={t("purchase.rate")} className={`py-2 pr-3 ${M}`}><Input value={l.rate} onChange={(e) => update(l.key, { rate: e.target.value })} inputMode="decimal" className="num text-right" aria-label={t("purchase.rate")} /></td>
                    <td data-label={t("purchase.discount")} className={`py-2 pr-3 ${M}`}><Input value={l.discount ?? ""} onChange={(e) => update(l.key, { discount: e.target.value })} inputMode="decimal" className="num text-right" aria-label={t("purchase.discount")} /></td>
                    <td data-label={t("purchase.gst")} className={`py-2 pr-3 ${M}`}>
                      <Select value={String(Number(gstOf(l)))} onChange={(e) => update(l.key, { gstRate: e.target.value })} aria-label={t("purchase.gst")}>
                        {GST_RATES.map((r) => <option key={r} value={r}>{r}%</option>)}
                      </Select>
                    </td>
                    {mode === "invoice" ? (
                      <td data-label={t("stock.warehouse")} className={`py-2 pr-3 ${M}`}>
                        {item?.kind === "goods" && !l.deliveryLineId ? (
                          <Select value={l.warehouseId ?? defaultWh} onChange={(e) => update(l.key, { warehouseId: e.target.value })} aria-label={t("stock.warehouse")}>
                            {warehouses.map((w) => <option key={w.id} value={w.id}>{w.name}</option>)}
                          </Select>
                        ) : <span className="block pt-2 text-xs text-muted">{l.deliveryLineId ? t("sales.statuses.delivered") : "-"}</span>}
                      </td>
                    ) : null}
                    <td data-label={t("purchase.amount")} className={`num py-2 pr-3 pt-4 text-right max-lg:pt-0 max-lg:text-left ${M}`}>{lineTax ? rupees(lineTax.total) : ""}</td>
                    <td className="py-2 text-right max-lg:flex max-lg:items-end max-lg:justify-end max-lg:py-0">
                      {lines.length > 1 ? (
                        <button type="button" onClick={() => setLines((ls) => ls.filter((x) => x.key !== l.key))} className="grid size-9 place-items-center rounded-md text-muted hover:bg-surface-2 hover:text-danger max-lg:size-11" title={t("common.remove")}>
                          <Trash2 className="size-4" aria-hidden /><span className="sr-only">{t("common.remove")}</span>
                        </button>
                      ) : null}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="-ml-3 flex flex-wrap items-start gap-1">
          <Button type="button" variant="ghost" onClick={() => setLines((ls) => [...ls, { key: nextKey++, itemId: "", qty: "", rate: "" }])} className="mt-2"><Plus className="size-4" aria-hidden />{t("vouchers.addLine")}</Button>
          <ImportLinesButton items={items} onAdd={(add) => setLines((ls) => [...ls.filter((x) => x.itemId), ...add.map((a) => {
            const it = byId.get(a.itemId);
            const rate = a.rate ?? ((basis === "mrp" && it?.mrp ? String(Number(it.mrp)) : "") || listRates[a.itemId] || (it?.saleRate && Number(it.saleRate) ? String(Number(it.saleRate)) : ""));
            return { key: nextKey++, itemId: a.itemId, qty: a.qty, rate };
          })])} />
          <StyleGridPicker kind="sale" onAdd={(add) => setLines((ls) => [...ls.filter((x) => x.itemId), ...add.map((a) => ({ ...a, key: nextKey++ }))])} />
        </div>

        {tax ? (
          <dl className="mt-4 ml-auto grid max-w-sm grid-cols-[1fr_auto] gap-x-6 gap-y-1 text-sm">
            <dt className="text-muted">{t("purchase.taxable")}</dt><dd className="num text-right">{rupees(tax.taxableValue)}</dd>
            {(["cgst", "sgst", "utgst", "igst", "cess"] as const).filter((k) => !dec(tax[k]).isZero()).map((k) => (
              <div key={k} className="contents"><dt className="text-muted">{t(`calc.${k}`)}</dt><dd className="num text-right">{rupees(tax[k])}</dd></div>
            ))}
            {!dec(tax.roundOff).isZero() ? <><dt className="text-muted">{t("calc.roundOff")}</dt><dd className="num text-right">{rupees(tax.roundOff)}</dd></> : null}
            <dt className="border-t border-border pt-2 font-semibold">{t("purchase.total")}</dt><dd className="num border-t border-border pt-2 text-right font-semibold">{rupees(tax.grandTotal)}</dd>
            <dd className="col-span-2 text-xs text-muted">{amountInWords(tax.grandTotal, wordsLang(locale))}</dd>
          </dl>
        ) : null}
      </Card>
      {error ? (
        <Alert>
          {error}
          {blocked ? <Button type="button" variant="outline" disabled={busy} onClick={() => void send(true)} className="ml-3 h-8">{t("sales.overrideCredit")}</Button> : null}
        </Alert>
      ) : null}
      <div className="flex flex-wrap gap-3 max-lg:sticky max-lg:bottom-[calc(3.5rem+env(safe-area-inset-bottom))] max-lg:z-30 max-lg:border-t max-lg:border-border-strong max-lg:bg-surface max-lg:px-4 max-lg:py-2.5">
        <Button type="submit" disabled={busy || !customerId || !valid.length}>{mode === "quotation" ? t("sales.quotations.save") : mode === "proforma" ? t("sales.proformas.save") : mode === "order" ? t("sales.orders.new") : t("sales.invoices.post")}</Button>
        <Button type="button" variant="ghost" onClick={() => router.back()}>{t("common.cancel")}</Button>
      </div>
    </form>
  );
}
