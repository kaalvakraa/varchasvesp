"use client";

import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { api } from "@/lib/client-api";
import { errorText } from "@/lib/error-text";
import { Alert, Button, Card, Field, Input, Select, cn, gridCellClass } from "../ui";
import { OrderSizeGrid } from "./OrderSizeGrid";

export interface EditorLine { id: string; itemId: string; item: string; qty: string; rate: string; discount: string; delivered: string; invoiced: string }
interface Row { key: string; id?: string; itemId: string; item: string; qty: string; rate: string; discount: string; fixed: boolean; floor: number }
const NUM = /^\d*\.?\d{0,4}$/;
let seq = 1;

/**
 * Changes the lines of an open order: quantity, rate and discount, a line taken out, a line added. A line cannot go below what has been sent
 * or billed, and a line that has been sent cannot be removed. The server checks all of it again (pick lists, credit, stock set aside).
 */
export function OrderEditor({ orderId, lines, items, canOverrideCredit }: { orderId: string; lines: EditorLine[]; items: { id: string; name: string; saleRate: string }[]; canOverrideCredit: boolean }) {
  const t = useTranslations();
  const router = useRouter();
  const start = (): Row[] => lines.map((l) => {
    const done = Math.max(Number(l.delivered), Number(l.invoiced));
    return { key: l.id, id: l.id, itemId: l.itemId, item: l.item, qty: String(Number(l.qty)), rate: String(Number(l.rate)), discount: String(Number(l.discount)), fixed: done > 0, floor: done };
  });
  const [open, setOpen] = useState(false);
  const [rows, setRows] = useState<Row[]>(start);
  const [reason, setReason] = useState("");
  const [override, setOverride] = useState(false);
  const [overrideReason, setOverrideReason] = useState("");
  const [add, setAdd] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [blocked, setBlocked] = useState(false);

  const set = (key: string, patch: Partial<Row>) => setRows((rs) => rs.map((r) => (r.key === key ? { ...r, ...patch } : r)));
  const num = (key: string, field: "qty" | "rate" | "discount", v: string) => { if (NUM.test(v)) set(key, { [field]: v }); };
  const invalid = rows.length === 0 || rows.some((r) => !(Number(r.qty) > 0) || r.qty === "" || r.rate === "" || Number(r.qty) < r.floor);

  /** A box in the colour-size grid: changes the line for that item, takes it off when emptied (never one that has been sent or billed), or adds one. */
  function setCell(itemId: string, v: string, variant: { name: string; rate: string }) {
    setRows((rs) => {
      const cur = rs.find((r) => r.itemId === itemId);
      const empty = v === "" || Number(v) === 0;
      if (cur) {
        if (empty && !cur.fixed && cur.floor === 0) return rs.filter((r) => r.itemId !== itemId);
        return rs.map((r) => (r.itemId === itemId ? { ...r, qty: v } : r));
      }
      if (empty) return rs;
      return [...rs, { key: `new-${seq++}`, itemId, item: variant.name, qty: v, rate: variant.rate, discount: "0", fixed: false, floor: 0 }];
    });
  }

  function addLine() {
    const it = items.find((i) => i.id === add);
    if (!it) return;
    setRows((rs) => [...rs, { key: `new-${seq++}`, itemId: it.id, item: it.name, qty: "1", rate: String(Number(it.saleRate || 0)), discount: "0", fixed: false, floor: 0 }]);
    setAdd("");
  }

  async function save() {
    setBusy(true); setError(null); setBlocked(false);
    try {
      await api(`/sales-orders/${orderId}/lines`, { method: "PUT", body: {
        lines: rows.map((r) => ({ ...(r.id ? { id: r.id } : {}), itemId: r.itemId, qty: r.qty, rate: r.rate, ...(Number(r.discount) > 0 ? { discount: Number(r.discount).toFixed(2) } : { discount: "0" }) })),
        ...(reason.trim() ? { reason: reason.trim() } : {}),
        ...(override ? { overrideCredit: true, overrideReason: overrideReason.trim() } : {}),
      } });
      setOpen(false); setOverride(false); setOverrideReason(""); setReason("");
      router.refresh();
    } catch (err) {
      const code = (err as { code?: string }).code;
      setBlocked(code === "credit_blocked" || code === "overdue_blocked");
      setError(errorText(t, err, ["orderEdit.errors", "reservations.errors", "sales.errors"]));
    } finally { setBusy(false); }
  }

  if (!open) {
    return <div className="mt-4"><Button variant="outline" onClick={() => { setRows(start()); setOpen(true); }}>{t("orderEdit.open")}</Button></div>;
  }
  return (
    <Card className="mt-4">
      <h2 className="font-semibold">{t("orderEdit.title")}</h2>
      <p className="mt-0.5 text-sm text-muted">{t("orderEdit.help")}</p>
      {error ? <div className="mt-3"><Alert>{error}</Alert></div> : null}
      <div data-no-stack className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-sm">
          <thead className="text-left text-muted">
            <tr className="border-b border-border [&>th]:border-r [&>th]:border-rule [&>th]:px-2 [&>th:last-child]:border-r-0">
              <th className="py-1 font-medium">{t("orderEdit.item")}</th>
              <th className="py-1 text-right font-medium">{t("orderEdit.sent")}</th>
              <th className="w-28 py-1 text-right font-medium">{t("orderEdit.qty")}</th>
              <th className="w-28 py-1 text-right font-medium">{t("orderEdit.rate")}</th>
              <th className="w-28 py-1 text-right font-medium">{t("orderEdit.discount")}</th>
              <th className="w-24" />
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.key} className="border-b border-rule [&>td]:border-r [&>td]:border-rule [&>td:last-child]:border-r-0">
                <td className="px-2 py-1 font-medium">{r.item}{!r.id ? <span className="ml-2 text-xs font-normal text-primary">{t("orderEdit.newLine")}</span> : null}</td>
                <td className="num px-2 py-1 text-right text-muted">{r.floor ? Number(r.floor).toLocaleString("en-IN") : "-"}</td>
                <td className="p-0"><Input inputMode="decimal" value={r.qty} onChange={(e) => num(r.key, "qty", e.target.value)} aria-label={`${r.item}: ${t("orderEdit.qty")}`} className={cn(gridCellClass, "num text-right")} aria-invalid={Number(r.qty) < r.floor} /></td>
                <td className="p-0"><Input inputMode="decimal" value={r.rate} onChange={(e) => num(r.key, "rate", e.target.value)} aria-label={`${r.item}: ${t("orderEdit.rate")}`} className={cn(gridCellClass, "num text-right")} /></td>
                <td className="p-0"><Input inputMode="decimal" value={r.discount} onChange={(e) => num(r.key, "discount", e.target.value)} aria-label={`${r.item}: ${t("orderEdit.discount")}`} className={cn(gridCellClass, "num text-right")} /></td>
                <td className="py-1 text-right">
                  <button type="button" disabled={r.fixed || rows.length < 2} onClick={() => setRows((rs) => rs.filter((x) => x.key !== r.key))}
                    className="rounded px-2 py-1 text-xs text-muted hover:bg-surface-2 hover:text-danger focus-visible:outline-2 focus-visible:outline-primary disabled:opacity-40" title={r.fixed ? t("orderEdit.cannotRemove") : undefined}>{t("orderEdit.remove")}</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-3 flex flex-wrap items-end gap-3">
        <Field label={t("orderEdit.addItem")} htmlFor="oe-add">
          <Select id="oe-add" value={add} onChange={(e) => setAdd(e.target.value)} className="w-72 max-w-full"><option value="">-</option>{items.map((i) => <option key={i.id} value={i.id}>{i.name}</option>)}</Select>
        </Field>
        <Button type="button" variant="outline" onClick={addLine} disabled={!add}>{t("orderEdit.add")}</Button>
      </div>
      <OrderSizeGrid rows={rows} onSet={setCell} />
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <Field label={t("orderEdit.reason")} htmlFor="oe-reason"><Input id="oe-reason" value={reason} onChange={(e) => setReason(e.target.value)} maxLength={200} /></Field>
        {blocked && canOverrideCredit ? (
          <div className="flex flex-col gap-2">
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={override} onChange={(e) => setOverride(e.target.checked)} />{t("orderEdit.override")}</label>
            {override ? <Input value={overrideReason} onChange={(e) => setOverrideReason(e.target.value)} placeholder={t("orderEdit.overrideReason")} maxLength={200} aria-label={t("orderEdit.overrideReason")} /> : null}
          </div>
        ) : null}
      </div>
      <div className="mt-4 flex gap-2">
        <Button onClick={() => void save()} disabled={busy || invalid || (override && overrideReason.trim().length < 3)}>{t("orderEdit.save")}</Button>
        <Button variant="outline" onClick={() => setOpen(false)} disabled={busy}>{t("common.cancel")}</Button>
      </div>
    </Card>
  );
}
