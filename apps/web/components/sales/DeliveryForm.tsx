"use client";

import { Plus, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import { ApiError, api } from "@/lib/client-api";
import { localName, todayIso } from "@/lib/format";
import type { CustomerOption, ItemOption, WarehouseOption } from "@/lib/masters";
import { Alert, Button, Card, Field, Input, Select } from "../ui";

export interface DeliveryDraftLine { itemId: string; qty: string; orderLineId?: string; maxQty?: string }
interface Line extends DeliveryDraftLine { key: number; batchNo: string }
let nextKey = 1;

/** Delivery challan: goods leave the warehouse now; the invoice can follow. */
export function DeliveryForm({ customers, items, warehouses, initial }: {
  customers: CustomerOption[]; items: ItemOption[]; warehouses: WarehouseOption[];
  initial?: { customerId: string; orderId: string; orderNumber: string; lines: DeliveryDraftLine[] };
}) {
  const t = useTranslations();
  const locale = useLocale();
  const router = useRouter();
  const [customerId, setCustomerId] = useState(initial?.customerId ?? "");
  const [warehouseId, setWarehouseId] = useState(warehouses.find((w) => w.isDefault)?.id ?? warehouses[0]?.id ?? "");
  const [date, setDate] = useState(todayIso());
  const [lines, setLines] = useState<Line[]>(() => (initial?.lines.length ? initial.lines : [{ itemId: "", qty: "" }]).map((l) => ({ ...l, key: nextKey++, batchNo: "" })));
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const update = (key: number, patch: Partial<Line>) => setLines((ls) => ls.map((l) => (l.key === key ? { ...l, ...patch } : l)));
  const goods = items.filter((i) => i.kind === "goods" && !i.archived).sort((a, b) => localName(a, locale).localeCompare(localName(b, locale)));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const r = await api<{ id: string }>("/delivery-notes", {
        body: {
          customerId, orderId: initial?.orderId, warehouseId, date,
          lines: lines.filter((l) => l.itemId && Number(l.qty) > 0).map((l) => ({ itemId: l.itemId, qty: l.qty, ...(l.orderLineId ? { orderLineId: l.orderLineId } : {}), ...(l.batchNo ? { batchNo: l.batchNo } : {}) })),
        },
      });
      router.push(`/sales/deliveries/${r.id}`);
      router.refresh();
    } catch (err) {
      const code = err instanceof ApiError ? err.code : "generic";
      const key = [`sales.errors.${code}`, `sj.errors.${code}`, `vouchers.errors.${code}`].find((k) => t.has(k));
      setError(key ? t(key) : t("auth.errors.generic"));
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-6">
      <Card>
        {initial ? <p className="mb-4 text-sm text-muted">{t("sales.deliveries.fromOrder", { number: initial.orderNumber })}</p> : null}
        <div className="grid gap-4 md:grid-cols-3">
          <Field label={t("sales.customer")} htmlFor="d-cust">
            <Select id="d-cust" value={customerId} onChange={(e) => setCustomerId(e.target.value)} required disabled={!!initial}>
              <option value="">{t("sales.chooseCustomer")}</option>
              {customers.map((c) => <option key={c.id} value={c.id}>{localName(c, locale)}</option>)}
            </Select>
          </Field>
          <Field label={t("stock.warehouse")} htmlFor="d-wh">
            <Select id="d-wh" value={warehouseId} onChange={(e) => setWarehouseId(e.target.value)}>{warehouses.map((w) => <option key={w.id} value={w.id}>{w.name}</option>)}</Select>
          </Field>
          <Field label={t("common.date")} htmlFor="d-date"><Input id="d-date" type="date" value={date} onChange={(e) => setDate(e.target.value)} required /></Field>
        </div>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[640px] text-sm">
            <thead className="text-left text-muted">
              <tr className="border-b border-border">
                <th className="py-2 pr-3 font-medium">{t("purchase.item")}</th>
                <th className="w-36 py-2 pr-3 text-right font-medium">{t("purchase.qty")}</th>
                <th className="w-40 py-2 pr-3 font-medium">{t("sj.batch")}</th>
                <th className="w-10" />
              </tr>
            </thead>
            <tbody>
              {lines.map((l, i) => {
                const item = items.find((x) => x.id === l.itemId);
                return (
                  <tr key={l.key} className="border-b border-border">
                    <td className="py-2 pr-3">
                      <Select value={l.itemId} disabled={!!l.orderLineId} onChange={(e) => update(l.key, { itemId: e.target.value })} aria-label={`${t("purchase.item")} ${i + 1}`}>
                        <option value="">{t("purchase.chooseItem")}</option>
                        {goods.map((it) => <option key={it.id} value={it.id}>{localName(it, locale)} ({Number(it.stockQty).toLocaleString("en-IN")} {it.uom})</option>)}
                      </Select>
                    </td>
                    <td className="py-2 pr-3">
                      <Input value={l.qty} onChange={(e) => update(l.key, { qty: e.target.value })} inputMode="decimal" className="num text-right" aria-label={t("purchase.qty")} />
                      {l.maxQty ? <span className="block pt-0.5 text-right text-xs text-muted">≤ {Number(l.maxQty).toLocaleString("en-IN")} {item?.uom}</span> : null}
                    </td>
                    <td className="py-2 pr-3"><Input value={l.batchNo} onChange={(e) => update(l.key, { batchNo: e.target.value })} maxLength={40} required={item?.trackBatches} aria-label={t("sj.batch")} /></td>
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
        {!initial ? <Button type="button" variant="ghost" onClick={() => setLines((ls) => [...ls, { key: nextKey++, itemId: "", qty: "", batchNo: "" }])} className="-ml-3 mt-2"><Plus className="size-4" aria-hidden />{t("vouchers.addLine")}</Button> : null}
      </Card>
      {error ? <Alert>{error}</Alert> : null}
      <div className="flex gap-3">
        <Button type="submit" disabled={busy || !customerId}>{t("sales.deliveries.new")}</Button>
        <Button type="button" variant="ghost" onClick={() => router.back()}>{t("common.cancel")}</Button>
      </div>
    </form>
  );
}
