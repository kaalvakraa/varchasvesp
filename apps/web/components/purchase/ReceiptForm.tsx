"use client";

import { Plus, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import { ApiError, api } from "@/lib/client-api";
import { localName, todayIso } from "@/lib/format";
import type { ItemOption, SupplierOption, WarehouseOption } from "@/lib/masters";
import { Alert, Button, Card, Field, Input, Select } from "../ui";

export interface ReceiptDraftLine { itemId: string; qty: string; rate: string; orderLineId?: string; maxQty?: string }
interface Line extends ReceiptDraftLine { key: number; batchNo: string; expiry: string }
let nextKey = 1;

/** Goods receipt (GRN): stock goes up now at cost; the bill is recorded later. */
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
  const [lines, setLines] = useState<Line[]>(() => (initial?.lines.length ? initial.lines : [{ itemId: "", qty: "", rate: "" }]).map((l) => ({ ...l, key: nextKey++, batchNo: "", expiry: "" })));
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const update = (key: number, patch: Partial<Line>) => setLines((ls) => ls.map((l) => (l.key === key ? { ...l, ...patch } : l)));
  const goods = items.filter((i) => i.kind === "goods" && !i.archived).sort((a, b) => localName(a, locale).localeCompare(localName(b, locale)));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const r = await api<{ id: string }>("/goods-receipts", {
        body: {
          supplierId, orderId: initial?.orderId, warehouseId, date, supplierChallan: challan || undefined,
          lines: lines.filter((l) => l.itemId && Number(l.qty) > 0).map((l) => ({
            itemId: l.itemId, qty: l.qty, ...(l.rate ? { rate: l.rate } : {}), ...(l.orderLineId ? { orderLineId: l.orderLineId } : {}),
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
        </div>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[780px] text-sm">
            <thead className="text-left text-muted">
              <tr className="border-b border-border">
                <th className="py-2 pr-3 font-medium">{t("purchase.item")}</th>
                <th className="w-32 py-2 pr-3 text-right font-medium">{t("purchase.qty")}</th>
                <th className="w-32 py-2 pr-3 text-right font-medium">{t("purchase.rate")}</th>
                <th className="w-36 py-2 pr-3 font-medium">{t("sj.batch")}</th>
                <th className="w-40 py-2 pr-3 font-medium">{t("sj.expiry")}</th>
                <th className="w-10" />
              </tr>
            </thead>
            <tbody>
              {lines.map((l, i) => {
                const item = items.find((x) => x.id === l.itemId);
                return (
                  <tr key={l.key} className="border-b border-border">
                    <td className="py-2 pr-3">
                      <Select value={l.itemId} disabled={!!l.orderLineId} onChange={(e) => update(l.key, { itemId: e.target.value, rate: l.rate || String(Number(items.find((x) => x.id === e.target.value)?.purchaseRate ?? "")) })} aria-label={`${t("purchase.item")} ${i + 1}`}>
                        <option value="">{t("purchase.chooseItem")}</option>
                        {goods.map((it) => <option key={it.id} value={it.id}>{localName(it, locale)}</option>)}
                      </Select>
                    </td>
                    <td className="py-2 pr-3">
                      <Input value={l.qty} onChange={(e) => update(l.key, { qty: e.target.value })} inputMode="decimal" className="num text-right" aria-label={t("purchase.qty")} />
                      {l.maxQty ? <span className="block pt-0.5 text-right text-xs text-muted">≤ {Number(l.maxQty).toLocaleString("en-IN")} {item?.uom}</span> : null}
                    </td>
                    <td className="py-2 pr-3"><Input value={l.rate} onChange={(e) => update(l.key, { rate: e.target.value })} inputMode="decimal" className="num text-right" aria-label={t("purchase.rate")} /></td>
                    <td className="py-2 pr-3"><Input value={l.batchNo} onChange={(e) => update(l.key, { batchNo: e.target.value })} maxLength={40} required={item?.trackBatches} aria-label={t("sj.batch")} /></td>
                    <td className="py-2 pr-3"><Input type="date" value={l.expiry} onChange={(e) => update(l.key, { expiry: e.target.value })} aria-label={t("sj.expiry")} /></td>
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
        {!initial ? <Button type="button" variant="ghost" onClick={() => setLines((ls) => [...ls, { key: nextKey++, itemId: "", qty: "", rate: "", batchNo: "", expiry: "" }])} className="-ml-3 mt-2"><Plus className="size-4" aria-hidden />{t("vouchers.addLine")}</Button> : null}
      </Card>
      {error ? <Alert>{error}</Alert> : null}
      <div className="flex gap-3">
        <Button type="submit" disabled={busy || !supplierId}>{t("purchase.receipts.new")}</Button>
        <Button type="button" variant="ghost" onClick={() => router.back()}>{t("common.cancel")}</Button>
      </div>
    </form>
  );
}
