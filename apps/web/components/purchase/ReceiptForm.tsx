"use client";

import { History, Plus, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { ApiError, api } from "@/lib/client-api";
import { localName, rupees, todayIso } from "@/lib/format";
import { fileUrl } from "@/lib/images";
import type { ItemOption, SupplierOption, WarehouseOption } from "@/lib/masters";
import { StyleGridPicker } from "../inventory/StyleGridPicker";
import { Alert, Button, Card, Field, Input, Select } from "../ui";

export interface ReceiptDraftLine { itemId: string; qty: string; rate: string; orderLineId?: string; maxQty?: string }
interface Line extends ReceiptDraftLine { key: number; batchNo: string; expiry: string; mrp: string; mrpSet: boolean }
type Rounding = "1" | "9" | "10" | "50";
type Past = { date: string; supplier: string; number: string; qty: string; rate: string; mrp: string | null };
let nextKey = 1;

/** MRP from cost and mark-up, rounded the way shops print it (1,299 rather than 1,287). */
export function mrpFrom(rate: string, markupPct: string, rounding: Rounding) {
  const raw = Number(rate) * (1 + Number(markupPct) / 100);
  if (!(raw > 0)) return "";
  const v = rounding === "9" ? Math.ceil((raw + 1) / 10) * 10 - 1 : rounding === "1" ? Math.round(raw) : Math.ceil(raw / Number(rounding)) * Number(rounding);
  return String(v);
}
const pct = (n: number) => `${Math.round(n)}%`;

/**
 * Inward challan (goods receipt): stock goes up now at cost; the bill is recorded later. Entry by size
 * grid, transport details, mark-up to MRP with shop rounding, and the item's last purchases beside the
 * line being entered. The MRPs set here go onto the items, so labels print them.
 */
export function ReceiptForm({ suppliers, items, warehouses, initial }: {
  suppliers: SupplierOption[]; items: ItemOption[]; warehouses: WarehouseOption[];
  initial?: { supplierId: string; orderId: string; orderNumber: string; lines: ReceiptDraftLine[] };
}) {
  const t = useTranslations();
  const locale = useLocale();
  const router = useRouter();
  const [supplierId, setSupplierId] = useState(initial?.supplierId ?? "");
  const [warehouseId, setWarehouseId] = useState(warehouses.find((w) => w.isDefault)?.id ?? warehouses[0]?.id ?? "");
  const [date, setDate] = useState(todayIso());
  const [challan, setChallan] = useState("");
  const [transporter, setTransporter] = useState("");
  const [lrNumber, setLrNumber] = useState("");
  const [lrDate, setLrDate] = useState("");
  const [markup, setMarkup] = useState("");
  const [rounding, setRounding] = useState<Rounding>("9");
  const itemMrp = (id: string) => { const m = items.find((x) => x.id === id)?.mrp; return m ? String(Number(m)) : ""; };
  const blank = (l: ReceiptDraftLine): Line => ({ ...l, key: nextKey++, batchNo: "", expiry: "", mrp: itemMrp(l.itemId), mrpSet: false });
  const [lines, setLines] = useState<Line[]>(() => (initial?.lines.length ? initial.lines : [{ itemId: "", qty: "", rate: "" }]).map(blank));
  const [focus, setFocus] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const goods = items.filter((i) => i.kind === "goods" && !i.archived).sort((a, b) => localName(a, locale).localeCompare(localName(b, locale)));
  const batches = lines.some((l) => items.find((x) => x.id === l.itemId)?.trackBatches);

  // A mark-up fills the MRP of every line whose MRP was not typed by hand.
  const withMrp = (l: Line, m = markup, r = rounding): Line => (l.mrpSet || !m ? l : { ...l, mrp: mrpFrom(l.rate, m, r) || l.mrp });
  const update = (key: number, patch: Partial<Line>) => setLines((ls) => ls.map((l) => (l.key === key ? withMrp({ ...l, ...patch }) : l)));
  const applyMarkup = (m: string, r: Rounding) => { setMarkup(m); setRounding(r); setLines((ls) => ls.map((l) => withMrp(l, m, r))); };

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const r = await api<{ id: string }>("/goods-receipts", {
        body: {
          supplierId, orderId: initial?.orderId, warehouseId, date, supplierChallan: challan || undefined,
          ...(transporter.trim() ? { transporter: transporter.trim() } : {}), ...(lrNumber.trim() ? { lrNumber: lrNumber.trim() } : {}), ...(lrDate ? { lrDate } : {}),
          lines: lines.filter((l) => l.itemId && Number(l.qty) > 0).map((l) => ({
            itemId: l.itemId, qty: l.qty, ...(l.rate ? { rate: l.rate } : {}), ...(l.orderLineId ? { orderLineId: l.orderLineId } : {}),
            ...(Number(l.mrp) > 0 && l.mrp !== itemMrp(l.itemId) ? { mrp: l.mrp } : {}),
            ...(l.batchNo ? { batchNo: l.batchNo } : {}), ...(l.expiry ? { expiry: l.expiry } : {}),
          })),
        },
      });
      router.push(`/purchase/receipts/${r.id}`);
      router.refresh();
    } catch (err) {
      const code = err instanceof ApiError ? err.code : "generic";
      const key = [`purchase.errors.${code}`, `sj.errors.${code}`, `vouchers.errors.${code}`].find((k) => t.has(k));
      setError(key ? t(key) : t("auth.errors.generic"));
      setBusy(false);
    }
  }

  const pieces = lines.reduce((s, l) => s + (Number(l.qty) || 0), 0);
  const value = lines.reduce((s, l) => s + (Number(l.qty) || 0) * (Number(l.rate) || 0), 0);

  return (
    <form onSubmit={submit} className="flex flex-col gap-6">
      <Card>
        {initial ? <p className="mb-4 text-sm text-muted">{t("purchase.receipts.fromOrder", { number: initial.orderNumber })}</p> : null}
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <Field label={t("purchase.supplier")} htmlFor="r-sup">
            <Select id="r-sup" value={supplierId} onChange={(e) => setSupplierId(e.target.value)} required disabled={!!initial}>
              <option value="">{t("purchase.chooseSupplier")}</option>
              {suppliers.map((s) => <option key={s.id} value={s.id}>{localName(s, locale)}</option>)}
            </Select>
          </Field>
          <Field label={t("stock.warehouse")} htmlFor="r-wh">
            <Select id="r-wh" value={warehouseId} onChange={(e) => setWarehouseId(e.target.value)}>
              {warehouses.map((w) => <option key={w.id} value={w.id}>{w.name}</option>)}
            </Select>
          </Field>
          <Field label={t("common.date")} htmlFor="r-date"><Input id="r-date" type="date" value={date} onChange={(e) => setDate(e.target.value)} required /></Field>
          <Field label={t("purchase.receipts.challan")} htmlFor="r-ch"><Input id="r-ch" value={challan} onChange={(e) => setChallan(e.target.value)} maxLength={40} /></Field>
          <Field label={t("inward.transporter")} htmlFor="r-tr"><Input id="r-tr" value={transporter} onChange={(e) => setTransporter(e.target.value)} maxLength={80} /></Field>
          <Field label={t("inward.lrNumber")} htmlFor="r-lr"><Input id="r-lr" value={lrNumber} onChange={(e) => setLrNumber(e.target.value)} maxLength={30} /></Field>
          <Field label={t("inward.lrDate")} htmlFor="r-lrd"><Input id="r-lrd" type="date" value={lrDate} onChange={(e) => setLrDate(e.target.value)} /></Field>
          <div className="grid grid-cols-2 gap-2">
            <Field label={t("inward.markup")} htmlFor="r-mu" hint={t("inward.markupHint")}>
              <Input id="r-mu" value={markup} onChange={(e) => applyMarkup(e.target.value.replace(/[^\d.]/g, ""), rounding)} inputMode="decimal" className="num" placeholder="100" />
            </Field>
            <Field label={t("inward.rounding")} htmlFor="r-rd">
              <Select id="r-rd" value={rounding} onChange={(e) => applyMarkup(markup, e.target.value as Rounding)}>
                {(["9", "10", "50", "1"] as const).map((r) => <option key={r} value={r}>{t(`inward.round.${r}`)}</option>)}
              </Select>
            </Field>
          </div>
        </div>
      </Card>

      <div className="grid gap-4 xl:grid-cols-[1fr_300px]">
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-sm">
              <thead className="text-left text-muted">
                <tr className="border-b border-border">
                  <th className="py-2 pr-3 font-medium">{t("purchase.item")}</th>
                  <th className="w-24 py-2 pr-3 text-right font-medium">{t("purchase.qty")}</th>
                  <th className="w-28 py-2 pr-3 text-right font-medium">{t("inward.cost")}</th>
                  <th className="w-28 py-2 pr-3 text-right font-medium">{t("inward.mrp")}</th>
                  <th className="w-24 py-2 pr-3 text-right font-medium" title={t("inward.markupTitle")}>{t("inward.markupCol")}</th>
                  <th className="w-24 py-2 pr-3 text-right font-medium" title={t("inward.marginTitle")}>{t("inward.marginCol")}</th>
                  {batches ? <th className="w-32 py-2 pr-3 font-medium">{t("sj.batch")}</th> : null}
                  {batches ? <th className="w-36 py-2 pr-3 font-medium">{t("sj.expiry")}</th> : null}
                  <th className="w-10" />
                </tr>
              </thead>
              <tbody>
                {lines.map((l, i) => {
                  const item = items.find((x) => x.id === l.itemId);
                  const rate = Number(l.rate), mrp = Number(l.mrp);
                  return (
                    <tr key={l.key} className={`border-b border-border ${focus === l.itemId && l.itemId ? "bg-surface-2/60" : ""}`} onFocusCapture={() => setFocus(l.itemId)}>
                      <td className="py-2 pr-3">
                        <Select value={l.itemId} disabled={!!l.orderLineId} onChange={(e) => { const id = e.target.value; update(l.key, { itemId: id, rate: l.rate || String(Number(items.find((x) => x.id === id)?.purchaseRate ?? "")), mrp: itemMrp(id), mrpSet: false }); setFocus(id); }} aria-label={`${t("purchase.item")} ${i + 1}`}>
                          <option value="">{t("purchase.chooseItem")}</option>
                          {goods.map((it) => <option key={it.id} value={it.id}>{localName(it, locale)}</option>)}
                        </Select>
                      </td>
                      <td className="py-2 pr-3">
                        <Input value={l.qty} onChange={(e) => update(l.key, { qty: e.target.value })} inputMode="decimal" className="num text-right" aria-label={t("purchase.qty")} />
                        {l.maxQty ? <span className="block pt-0.5 text-right text-xs text-muted">≤ {Number(l.maxQty).toLocaleString("en-IN")} {item?.uom}</span> : null}
                      </td>
                      <td className="py-2 pr-3"><Input value={l.rate} onChange={(e) => update(l.key, { rate: e.target.value })} inputMode="decimal" className="num text-right" aria-label={t("inward.cost")} /></td>
                      <td className="py-2 pr-3"><Input value={l.mrp} onChange={(e) => update(l.key, { mrp: e.target.value.replace(/[^\d.]/g, ""), mrpSet: true })} inputMode="decimal" className="num text-right" aria-label={t("inward.mrp")} /></td>
                      <td className="num py-2 pr-3 text-right text-muted">{rate > 0 && mrp > 0 ? pct((mrp / rate - 1) * 100) : "-"}</td>
                      <td className={`num py-2 pr-3 text-right ${rate > 0 && mrp > 0 && mrp < rate ? "text-danger" : "text-muted"}`}>{rate > 0 && mrp > 0 ? pct((1 - rate / mrp) * 100) : "-"}</td>
                      {batches ? <td className="py-2 pr-3"><Input value={l.batchNo} onChange={(e) => update(l.key, { batchNo: e.target.value })} maxLength={40} required={item?.trackBatches} aria-label={t("sj.batch")} /></td> : null}
                      {batches ? <td className="py-2 pr-3"><Input type="date" value={l.expiry} onChange={(e) => update(l.key, { expiry: e.target.value })} aria-label={t("sj.expiry")} /></td> : null}
                      <td className="py-2 text-right">
                        {lines.length > 1 ? (
                          <button type="button" onClick={() => setLines((ls) => ls.filter((x) => x.key !== l.key))} className="rounded-md p-2 text-muted hover:bg-surface-2 hover:text-danger" title={t("common.remove")}>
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
          {!initial ? (
            <div className="flex flex-wrap gap-2">
              <Button type="button" variant="ghost" onClick={() => setLines((ls) => [...ls, blank({ itemId: "", qty: "", rate: "" })])} className="-ml-3 mt-2"><Plus className="size-4" aria-hidden />{t("vouchers.addLine")}</Button>
              <StyleGridPicker kind="purchase" onAdd={(add) => setLines((ls) => [...ls.filter((x) => x.itemId), ...add.map((a) => withMrp(blank(a)))])} />
            </div>
          ) : null}
          <p className="mt-3 text-right text-sm text-muted">{t("inward.totals", { pieces: pieces.toLocaleString("en-IN"), value: rupees(value.toFixed(2)) })}</p>
        </Card>
        <LastPurchases item={items.find((x) => x.id === focus)} />
      </div>
      {error ? <Alert>{error}</Alert> : null}
      <div className="flex gap-3">
        <Button type="submit" disabled={busy || !supplierId}>{t("purchase.receipts.new")}</Button>
        <Button type="button" variant="ghost" onClick={() => router.back()}>{t("common.cancel")}</Button>
      </div>
    </form>
  );
}

/** Beside the line being entered: the item's photo, current MRP and the last five purchases. */
function LastPurchases({ item }: { item: ItemOption | undefined }) {
  const t = useTranslations("inward");
  const [past, setPast] = useState<Past[] | null>(null);
  const [photo, setPhoto] = useState<string | null>(null);
  useEffect(() => {
    setPast(null);
    setPhoto(null);
    if (!item) return;
    let live = true;
    api<Past[]>(`/items/${item.id}/purchase-history`).then((r) => { if (live) setPast(r); }).catch(() => { if (live) setPast([]); });
    if (item.styleId) {
      api<{ thumbFileId: string; color: string | null }[]>(`/styles/${item.styleId}/images`)
        .then((imgs) => { if (live) setPhoto(imgs[0]?.thumbFileId ?? null); }).catch(() => undefined);
    }
    return () => { live = false; };
  }, [item]);
  return (
    <Card className="flex flex-col gap-3 self-start">
      <h2 className="flex items-center gap-2 text-sm font-semibold"><History className="size-4 text-muted" aria-hidden />{t("lastPurchases")}</h2>
      {!item ? <p className="text-sm text-muted">{t("pickLine")}</p> : (
        <>
          <div className="flex gap-3">
            {photo ? <img src={fileUrl(photo)} alt="" className="size-16 rounded-lg border border-border object-cover" /> : null}
            <div className="min-w-0 text-sm">
              <p className="font-medium">{item.name}</p>
              <p className="text-muted">{t("currentMrp")}: <span className="num text-text">{item.mrp ? rupees(item.mrp) : "-"}</span></p>
              <p className="text-muted">{t("inStock")}: <span className="num text-text">{Number(item.stockQty).toLocaleString("en-IN")}</span></p>
            </div>
          </div>
          {past === null ? <p className="text-sm text-muted">…</p> : past.length ? (
            <table className="w-full text-xs">
              <thead className="text-left text-muted"><tr><th className="py-1 font-medium">{t("date")}</th><th className="py-1 text-right font-medium">{t("cost")}</th><th className="py-1 text-right font-medium">{t("mrp")}</th></tr></thead>
              <tbody>
                {past.map((p, i) => (
                  <tr key={i} className="border-t border-border" title={`${p.supplier} · ${p.number} · ${Number(p.qty)}`}>
                    <td className="py-1">{new Date(`${p.date}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "2-digit" })}<span className="block truncate text-muted">{p.supplier}</span></td>
                    <td className="num py-1 text-right">{rupees(p.rate)}</td>
                    <td className="num py-1 text-right">{p.mrp ? rupees(p.mrp) : "-"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : <p className="text-sm text-muted">{t("neverBought")}</p>}
        </>
      )}
    </Card>
  );
}
