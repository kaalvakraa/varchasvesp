"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { api } from "@/lib/client-api";
import { errorText } from "@/lib/error-text";
import { todayIso } from "@/lib/format";
import { Alert, Badge, Button, Card, Field, Input, Select } from "../ui";

export interface RfqRow { id: string; number: string; date: string; respondBy: string | null; status: string; lines: number; suppliers: number; answers: number; expected: number; awarded: number; ordered: number }
interface Draft { key: number; itemId: string; qty: string }
let nextKey = 1;

/** Requests for quotation, newest first, and a form to ask several suppliers for prices on several items at once. */
export function RfqList({ rows, items, suppliers, canCreate }: { rows: RfqRow[]; items: { id: string; name: string }[]; suppliers: { id: string; name: string }[]; canCreate: boolean }) {
  const t = useTranslations();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [lines, setLines] = useState<Draft[]>([{ key: nextKey++, itemId: "", qty: "" }]);
  const [chosen, setChosen] = useState<Set<string>>(new Set());
  const [respondBy, setRespondBy] = useState("");
  const [narration, setNarration] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const ready = lines.length > 0 && lines.every((l) => l.itemId && Number(l.qty) > 0) && chosen.size > 0;
  const toggle = (id: string) => setChosen((c) => { const n = new Set(c); if (n.has(id)) n.delete(id); else n.add(id); return n; });
  const patch = (key: number, p: Partial<Draft>) => setLines((ls) => ls.map((l) => (l.key === key ? { ...l, ...p } : l)));

  async function create(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true); setError(null);
    try {
      const r = await api<{ id: string }>("/purchase/rfqs", { body: {
        date: todayIso(), supplierIds: [...chosen], lines: lines.map((l) => ({ itemId: l.itemId, qty: l.qty })),
        ...(respondBy ? { respondBy } : {}), ...(narration.trim() ? { narration: narration.trim() } : {}),
      } });
      router.push(`/purchase/rfqs/${r.id}`);
    } catch (err) { setError(errorText(t, err, ["rfq.errors", "purchase.errors"])); setBusy(false); }
  }

  return (
    <div className="flex flex-col gap-4">
      {canCreate ? (
        <Card>
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm text-muted">{t("rfq.intro")}</p>
            <Button variant={open ? "outline" : "primary"} onClick={() => setOpen((v) => !v)}>{open ? t("common.cancel") : t("rfq.new")}</Button>
          </div>
          {open ? (
            <form onSubmit={create} className="mt-4 flex flex-col gap-4">
              {error ? <Alert>{error}</Alert> : null}
              <fieldset>
                <legend className="mb-1 text-sm font-medium">{t("rfq.askSuppliers")}</legend>
                <div className="flex flex-wrap gap-x-5 gap-y-1.5">
                  {suppliers.map((s) => <label key={s.id} className="flex items-center gap-2 text-sm"><input type="checkbox" checked={chosen.has(s.id)} onChange={() => toggle(s.id)} />{s.name}</label>)}
                </div>
              </fieldset>
              <div data-no-stack className="overflow-x-auto">
                <table className="w-full min-w-[420px] text-sm">
                  <thead className="text-left text-muted"><tr className="border-b border-border"><th className="py-2 pr-3 font-medium">{t("rfq.item")}</th><th className="w-32 px-2 py-2 text-right font-medium">{t("rfq.qty")}</th><th className="w-20" /></tr></thead>
                  <tbody>
                    {lines.map((l) => (
                      <tr key={l.key} className="border-b border-border last:border-0">
                        <td className="py-1.5 pr-3"><Select value={l.itemId} onChange={(e) => patch(l.key, { itemId: e.target.value })} aria-label={t("rfq.item")}><option value="">-</option>{items.map((i) => <option key={i.id} value={i.id}>{i.name}</option>)}</Select></td>
                        <td className="px-2 py-1.5"><Input inputMode="decimal" value={l.qty} onChange={(e) => /^\d*\.?\d{0,4}$/.test(e.target.value) && patch(l.key, { qty: e.target.value })} aria-label={t("rfq.qty")} className="num text-right" /></td>
                        <td className="py-1.5 text-right"><button type="button" disabled={lines.length < 2} onClick={() => setLines((ls) => ls.filter((x) => x.key !== l.key))} className="rounded px-2 py-1 text-xs text-muted hover:bg-surface-2 hover:text-danger disabled:opacity-40">{t("orderEdit.remove")}</button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="flex flex-wrap items-end gap-3">
                <Button type="button" variant="outline" onClick={() => setLines((ls) => [...ls, { key: nextKey++, itemId: "", qty: "" }])}>{t("rfq.addLine")}</Button>
                <Field label={t("rfq.respondByLabel")} htmlFor="rfq-by"><Input id="rfq-by" type="date" min={todayIso()} value={respondBy} onChange={(e) => setRespondBy(e.target.value)} /></Field>
                <div className="min-w-60 flex-1"><Field label={t("common.narration")} htmlFor="rfq-narr"><Input id="rfq-narr" value={narration} onChange={(e) => setNarration(e.target.value)} maxLength={300} /></Field></div>
                <Button type="submit" disabled={busy || !ready}>{t("rfq.create")}</Button>
              </div>
            </form>
          ) : null}
        </Card>
      ) : null}
      <Card className="overflow-hidden p-0">
        {rows.length ? (
          <div data-no-stack className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm">
              <thead className="text-left text-muted">
                <tr className="border-b border-border">
                  <th className="px-4 py-2 font-medium">{t("rfq.number")}</th><th className="px-3 py-2 font-medium">{t("common.date")}</th><th className="px-3 py-2 font-medium">{t("rfq.statusLabel")}</th>
                  <th className="px-3 py-2 text-right font-medium">{t("rfq.lines")}</th><th className="px-3 py-2 text-right font-medium">{t("rfq.suppliers")}</th><th className="px-3 py-2 text-right font-medium">{t("rfq.answers")}</th><th className="px-3 py-2 text-right font-medium">{t("rfq.ordersMade")}</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.id} className="border-b border-border last:border-0">
                    <td className="px-4 py-2 font-mono text-xs"><Link href={`/purchase/rfqs/${r.id}`} className="text-primary hover:underline">{r.number}</Link></td>
                    <td className="px-3 py-2 text-muted">{r.date}</td>
                    <td className="px-3 py-2"><Badge tone={r.status === "cancelled" ? "danger" : r.status === "closed" ? "success" : r.status === "awarded" ? "info" : "neutral"}>{t(`rfq.status.${r.status}`)}</Badge></td>
                    <td className="num px-3 py-2 text-right">{r.lines}</td><td className="num px-3 py-2 text-right">{r.suppliers}</td>
                    <td className="num px-3 py-2 text-right">{r.answers}/{r.expected}</td><td className="num px-3 py-2 text-right">{r.ordered}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : <p className="px-4 py-6 text-sm text-muted">{t("rfq.none")}</p>}
      </Card>
    </div>
  );
}
