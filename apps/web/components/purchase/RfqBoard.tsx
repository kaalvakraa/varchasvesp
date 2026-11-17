"use client";

import clsx from "clsx";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useCallback, useEffect, useState } from "react";
import { api } from "@/lib/client-api";
import { errorText } from "@/lib/error-text";
import { rupees, todayIso } from "@/lib/format";
import { Alert, Badge, Button, Card, Field, Input, Select } from "../ui";

export interface RfqQuote {
  id: string; supplierId: string; supplier: string; rate: string; extraCost: string; landed: string; minQty: string | null; leadDays: number | null; validUntil: string | null;
  expired: boolean; belowMoq: boolean; freightEstimated: boolean; cheapest: boolean; overCheapestPct: string | null;
}
export interface RfqData {
  id: string; number: string; date: string; respondBy: string | null; status: string; narration: string | null;
  suppliers: { supplierId: string; name: string }[];
  /** How each answer arrived, by answer id: typed in by the buyer, or received online from the supplier's own link. */
  responseSources?: Record<string, "buyer" | "online">;
  lines: { lineId: string; lineNo: number; itemId: string; item: string; qty: string; note: string | null; awardedQty: string }[];
  grid: {
    rows: { lineId: string; qty: string; quotes: RfqQuote[]; cheapestId: string | null }[];
    baskets: { supplierId: string; supplier: string; total: string; complete: boolean; quotedLines: number }[];
    cheapestWholeSupplierId: string | null;
  };
  awards: { id: string; lineId: string; responseId: string; supplierId: string; supplier: string; qty: string; purchaseOrderId: string | null; purchaseOrder: string | null }[];
}
const q = (v: string) => Number(v).toLocaleString("en-IN", { maximumFractionDigits: 3 });
const NUM = /^\d*\.?\d{0,4}$/;
interface InviteState { supplierId: string; supplier: string; sentAt: string; expiresAt: string; openedAt: string | null; usedAt: string | null; state: "sent" | "opened" | "answered" | "expired" }
interface MadeLink { supplierId: string; supplier: string; url: string; expiresAt: string }

/**
 * One request for quotation: what each supplier answered per line side by side, each supplier's whole-basket total, the awards (a line may be split
 * by typing a quantity against more than one answer) and the purchase orders made from them.
 */
export function RfqBoard({ data, canEdit, canOrder }: { data: RfqData; canEdit: boolean; canOrder: boolean }) {
  const t = useTranslations();
  const router = useRouter();
  const live = data.status === "open" || data.status === "awarded";
  const ordered = data.awards.some((a) => a.purchaseOrderId);
  const pending = data.awards.filter((a) => !a.purchaseOrderId);
  const [pick, setPick] = useState<Record<string, string>>(() => Object.fromEntries(data.awards.filter((a) => !a.purchaseOrderId).map((a) => [a.responseId, String(Number(a.qty))])));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [made, setMade] = useState<{ id: string; number: string }[]>([]);
  const [answerOpen, setAnswerOpen] = useState(false);
  const [cancelReason, setCancelReason] = useState("");
  const [invites, setInvites] = useState<InviteState[]>([]);
  const [links, setLinks] = useState<MadeLink[]>([]);
  const [copied, setCopied] = useState<string | null>(null);
  const loadInvites = useCallback(() => { api<InviteState[]>(`/purchase/rfqs/${data.id}/invites`).then(setInvites).catch(() => setInvites([])); }, [data.id]);
  useEffect(() => { loadInvites(); }, [loadInvites, data.grid.rows]);
  const makeLinks = () => run(async () => {
    const r = await api<{ links: MadeLink[] }>(`/purchase/rfqs/${data.id}/invites`, { body: {} });
    setLinks(r.links);
    loadInvites();
  });
  async function copy(url: string) {
    try { await navigator.clipboard.writeText(url); setCopied(url); } catch { setCopied(null); }
  }

  async function run(fn: () => Promise<void>) {
    setBusy(true); setError(null);
    try { await fn(); router.refresh(); } catch (err) { setError(errorText(t, err, ["rfq.errors", "quotes.errors", "purchase.errors"])); } finally { setBusy(false); }
  }
  const award = () => run(async () => {
    const awards = data.grid.rows.flatMap((r) => r.quotes.filter((x) => Number(pick[x.id] ?? 0) > 0).map((x) => ({ lineId: r.lineId, responseId: x.id, qty: pick[x.id]! })));
    await api(`/purchase/rfqs/${data.id}/award`, { body: { awards } });
  });
  const awardWhole = (supplierId: string) => run(async () => {
    const r = await api<RfqData>(`/purchase/rfqs/${data.id}/award`, { body: { wholeSupplierId: supplierId } });
    setPick(Object.fromEntries(r.awards.map((a) => [a.responseId, String(Number(a.qty))])));
  });
  const cheapestEach = () => setPick(Object.fromEntries(data.grid.rows.filter((r) => r.cheapestId).map((r) => [r.cheapestId!, String(Number(r.qty))])));
  const convert = () => run(async () => {
    const r = await api<{ orders: { id: string; number: string }[] }>(`/purchase/rfqs/${data.id}/convert`, { body: { date: todayIso() } });
    setMade(r.orders);
  });
  const cancel = () => run(async () => { await api(`/purchase/rfqs/${data.id}/cancel`, { body: { reason: cancelReason.trim() } }); });
  async function answer(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const s = (k: string) => String(f.get(k) ?? "").trim();
    await run(async () => {
      await api(`/purchase/rfqs/${data.id}/responses`, { body: {
        supplierId: s("supplierId"), lineId: s("lineId"), rate: s("rate"),
        ...(s("extraCost") ? { extraCost: s("extraCost") } : {}), ...(s("minQty") ? { minQty: s("minQty") } : {}), ...(s("leadDays") ? { leadDays: Number(s("leadDays")) } : {}),
        ...(s("validUntil") ? { validUntil: s("validUntil") } : {}), ...(s("note") ? { note: s("note") } : {}),
      } });
      form.reset();
    });
  }
  const statusTone = data.status === "cancelled" ? "danger" : data.status === "closed" ? "success" : data.status === "awarded" ? "info" : "neutral";
  const anyPicked = Object.values(pick).some((v) => Number(v) > 0);

  return (
    <div className="flex flex-col gap-4">
      <Card className="flex flex-wrap items-center gap-3">
        <h2 className="font-semibold">{data.number}</h2>
        <Badge tone={statusTone}>{t(`rfq.status.${data.status}`)}</Badge>
        <span className="text-sm text-muted">{data.date}{data.respondBy ? ` · ${t("rfq.respondBy", { date: data.respondBy })}` : ""}</span>
        {data.narration ? <span className="text-sm text-muted">{data.narration}</span> : null}
        {canEdit && live && !ordered ? (
          <span className="ml-auto flex items-center gap-2">
            <Input value={cancelReason} onChange={(e) => setCancelReason(e.target.value)} placeholder={t("rfq.cancelReason")} aria-label={t("rfq.cancelReason")} className="h-8 w-48" maxLength={300} />
            <Button variant="outline" className="h-8" onClick={() => void cancel()} disabled={busy || cancelReason.trim().length < 3}>{t("rfq.cancel")}</Button>
          </span>
        ) : null}
      </Card>
      {error ? <Alert>{error}</Alert> : null}
      {made.length ? (
        <div role="status" className="rounded-md border border-success/30 bg-success-soft px-3 py-2 text-sm text-success">
          {t("rfq.made")} {made.map((o, i) => <span key={o.id}>{i ? ", " : ""}<Link href={`/purchase/orders/${o.id}`} className="underline">{o.number}</Link></span>)}
        </div>
      ) : null}

      <Card className="overflow-hidden p-0">
        <div className="flex flex-wrap items-center gap-3 border-b border-border px-4 py-3">
          <h3 className="font-semibold">{t("rfq.compare")}</h3>
          {canEdit && live ? (
            <span className="ml-auto flex flex-wrap gap-2">
              <Button variant="outline" className="h-8" onClick={cheapestEach} disabled={busy}>{t("rfq.cheapestEach")}</Button>
              <Button className="h-8" onClick={() => void award()} disabled={busy || !anyPicked}>{t("rfq.award")}</Button>
              {canOrder && pending.length ? <Button className="h-8" onClick={() => void convert()} disabled={busy}>{t("rfq.makeOrders")}</Button> : null}
            </span>
          ) : null}
        </div>
        <div data-no-stack className="overflow-x-auto">
          <table className="w-full text-sm" style={{ minWidth: 220 + data.suppliers.length * 190 }}>
            <thead className="text-left text-muted">
              <tr className="border-b border-border">
                <th className="px-4 py-2 font-medium">{t("rfq.item")}</th>
                {data.suppliers.map((s) => <th key={s.supplierId} className="px-3 py-2 font-medium">{s.name}</th>)}
              </tr>
            </thead>
            <tbody>
              {data.lines.map((l) => {
                const row = data.grid.rows.find((r) => r.lineId === l.lineId)!;
                return (
                  <tr key={l.lineId} className="border-b border-border align-top last:border-0">
                    <td className="px-4 py-2"><span className="font-medium">{l.item}</span><span className="num block text-xs text-muted">{t("rfq.wanted", { n: q(l.qty) })}{Number(l.awardedQty) > 0 ? ` · ${t("rfq.awardedQty", { n: q(l.awardedQty) })}` : ""}</span></td>
                    {data.suppliers.map((s) => {
                      const x = row.quotes.find((z) => z.supplierId === s.supplierId);
                      if (!x) return <td key={s.supplierId} className="px-3 py-2 text-faint">-</td>;
                      const awarded = data.awards.find((a) => a.responseId === x.id && a.purchaseOrderId);
                      return (
                        <td key={s.supplierId} className={clsx("px-3 py-2", x.cheapest && "bg-success-soft/50", x.expired && "text-faint")}>
                          <span className="num font-semibold">{rupees(x.landed)}</span>
                          <span className="num block text-xs text-muted">{rupees(x.rate)}{Number(x.extraCost) ? ` + ${rupees(x.extraCost)}` : ""}{x.leadDays !== null ? ` · ${t("rfq.days", { n: x.leadDays })}` : ""}</span>
                          <span className="flex flex-wrap gap-1 pt-0.5">
                            {x.cheapest ? <span className="rounded bg-success-soft px-1.5 text-xs text-success">{t("quotes.cheapest")}</span> : null}
                            {data.responseSources?.[x.id] === "online" ? <span className="rounded bg-surface-2 px-1.5 text-xs text-muted">{t("rfq.receivedOnline")}</span> : null}
                            {x.expired ? <span className="rounded bg-surface-2 px-1.5 text-xs text-muted">{t("quotes.expired")}</span> : null}
                            {x.belowMoq ? <span className="rounded bg-accent-soft px-1.5 text-xs text-accent">{t("quotes.belowMoq", { n: Number(x.minQty) })}</span> : null}
                          </span>
                          {awarded ? <span className="num mt-1 block text-xs font-medium text-primary">{t("rfq.ordered", { n: q(awarded.qty), po: awarded.purchaseOrder ?? "" })}</span> : canEdit && live && !x.expired ? (
                            <Input inputMode="decimal" value={pick[x.id] ?? ""} onChange={(e) => NUM.test(e.target.value) && setPick((p) => ({ ...p, [x.id]: e.target.value }))}
                              placeholder={t("rfq.awardQty")} aria-label={`${s.name}: ${t("rfq.awardQty")}`} className="num mt-1 h-7 w-24 text-right" />
                          ) : null}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>

      {data.grid.baskets.length ? (
        <Card className="overflow-hidden p-0">
          <h3 className="border-b border-border px-4 py-3 font-semibold">{t("rfq.baskets")}</h3>
          <div data-no-stack className="overflow-x-auto">
            <table className="w-full min-w-[480px] text-sm">
              <thead className="text-left text-muted"><tr className="border-b border-border"><th className="px-4 py-2 font-medium">{t("rfq.supplier")}</th><th className="px-3 py-2 text-right font-medium">{t("rfq.basket")}</th><th className="px-3 py-2 font-medium">{t("rfq.coverage")}</th><th className="w-40" /></tr></thead>
              <tbody>
                {data.grid.baskets.map((b) => (
                  <tr key={b.supplierId} className="border-b border-border last:border-0">
                    <td className="px-4 py-2 font-medium">{b.supplier}{b.supplierId === data.grid.cheapestWholeSupplierId ? <span className="ml-2 rounded bg-success-soft px-1.5 text-xs font-normal text-success">{t("rfq.cheapestWhole")}</span> : null}</td>
                    <td className="num px-3 py-2 text-right font-semibold">{rupees(b.total)}</td>
                    <td className="px-3 py-2 text-muted">{b.complete ? t("rfq.allLines") : t("rfq.someLines", { n: b.quotedLines, of: data.lines.length })}</td>
                    <td className="px-3 py-2 text-right">{canEdit && live && b.complete && !ordered ? <Button variant="outline" className="h-8" onClick={() => void awardWhole(b.supplierId)} disabled={busy}>{t("rfq.awardAll")}</Button> : null}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="px-4 py-2 text-xs text-muted">{t("rfq.basketNote")}</p>
        </Card>
      ) : null}

      {canEdit && live ? (
        <Card>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-semibold">{t("rfq.linksTitle")}</h3>
            <Button variant="outline" className="h-8" onClick={() => void makeLinks()} disabled={busy}>{invites.length ? t("rfq.linksRemake") : t("rfq.linksMake")}</Button>
          </div>
          <p className="mt-1 text-sm text-muted">{t("rfq.linksHelp")}</p>
          {links.length ? (
            <ul className="mt-3 flex flex-col gap-2">
              {links.map((l) => (
                <li key={l.supplierId} className="flex flex-wrap items-center gap-2 rounded-md border border-border px-3 py-2 text-sm">
                  <span className="font-medium">{l.supplier}</span>
                  <input readOnly value={l.url} aria-label={`${l.supplier}: ${t("rfq.linkOf")}`} onFocus={(e) => e.currentTarget.select()} className="num min-w-0 flex-1 rounded border border-border bg-surface px-2 py-1 text-xs" />
                  <Button variant="outline" className="h-8" onClick={() => void copy(l.url)}>{copied === l.url ? t("rfq.linkCopied") : t("rfq.linkCopy")}</Button>
                </li>
              ))}
              <li className="text-xs text-muted">{t("rfq.linksOnce")}</li>
            </ul>
          ) : null}
          {invites.length ? (
            <div data-no-stack className="mt-3 overflow-x-auto">
              <table className="w-full min-w-[420px] text-sm">
                <thead className="text-left text-muted"><tr className="border-b border-border"><th className="py-1.5 pr-3 font-medium">{t("rfq.supplier")}</th><th className="px-3 py-1.5 font-medium">{t("rfq.linkState")}</th><th className="px-3 py-1.5 font-medium">{t("rfq.linkExpires")}</th></tr></thead>
                <tbody>
                  {invites.map((i) => (
                    <tr key={i.supplierId} className="border-b border-border last:border-0">
                      <td className="py-1.5 pr-3 font-medium">{i.supplier}</td>
                      <td className="px-3 py-1.5"><Badge tone={i.state === "answered" ? "success" : i.state === "expired" ? "danger" : "neutral"}>{t(`rfq.linkStates.${i.state}`)}</Badge></td>
                      <td className="num px-3 py-1.5 text-muted">{i.expiresAt.slice(0, 10)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : null}
        </Card>
      ) : null}

      {canEdit && live ? (
        <Card>
          <div className="flex items-center justify-between">
            <h3 className="font-semibold">{t("rfq.record")}</h3>
            <Button variant="outline" className="h-8" onClick={() => setAnswerOpen((v) => !v)}>{answerOpen ? t("common.cancel") : t("rfq.recordOpen")}</Button>
          </div>
          {answerOpen ? (
            <form onSubmit={answer} className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <Field label={t("rfq.supplier")} htmlFor="rf-sup"><Select id="rf-sup" name="supplierId" required defaultValue=""><option value="" disabled>-</option>{data.suppliers.map((s) => <option key={s.supplierId} value={s.supplierId}>{s.name}</option>)}</Select></Field>
              <Field label={t("rfq.item")} htmlFor="rf-line"><Select id="rf-line" name="lineId" required defaultValue=""><option value="" disabled>-</option>{data.lines.map((l) => <option key={l.lineId} value={l.lineId}>{l.item}</option>)}</Select></Field>
              <Field label={t("quotes.rate")} htmlFor="rf-rate"><Input id="rf-rate" name="rate" inputMode="decimal" required className="num" /></Field>
              <Field label={t("quotes.extra")} htmlFor="rf-extra"><Input id="rf-extra" name="extraCost" inputMode="decimal" className="num" /></Field>
              <Field label={t("quotes.minQty")} htmlFor="rf-min"><Input id="rf-min" name="minQty" inputMode="decimal" className="num" /></Field>
              <Field label={t("quotes.lead")} htmlFor="rf-lead"><Input id="rf-lead" name="leadDays" inputMode="numeric" className="num" /></Field>
              <Field label={t("quotes.validUntil")} htmlFor="rf-valid"><Input id="rf-valid" name="validUntil" type="date" /></Field>
              <Field label={t("quotes.note")} htmlFor="rf-note"><Input id="rf-note" name="note" maxLength={160} /></Field>
              <div className="flex items-end"><Button type="submit" disabled={busy}>{t("common.save")}</Button></div>
            </form>
          ) : <p className="mt-1 text-sm text-muted">{t("rfq.recordHelp")}</p>}
        </Card>
      ) : null}
    </div>
  );
}
