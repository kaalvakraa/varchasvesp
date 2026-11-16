"use client";

import { useFormatter, useTranslations } from "next-intl";
import { useCallback, useEffect, useState } from "react";
import { api } from "@/lib/client-api";
import { errorText } from "@/lib/error-text";
import { todayIso } from "@/lib/format";
import { Alert, Badge, Button, Card, Select } from "../ui";

interface Claim {
  id: string; supplier: string; receipt: string; receiptDate: string; item: string; kind: "short" | "damaged" | "returned"; qty: string; value: string;
  status: "open" | "settled" | "waived"; state: "open" | "due_soon" | "overdue" | "closed"; deadline: string; owner: string | null; debitNote: string | null; settledOn: string | null; note: string | null;
}
interface Data { claims: Claim[]; open: { count: number; value: string; overdue: number } }

const NS = ["supplierCycle.errors", "purchase.errors"];

/** What suppliers owe us for goods that came short or damaged or went back: who is chasing each, by when, and how it ended. */
export function ClaimsBoard({ canEdit, canApprove }: { canEdit: boolean; canApprove: boolean }) {
  const t = useTranslations();
  const format = useFormatter();
  const [status, setStatus] = useState<"open" | "settled" | "waived">("open");
  const [data, setData] = useState<Data | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const money = (v: string) => format.number(Number(v), { style: "currency", currency: "INR" });
  const fail = useCallback((err: unknown) => setError(errorText(t, err, NS)), [t]);
  const load = useCallback(() => { api<Data>(`/supplier-claims?status=${status}`).then((d) => { setData(d); setError(null); }).catch(fail); }, [status, fail]);
  useEffect(() => { load(); }, [load]);

  async function run(fn: () => Promise<unknown>) {
    setBusy(true); setError(null);
    try { await fn(); load(); } catch (err) { fail(err); } finally { setBusy(false); }
  }
  const settle = (c: Claim) => { const note = window.prompt(t("supplierCycle.claims.settlePrompt")); if (note === null) return; void run(() => api(`/supplier-claims/${c.id}/settle`, { body: note.trim() ? { note: note.trim() } : {} })); };
  const waive = (c: Claim) => { const reason = window.prompt(t("supplierCycle.claims.waivePrompt")); if (!reason || reason.trim().length < 3) return; void run(() => api(`/supplier-claims/${c.id}/waive`, { body: { reason: reason.trim() } })); };
  const debit = (c: Claim) => void run(() => api(`/supplier-claims/${c.id}/debit-note`, { body: { date: todayIso() } }));
  const tone = (s: Claim["state"]) => (s === "overdue" ? "danger" : s === "due_soon" ? "warning" : s === "closed" ? "neutral" : "info");

  return (
    <div className="flex flex-col gap-4">
      <Card className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm">{data ? t("supplierCycle.claims.summary", { count: data.open.count, value: money(data.open.value), overdue: data.open.overdue }) : t("common.loading")}</p>
        <Select value={status} onChange={(e) => setStatus(e.target.value as typeof status)} className="w-40" aria-label={t("supplierCycle.claims.status")}>
          {(["open", "settled", "waived"] as const).map((s) => <option key={s} value={s}>{t(`supplierCycle.claims.statusName.${s}`)}</option>)}
        </Select>
      </Card>
      {error ? <Alert>{error}</Alert> : null}
      <Card className="overflow-x-auto p-0">
        {data && data.claims.length === 0 ? <p className="px-4 py-6 text-sm text-muted">{t("supplierCycle.claims.empty")}</p> : null}
        {data && data.claims.length ? (
          <table className="w-full min-w-[860px] text-sm">
            <thead className="text-left text-muted"><tr className="border-b border-border">
              <th className="px-4 py-2 font-medium">{t("supplierCycle.claims.supplier")}</th><th className="px-3 py-2 font-medium">{t("supplierCycle.claims.receipt")}</th><th className="px-3 py-2 font-medium">{t("supplierCycle.claims.item")}</th>
              <th className="px-3 py-2 font-medium">{t("supplierCycle.claims.kind")}</th><th className="px-3 py-2 text-right font-medium">{t("supplierCycle.claims.qty")}</th><th className="px-3 py-2 text-right font-medium">{t("supplierCycle.claims.value")}</th>
              <th className="px-3 py-2 font-medium">{t("supplierCycle.claims.deadline")}</th><th className="px-3 py-2 font-medium">{t("supplierCycle.claims.owner")}</th><th className="w-56" />
            </tr></thead>
            <tbody>{data.claims.map((c) => (
              <tr key={c.id} className="border-b border-rule align-top last:border-0">
                <td className="px-4 py-2 font-medium">{c.supplier}</td>
                <td className="px-3 py-2">{c.receipt}<div className="text-xs text-muted">{c.receiptDate}</div></td>
                <td className="px-3 py-2">{c.item}</td>
                <td className="px-3 py-2">{t(`supplierCycle.claims.kindName.${c.kind}`)}</td>
                <td className="num px-3 py-2 text-right">{Number(c.qty)}</td>
                <td className="num px-3 py-2 text-right font-medium">{money(c.value)}</td>
                <td className="px-3 py-2">{c.deadline}<div><Badge tone={tone(c.state)}>{t(`supplierCycle.claims.state.${c.state}`)}</Badge></div></td>
                <td className="px-3 py-2">{c.owner ?? "-"}{c.debitNote ? <div className="text-xs text-muted">{c.debitNote}</div> : null}{c.note && c.status !== "open" ? <div className="text-xs text-muted">{c.note}</div> : null}</td>
                <td className="whitespace-nowrap px-3 py-2 text-right">
                  {c.status === "open" && canEdit ? (
                    <>
                      {c.kind !== "returned" ? <Button variant="outline" disabled={busy} onClick={() => debit(c)}>{t("supplierCycle.claims.debitNote")}</Button> : null}{" "}
                      <Button variant="ghost" disabled={busy} onClick={() => settle(c)}>{t("supplierCycle.claims.settle")}</Button>
                      {canApprove ? <Button variant="ghost" disabled={busy} onClick={() => waive(c)}>{t("supplierCycle.claims.waive")}</Button> : null}
                    </>
                  ) : null}
                </td>
              </tr>
            ))}</tbody>
          </table>
        ) : null}
      </Card>
    </div>
  );
}
