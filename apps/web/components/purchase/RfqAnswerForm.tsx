"use client";

import { useTranslations } from "next-intl";
import { useRef,useState } from "react";
import { Alert, Button, Card, Field, Input } from "../ui";

export interface PublicRfq {
  company: string; supplier: string; number: string; date: string; respondBy: string | null; note: string | null; open: boolean; answered: boolean;
  lines: { lineId: string; lineNo: number; item: string; qty: string; note: string | null; answer: { rate: string; extraCost: string; minQty: string | null; leadDays: number | null; validUntil: string | null; note: string | null } | null }[];
}
interface Cell { rate: string; extraCost: string; minQty: string; leadDays: string; validUntil: string; note: string }
const DEC = /^\d*\.?\d{0,4}$/;
const KNOWN = ["link_used", "link_expired", "rfq_not_open", "valid_before_quoted", "response_awarded", "rate_invalid", "nothing_to_answer", "line_twice", "unknown_line"];
const q = (v: string) => Number(v).toLocaleString("en-IN", { maximumFractionDigits: 3 });

/**
 * The supplier's answer page: one card per line with the quantity wanted, and a rate, lead time and note for each line they quote. A line left blank is not quoted.
 * Sending uses the link up; a correction needs a new link from the buyer. No sign-in, and nothing here comes from or goes to anyone but this one request.
 */
export function RfqAnswerForm({ token, rfq }: { token: string; rfq: PublicRfq }) {
  const requestKey=useRef<string|null>(null);
  const t = useTranslations("rfqPublic");
  const [cells, setCells] = useState<Record<string, Cell>>(() => Object.fromEntries(rfq.lines.map((l) => [l.lineId, {
    rate: l.answer ? String(Number(l.answer.rate)) : "", extraCost: l.answer && Number(l.answer.extraCost) ? String(Number(l.answer.extraCost)) : "", minQty: l.answer?.minQty ? String(Number(l.answer.minQty)) : "",
    leadDays: l.answer?.leadDays !== null && l.answer?.leadDays !== undefined ? String(l.answer.leadDays) : "", validUntil: l.answer?.validUntil ?? "", note: l.answer?.note ?? "",
  }])));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(rfq.answered);
  const set = (id: string, patch: Partial<Cell>) => setCells((c) => ({ ...c, [id]: { ...c[id]!, ...patch } }));
  const num = (id: string, field: "rate" | "extraCost" | "minQty", v: string) => { if (DEC.test(v)) set(id, { [field]: v }); };
  const quoted = rfq.lines.filter((l) => cells[l.lineId]!.rate !== "");

  async function send(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true); setError(null);
    try {
      const answers = quoted.map((l) => {
        const c = cells[l.lineId]!;
        return { lineId: l.lineId, rate: c.rate, ...(c.extraCost ? { extraCost: c.extraCost } : {}), ...(c.minQty ? { minQty: c.minQty } : {}), ...(c.leadDays ? { leadDays: Number(c.leadDays) } : {}), ...(c.validUntil ? { validUntil: c.validUntil } : {}), ...(c.note.trim() ? { note: c.note.trim() } : {}) };
      });
      requestKey.current??=crypto.randomUUID();
      // Public links have their own single-use token. A signed-in visitor must also satisfy mandatory-key mode.
      const res = await fetch(`/api/public/rfq/${token}`, { method: "POST", headers: { "content-type": "application/json", "Idempotency-Key":requestKey.current }, body: JSON.stringify({ answers }) });
      if (!res.ok) {
        const body = (await res.json().catch(() => ({}))) as { error?: string };
        setError(t(KNOWN.includes(body.error ?? "") ? `errors.${body.error}` : "errors.generic"));
        return;
      }
      setDone(true);
    } catch { setError(t("errors.generic")); } finally { setBusy(false); }
  }

  if (done) {
    return (
      <Card className="mt-2 text-center">
        <h1 className="text-xl font-semibold">{t("thanksTitle")}</h1>
        <p className="mt-1 text-muted">{t("thanks", { number: rfq.number, company: rfq.company })}</p>
      </Card>
    );
  }
  if (!rfq.open) {
    return <Card className="mt-2 text-center"><h1 className="text-xl font-semibold">{t("closedTitle")}</h1><p className="mt-1 text-muted">{t("closed")}</p></Card>;
  }

  return (
    <form onSubmit={send} className="flex flex-col gap-4">
      <header>
        <p className="text-sm text-muted">{rfq.company}</p>
        <h1 className="text-xl font-semibold">{t("title")} {rfq.number}</h1>
        <p className="text-sm text-muted">{t("to", { supplier: rfq.supplier })}{rfq.respondBy ? ` · ${t("respondBy", { date: rfq.respondBy })}` : ""}</p>
        {rfq.note ? <p className="mt-1 text-sm">{rfq.note}</p> : null}
        <p className="mt-2 text-sm text-muted">{t("help")}</p>
      </header>
      {error ? <Alert>{error}</Alert> : null}
      {rfq.lines.map((l) => {
        const c = cells[l.lineId]!;
        return (
          <Card key={l.lineId}>
            <h2 className="font-semibold">{l.item}</h2>
            <p className="num text-sm text-muted">{t("wanted", { n: q(l.qty) })}{l.note ? ` · ${l.note}` : ""}</p>
            <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              <Field label={t("rate")} htmlFor={`r-${l.lineId}`}><Input id={`r-${l.lineId}`} inputMode="decimal" value={c.rate} onChange={(e) => num(l.lineId, "rate", e.target.value)} className="num" /></Field>
              <Field label={t("extra")} htmlFor={`x-${l.lineId}`}><Input id={`x-${l.lineId}`} inputMode="decimal" value={c.extraCost} onChange={(e) => num(l.lineId, "extraCost", e.target.value)} className="num" /></Field>
              <Field label={t("minQty")} htmlFor={`m-${l.lineId}`}><Input id={`m-${l.lineId}`} inputMode="decimal" value={c.minQty} onChange={(e) => num(l.lineId, "minQty", e.target.value)} className="num" /></Field>
              <Field label={t("lead")} htmlFor={`l-${l.lineId}`}><Input id={`l-${l.lineId}`} inputMode="numeric" value={c.leadDays} onChange={(e) => /^\d{0,3}$/.test(e.target.value) && set(l.lineId, { leadDays: e.target.value })} className="num" /></Field>
              <Field label={t("validUntil")} htmlFor={`v-${l.lineId}`}><Input id={`v-${l.lineId}`} type="date" value={c.validUntil} onChange={(e) => set(l.lineId, { validUntil: e.target.value })} /></Field>
              <Field label={t("note")} htmlFor={`n-${l.lineId}`}><Input id={`n-${l.lineId}`} value={c.note} maxLength={200} onChange={(e) => set(l.lineId, { note: e.target.value })} /></Field>
            </div>
          </Card>
        );
      })}
      <div className="sticky bottom-0 flex items-center gap-3 border-t border-border bg-surface py-3">
        <Button type="submit" disabled={busy || !quoted.length}>{t("send")}</Button>
        <span className="text-sm text-muted" role="status">{t("quotedCount", { n: quoted.length, of: rfq.lines.length })}</span>
      </div>
    </form>
  );
}
