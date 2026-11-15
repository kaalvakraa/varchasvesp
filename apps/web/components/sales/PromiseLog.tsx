"use client";

import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { api } from "@/lib/client-api";
import { errorText } from "@/lib/error-text";
import { Alert, Badge, Button, Field, Input, Select } from "../ui";

export interface PromiseRow { id: string; channel: string; promisedOn: string | null; text: string; status: "open" | "kept" | "broken"; by: string | null; at: string }
const CHANNELS = ["whatsapp", "phone", "visit", "other"] as const;
const TONE = { open: "warning", kept: "success", broken: "danger" } as const;

/** What was said to this customer about this order, by WhatsApp, phone or in person, so it can be checked against what happened. */
export function PromiseLog({ orderId, customerId, rows, canCreate, canEdit }: { orderId: string; customerId: string; rows: PromiseRow[]; canCreate: boolean; canEdit: boolean }) {
  const t = useTranslations();
  const router = useRouter();
  const [channel, setChannel] = useState<(typeof CHANNELS)[number]>("whatsapp");
  const [promisedOn, setPromisedOn] = useState("");
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function run(fn: () => Promise<unknown>) {
    setBusy(true); setError(null);
    try { await fn(); router.refresh(); } catch (err) { setError(errorText(t, err, ["promises.errors"])); } finally { setBusy(false); }
  }
  const add = () => run(async () => {
    await api("/promises", { body: { customerId, orderId, channel, text, ...(promisedOn ? { promisedOn } : {}) } });
    setText(""); setPromisedOn("");
  });

  return (
    <section aria-label={t("promises.title")} className="mt-4 overflow-hidden rounded-lg border border-border bg-surface">
      <div className="border-b border-border px-4 py-3">
        <h2 className="font-semibold">{t("promises.title")}</h2>
        <p className="mt-0.5 text-sm text-muted">{t("promises.help")}</p>
      </div>
      {error ? <div className="px-4 pt-3"><Alert>{error}</Alert></div> : null}
      {rows.length ? (
        <ul>
          {rows.map((p) => (
            <li key={p.id} className="flex flex-wrap items-center gap-x-4 gap-y-1 border-b border-border px-4 py-2 text-sm last:border-0">
              <Badge tone={TONE[p.status]}>{t(`promises.status.${p.status}`)}</Badge>
              <span className="text-muted">{t(`promises.channel.${p.channel}`)}</span>
              <span className="min-w-0 flex-1">{p.text}</span>
              {p.promisedOn ? <span className="whitespace-nowrap text-muted">{t("promises.by", { date: p.promisedOn })}</span> : null}
              {canEdit && p.status === "open" ? (
                <span className="flex gap-2">
                  <Button variant="outline" size="sm" disabled={busy} onClick={() => void run(() => api(`/promises/${p.id}`, { method: "PATCH", body: { status: "kept" } }))}>{t("promises.markKept")}</Button>
                  <Button variant="ghost" size="sm" disabled={busy} onClick={() => void run(() => api(`/promises/${p.id}`, { method: "PATCH", body: { status: "broken" } }))}>{t("promises.markBroken")}</Button>
                </span>
              ) : null}
            </li>
          ))}
        </ul>
      ) : <p className="px-4 py-4 text-sm text-muted">{t("promises.none")}</p>}
      {canCreate ? (
        <div className="grid gap-3 border-t border-border px-4 py-3 md:grid-cols-[10rem_11rem_1fr_auto] md:items-end">
          <Field label={t("promises.channelLabel")} htmlFor="pr-channel">
            <Select id="pr-channel" value={channel} onChange={(e) => setChannel(e.target.value as (typeof CHANNELS)[number])}>{CHANNELS.map((c) => <option key={c} value={c}>{t(`promises.channel.${c}`)}</option>)}</Select>
          </Field>
          <Field label={t("promises.dateLabel")} htmlFor="pr-date"><Input id="pr-date" type="date" value={promisedOn} onChange={(e) => setPromisedOn(e.target.value)} /></Field>
          <Field label={t("promises.textLabel")} htmlFor="pr-text"><Input id="pr-text" value={text} maxLength={500} onChange={(e) => setText(e.target.value)} placeholder={t("promises.placeholder")} /></Field>
          <Button onClick={() => void add()} disabled={busy || text.trim().length < 3}>{t("promises.add")}</Button>
        </div>
      ) : null}
    </section>
  );
}
