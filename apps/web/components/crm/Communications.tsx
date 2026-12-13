"use client";

import { useFormatter, useTranslations } from "next-intl";
import { useCallback, useEffect, useState } from "react";
import { api } from "@/lib/client-api";
import { errorText } from "@/lib/error-text";
import { downloadCsv } from "@/lib/csv";
import { todayIso } from "@/lib/format";
import { Alert, Badge, Button, Card, Field, Input, Select } from "../ui";
import { MessageInbox } from "./MessageInbox";
import { CollectionQueue } from "./CollectionQueue";

interface Msg { id: string; event: string; channel: string; to: string; status: string; body: string; error: string | null; attempts: number; cost: string; createdAt: string; restricted: boolean; providerId: string | null; sentAt: string | null }
interface AutoFailure { id: string; at: string; event: string; reason: string; retryable: boolean; to: string | null }
interface Tpl { id: string; event: string; channel: string; language: string; subject: string | null; body: string; category: string; providerTemplate: { name: string; language: string; parameters: string[]; header?: "document" } | null }
interface Consent { id: string; accountId?: string | null; accountName?: string | null; contact: string; channel: string; marketingOptIn: boolean; optedOut: boolean; source: string | null; optInCategories: string[] }
interface Report { channels: { channel: string; queued: number; attempting: number; uncertain: number; sent: number; delivered: number; read: number; failed: number; skipped: number; cost: string; deliveredPct: string | null }[]; totalCost: string }
interface Settings { costWhatsappUtility: string; costWhatsappMarketing: string; costSms: string; costEmail: string; costPush: string; ownerPhone: string | null; ownerEmail: string | null; autoEvents?: string[]; maxAttempts: number; whatsappPhoneId: string | null; autoReplyAvailability: boolean; autoReplyBalance: boolean }
interface Meta { channels: string[]; events: string[]; consentCategories: string[] }

const TABS = ["inbox", "log", "send", "templates", "consent", "collections", "settings"] as const;
const AUTO = ["invoice_issued", "payment_received", "order_dispatched", "payroll_paid", "credit_exception", "payment_reminders", "approval_due", "supplier_order", "owner_digest"] as const;
type Tab = (typeof TABS)[number];
const OUTBOX_STATUSES = ["queued", "attempting", "uncertain", "sent", "delivered", "read", "failed", "skipped"] as const;
const TONE: Record<string, "success" | "warning" | "danger" | "neutral"> = { read: "success", delivered: "success", sent: "success", queued: "warning", attempting: "warning", uncertain: "danger", failed: "danger", skipped: "neutral" };
const NS = ["comms.errors", "crm.errors"];

/** Every message the business sends, in one place: what went, what is waiting, what it cost, who said no, and the wording by language. */
export function Communications({ canEdit, canConfigure, canOrder, canCollect, canUpdatePromises, canPurchase }: {
  canEdit: boolean; canConfigure: boolean; canOrder: boolean; canCollect: boolean; canUpdatePromises: boolean; canPurchase: boolean;
}) {
  const t = useTranslations();
  const format = useFormatter();
  const [tab, setTab] = useState<Tab>("inbox");
  const [error, setError] = useState<string | null>(null);
  const [note, setNote] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [whatsapp, setWhatsapp] = useState<string>();
  const [meta, setMeta] = useState<Meta | null>(null);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [status, setStatus] = useState("");
  const [report, setReport] = useState<Report | null>(null);
  const [tpls, setTpls] = useState<Tpl[]>([]);
  const [edit, setEdit] = useState<{ event: string; channel: string; language: string; subject: string; body: string } | null>(null);
  const [provider, setProvider] = useState({ name: "", language: "en", parameters: "", invoicePdf: false });
  const [consents, setConsents] = useState<Consent[]>([]);
  const [consent, setConsent] = useState({ contact: "", channel: "whatsapp", marketingOptIn: true, accountId: "" });
  const [consentAccounts, setConsentAccounts] = useState<{ id: string; name: string }[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [settings, setSettings] = useState<Settings | null>(null);
  const [send, setSendState] = useState({ event: "payment_reminder", phone: "", email: "", params: "name=, amount=" });
  // PE-02: one key per message being sent, so a double press queues it once; any change to the form makes it a new message.
  const [sendKey, setSendKey] = useState(() => crypto.randomUUID());
  const setSend = (next: typeof send) => { setSendState(next); setSendKey(crypto.randomUUID()); };
  const [failures, setFailures] = useState<AutoFailure[]>([]);
  const [confirming, setConfirming] = useState<{ id: string; action: "sent" | "not_sent" | "resend" | "retry" | "dismiss" } | null>(null);
  const money = (v: string) => format.number(Number(v), { style: "currency", currency: "INR" });
  const eventName = (value: string) => t.has(`comms.events.${value}`) ? t(`comms.events.${value}`) : value.replaceAll("_", " ");

  const fail = useCallback((err: unknown) => setError(errorText(t, err, NS)), [t]);
  useEffect(() => { api<Meta>("/comms/meta").then(setMeta).catch(fail); }, [fail]);
  useEffect(() => {
    const check = () => api<{ whatsapp: string }>("/health/features").then((health) => setWhatsapp(health.whatsapp)).catch(() => undefined);
    void check();
    const timer = window.setInterval(check, 15_000);
    return () => window.clearInterval(timer);
  }, []);
  const load = useCallback(() => {
    setError(null);
    if (tab === "log") {
      api<Msg[]>(`/comms/outbox${status ? `?status=${status}` : ""}`).then(setMsgs).catch(fail);
      api<Report>(`/comms/report?from=${todayIso().slice(0, 7)}-01&to=${todayIso()}`).then(setReport).catch(fail);
      api<AutoFailure[]>("/comms/auto-failures").then(setFailures).catch(fail);
    }
    if (tab === "templates") api<Tpl[]>("/comms/templates").then(setTpls).catch(fail);
    if (tab === "consent") api<Consent[]>("/comms/consents").then(setConsents).catch(fail);
    if (tab === "settings") api<Settings>("/comms/settings").then(setSettings).catch(fail);
  }, [tab, status, fail]);
  useEffect(() => { load(); }, [load]);
  useEffect(() => {
    if (tab !== "consent" || !canEdit || consent.channel !== "whatsapp" || consent.contact.replace(/\D/g, "").length < 10) return;
    let current = true;
    api<{ id: string; name: string }[]>("/comms/consent-accounts?contact=" + encodeURIComponent(consent.contact))
      .then((accounts) => { if (current) setConsentAccounts(accounts); }).catch(fail);
    return () => { current = false; };
  }, [tab, canEdit, consent.channel, consent.contact, fail]);
  const act = async (fn: () => Promise<unknown>, done?: string) => { setBusy(true); setError(null); setNote(null); try { await fn(); if (done) setNote(done); load(); } catch (err) { fail(err); } finally { setBusy(false); } };
  const checkConnection = async () => {
    setBusy(true);
    setError(null);
    setNote(null);
    try {
      const connection = await api<{ ok: boolean; status: string }>("/comms/settings/whatsapp-connection");
      if (connection.ok) setNote(t("comms.whatsappStatus.connectionOk"));
      else setError(connection.status === "demo" ? t("comms.whatsappStatus.connectionDemo") : t("comms.whatsappStatus.connectionFailed", { status: connection.status }));
    } catch (err) { fail(err); }
    finally { setBusy(false); }
  };
  const doOutbox = (id: string, action: "sent" | "not_sent" | "resend") => act(async () => {
    await api(action === "resend" ? `/comms/outbox/${id}/resend` : `/comms/outbox/${id}/resolve`, { method: "POST", body: action === "resend" ? {} : { outcome: action } });
    setConfirming(null);
  }, t(`comms.outboxActions.done.${action}`));
  const doFailure = (id: string, action: "retry" | "dismiss") => act(async () => {
    await api(`/comms/auto-failures/${id}`, { method: "POST", body: { action } });
    setConfirming(null);
  }, t(`comms.autoFailures.done.${action}`));
  // The question before an action that can't be taken back, in the row it is about.
  const confirmRow = (id: string, run: () => void) => confirming?.id === id ? (
    <span className="inline-flex items-center gap-2" role="group" aria-label={t(`comms.outboxActions.confirm.${confirming.action}`)}>
      <span className="text-xs text-muted">{t(`comms.outboxActions.confirm.${confirming.action}`)}</span>
      <Button type="button" size="sm" loading={busy} onClick={run}>{t("comms.outboxActions.yes")}</Button>
      <Button type="button" size="sm" variant="outline" disabled={busy} onClick={() => setConfirming(null)}>{t("comms.outboxActions.back")}</Button>
    </span>
  ) : null;
  const rowActions = (m: Msg) => {
    const asking = confirming?.id === m.id ? confirmRow(m.id, () => doOutbox(m.id, confirming.action as "sent" | "not_sent" | "resend")) : null;
    if (asking) return asking;
    if (m.status === "uncertain" && canEdit && canConfigure) return (
      <span className="inline-flex gap-2">
        <Button type="button" size="sm" variant="outline" disabled={busy} onClick={() => setConfirming({ id: m.id, action: "sent" })}>{t("comms.outboxActions.markSent")}</Button>
        <Button type="button" size="sm" variant="outline" disabled={busy || !!m.providerId} title={m.providerId ? t("comms.outboxActions.acceptedHint") : undefined} onClick={() => setConfirming({ id: m.id, action: "not_sent" })}>{t("comms.outboxActions.notSent")}</Button>
      </span>
    );
    if (m.status === "failed" && !m.providerId && !m.sentAt && canEdit && !m.restricted) return (
      <Button type="button" size="sm" variant="outline" disabled={busy} onClick={() => setConfirming({ id: m.id, action: "resend" })}>{t("comms.outboxActions.resend")}</Button>
    );
    return null;
  };
  const exportLog = () => downloadCsv(`messages-${todayIso()}.csv`, [
    [t("comms.when"), t("comms.event"), t("comms.channel"), t("comms.to"), t("comms.status"), t("comms.reason"), t("comms.cost")],
    ...msgs.map((m) => [m.createdAt, eventName(m.event), t(`comms.channels.${m.channel}`), m.to, t(`comms.statuses.${m.status}`), m.error ? (t.has(`comms.reasons.${m.error}`) ? t(`comms.reasons.${m.error}`) : m.error) : "", m.cost]),
  ]);
  const parseParams = (v: string) => Object.fromEntries(v.split(",").map((p) => p.split("=").map((x) => x.trim())).filter(([k]) => k).map(([k, ...r]) => [k!, r.join("=")]));

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-2" role="tablist">
        {TABS.filter((k) => k !== "collections" || canCollect).map((k) => <button key={k} type="button" role="tab" aria-selected={tab === k} onClick={() => setTab(k)} className={`rounded-lg border px-3 py-1.5 text-sm ${tab === k ? "border-primary bg-primary-soft text-primary" : "border-border hover:bg-surface-2"}`}>{t(`comms.tabs.${k}`)}</button>)}
      </div>
      {error ? <Alert>{error}</Alert> : null}
      {note ? <p className="text-sm text-success" role="status">{note}</p> : null}
      {whatsapp === "demo" && <p className="text-sm text-muted">{t("comms.whatsappStatus.demo")}</p>}
      {whatsapp === "unconfigured" && <p className="text-sm text-danger" role="status">{t("comms.whatsappStatus.unconfigured")}</p>}
      {(whatsapp === "open" || whatsapp === "half_open") && <p className="text-sm text-muted" role="status">{t("comms.whatsappStatus.degraded")}</p>}
      {tab === "inbox" && <MessageInbox canEdit={canEdit} canOrder={canOrder} canCollect={canCollect} canPurchase={canPurchase} />}
      {tab === "collections" && canCollect && <CollectionQueue canUpdate={canUpdatePromises} />}

      {tab === "log" ? (
        <>
          {report ? (
            <Card className="p-0">
              <p className="px-4 py-2 text-sm text-muted">{t("comms.reportHelp", { cost: money(report.totalCost) })}</p>
              <table className="w-full text-sm">
                <thead className="text-left text-xs text-muted"><tr className="border-y border-rule"><th className="px-4 py-1.5 font-medium">{t("comms.channel")}</th>{OUTBOX_STATUSES.map((s) => <th key={s} className="px-4 py-1.5 text-right font-medium">{t(`comms.statuses.${s}`)}</th>)}<th className="px-4 py-1.5 text-right font-medium">{t("comms.deliveredPct")}</th><th className="px-4 py-1.5 text-right font-medium">{t("comms.cost")}</th></tr></thead>
                <tbody>{report.channels.map((c) => <tr key={c.channel} className="border-b border-rule last:border-0"><td className="px-4 py-1.5">{t(`comms.channels.${c.channel}`)}</td>{OUTBOX_STATUSES.map((s) => <td key={s} className="num px-4 py-1.5 text-right">{c[s] || ""}</td>)}<td className="num px-4 py-1.5 text-right">{c.deliveredPct ? `${c.deliveredPct}%` : ""}</td><td className="num px-4 py-1.5 text-right">{money(c.cost)}</td></tr>)}</tbody>
              </table>
            </Card>
          ) : null}
          {failures.length ? (
            <Card className="p-0">
              <p className="px-4 py-2 text-sm font-medium text-danger" role="status">{t("comms.autoFailures.title", { count: failures.length })}</p>
              <p className="px-4 pb-2 text-xs text-muted">{t("comms.autoFailures.help")}</p>
              <table className="w-full text-sm">
                <thead><tr className="border-b border-border bg-surface-2 text-left text-xs font-semibold text-muted [&>th]:border-r [&>th]:border-rule [&>th:last-child]:border-r-0"><th className="px-4 py-1.5">{t("comms.when")}</th><th className="px-4 py-1.5">{t("comms.event")}</th><th className="px-4 py-1.5">{t("comms.to")}</th><th className="px-4 py-1.5">{t("comms.reason")}</th><th className="px-4 py-1.5" /></tr></thead>
                <tbody>{failures.map((f) => (
                  <tr key={f.id} data-key={f.id} className="border-b border-rule align-top last:border-0 [&>td]:border-r [&>td]:border-rule [&>td:last-child]:border-r-0">
                    <td className="px-4 py-1.5 whitespace-nowrap">{new Date(f.at).toLocaleString("en-IN")}</td>
                    <td className="px-4 py-1.5">{t.has(`comms.auto.${f.event}`) ? t(`comms.auto.${f.event}`) : eventName(f.event)}</td>
                    <td className="px-4 py-1.5">{f.to ?? "—"}</td>
                    <td className="px-4 py-1.5">{t.has(`comms.reasons.${f.reason}`) ? t(`comms.reasons.${f.reason}`) : t.has(`comms.errors.${f.reason}`) ? t(`comms.errors.${f.reason}`) : f.reason}{f.retryable ? null : <div className="text-xs text-muted">{t("comms.autoFailures.notRetryable")}</div>}</td>
                    <td className="px-2 py-1.5 text-right whitespace-nowrap">{canEdit ? (confirming?.id === f.id ? confirmRow(f.id, () => doFailure(f.id, confirming.action as "retry" | "dismiss")) : (
                      <span className="inline-flex gap-2">
                        <Button type="button" size="sm" variant="outline" disabled={busy || !f.retryable} onClick={() => doFailure(f.id, "retry")}>{t("comms.autoFailures.retry")}</Button>
                        <Button type="button" size="sm" variant="outline" disabled={busy} onClick={() => setConfirming({ id: f.id, action: "dismiss" })}>{t("comms.autoFailures.dismiss")}</Button>
                      </span>
                    )) : null}</td>
                  </tr>
                ))}</tbody>
              </table>
            </Card>
          ) : null}
          <div className="flex flex-wrap items-end gap-3">
            <Field label={t("comms.statusFilter")}><Select value={status} onChange={(e) => setStatus(e.target.value)}><option value="">{t("comms.all")}</option>{OUTBOX_STATUSES.map((s) => <option key={s} value={s}>{t(`comms.statuses.${s}`)}</option>)}</Select></Field>
            {canEdit ? <Button type="button" variant="outline" disabled={busy} onClick={() => act(() => api("/comms/process", { method: "POST", body: {} }), t("comms.processed"))}>{t("comms.sendNow")}</Button> : null}
            <Button type="button" variant="outline" disabled={!msgs.length} onClick={exportLog}>{t("comms.export")}</Button>
          </div>
          <Card className="overflow-x-auto p-0">
            {msgs.length === 0 ? <p className="p-4 text-sm text-muted">{t("comms.empty")}</p> : (
              <table className="w-full text-sm">
                <thead><tr className="border-b border-border bg-surface-2 text-left text-xs font-semibold text-muted [&>th]:border-r [&>th]:border-rule [&>th:last-child]:border-r-0"><th className="px-4 py-1.5">{t("comms.when")}</th><th className="px-4 py-1.5">{t("comms.event")}</th><th className="px-4 py-1.5">{t("comms.channel")}</th><th className="px-4 py-1.5">{t("comms.to")}</th><th className="px-4 py-1.5">{t("comms.message")}</th><th className="px-4 py-1.5">{t("comms.status")}</th><th className="px-4 py-1.5" /></tr></thead>
                <tbody>{msgs.map((m) => (
                  <tr key={m.id} data-key={m.id} className="border-b border-rule align-top last:border-0 [&>td]:border-r [&>td]:border-rule [&>td:last-child]:border-r-0">
                    <td className="px-4 py-1.5 whitespace-nowrap">{new Date(m.createdAt).toLocaleString("en-IN")}</td><td className="px-4 py-1.5">{eventName(m.event)}</td><td className="px-4 py-1.5">{t(`comms.channels.${m.channel}`)}</td><td className="px-4 py-1.5">{m.to}</td>
                    <td className="max-w-md px-4 py-1.5">{m.restricted ? t("comms.restrictedMessage") : m.body}</td>
                    <td className="px-4 py-1.5"><Badge tone={TONE[m.status] ?? "neutral"}>{t(`comms.statuses.${m.status}`)}</Badge>{m.error ? <div className="text-xs text-muted">{t.has(`comms.reasons.${m.error}`) ? t(`comms.reasons.${m.error}`) : m.error}</div> : null}{m.attempts > 1 ? <div className="text-xs text-muted">{t("comms.attempts", { n: m.attempts })}</div> : null}</td>
                    <td className="px-2 py-1.5 text-right whitespace-nowrap">{rowActions(m)}</td>
                  </tr>
                ))}</tbody>
              </table>
            )}
          </Card>
        </>
      ) : null}

      {tab === "send" && meta ? (
        <Card className="p-4">
          <p className="text-sm text-muted">{t("comms.sendHelp")}</p>
          <form className="mt-3 grid gap-3 sm:grid-cols-2" onSubmit={(e) => { e.preventDefault(); act(async () => { await api("/comms/send", { method: "POST", body: { event: send.event, ...(send.phone ? { phone: send.phone } : {}), ...(send.email ? { email: send.email } : {}), params: parseParams(send.params), dedupeKey: sendKey } }); setSendKey(crypto.randomUUID()); }, t("comms.queuedNote")); }}>
            <Field label={t("comms.event")}><Select value={send.event} onChange={(e) => setSend({ ...send, event: e.target.value })}>{meta.events.filter((event) => event !== "owner_digest" && event !== "otp_login").map((x) => <option key={x} value={x}>{eventName(x)}</option>)}</Select></Field>
            <Field label={t("comms.phone")}><Input inputMode="numeric" value={send.phone} onChange={(e) => setSend({ ...send, phone: e.target.value })} maxLength={10} /></Field>
            <Field label={t("comms.email")}><Input type="email" value={send.email} onChange={(e) => setSend({ ...send, email: e.target.value })} /></Field>
            <Field label={t("comms.params")} hint={t("comms.paramsHint")}><Input value={send.params} onChange={(e) => setSend({ ...send, params: e.target.value })} /></Field>
            <div className="sm:col-span-2"><Button type="submit" disabled={busy || !canEdit}>{t("comms.queue")}</Button></div>
          </form>
        </Card>
      ) : null}

      {tab === "templates" ? (
        <Card className="p-0">
          <p className="px-4 py-2 text-sm text-muted">{t("comms.templatesHelp")}</p>
          <table className="w-full text-sm">
            <thead className="text-left text-xs text-muted"><tr className="border-y border-rule"><th className="px-4 py-1.5 font-medium">{t("comms.event")}</th><th className="px-4 py-1.5 font-medium">{t("comms.channel")}</th><th className="px-4 py-1.5 font-medium">{t("comms.language")}</th><th className="px-4 py-1.5 font-medium">{t("comms.message")}</th><th /></tr></thead>
            <tbody>{tpls.map((x) => (
              <tr key={x.id} className="border-b border-rule align-top last:border-0">
                <td className="px-4 py-1.5">{eventName(x.event)}{x.category !== "utility" ? <div className="text-xs text-muted">{t(`comms.categories.${x.category}`)}</div> : null}</td><td className="px-4 py-1.5">{t(`comms.channels.${x.channel}`)}</td><td className="px-4 py-1.5">{x.language}</td><td className="max-w-lg px-4 py-1.5">{x.subject ? <div className="font-medium">{x.subject}</div> : null}{x.body}</td>
                <td className="px-4 py-1.5 text-right">{canEdit ? <button type="button" className="text-xs text-primary" onClick={() => {
                  setEdit({ event: x.event, channel: x.channel, language: x.language, subject: x.subject ?? "", body: x.body });
                  setProvider({ name: x.providerTemplate?.name ?? "", language: x.providerTemplate?.language ?? "en", parameters: x.providerTemplate?.parameters.join(", ") ?? "", invoicePdf: x.providerTemplate?.header === "document" });
                }}>{t("comms.edit")}</button> : null}</td>
              </tr>
            ))}</tbody>
          </table>
          {canEdit ? (
            <form className="grid gap-3 border-t border-rule p-4 sm:grid-cols-4" onSubmit={(e) => {
              e.preventDefault();
              if (edit) void act(async () => {
                const providerTemplate = edit.channel === "whatsapp" && provider.name.trim() ? {
                  name: provider.name.trim(), language: provider.language.trim(), parameters: provider.parameters.split(",").map((s) => s.trim()).filter(Boolean),
                  ...(edit.event === "bill_sent" && provider.invoicePdf ? { header: "document" } : {}),
                } : null;
                await api("/comms/templates", { method: "PUT", body: { ...edit, subject: edit.subject || null, providerTemplate } });
                setEdit(null);
                setProvider({ name: "", language: "en", parameters: "", invoicePdf: false });
              });
            }}>
              <Field label={t("comms.event")}><Select value={edit?.event ?? ""} onChange={(e) => {
                const event = e.target.value;
                setEdit({ ...(edit ?? { channel: "whatsapp", language: "en", subject: "", body: "" }), event });
                setProvider({ name: "", language: "en", parameters: "", invoicePdf: false });
              }}><option value="">-</option>{(meta?.events ?? []).map((x) => <option key={x} value={x}>{eventName(x)}</option>)}</Select></Field>
              <Field label={t("comms.channel")}><Select value={edit?.channel ?? "whatsapp"} onChange={(e) => setEdit({ ...(edit ?? { event: "", language: "en", subject: "", body: "" }), channel: e.target.value })}>{(meta?.channels ?? []).map((x) => <option key={x} value={x}>{t(`comms.channels.${x}`)}</option>)}</Select></Field>
              <Field label={t("comms.language")} hint={t("comms.languageHint")}><Input value={edit?.language ?? "en"} onChange={(e) => setEdit({ ...(edit ?? { event: "", channel: "whatsapp", subject: "", body: "" }), language: e.target.value })} maxLength={5} /></Field>
              <Field label={t("comms.subject")}><Input value={edit?.subject ?? ""} onChange={(e) => setEdit({ ...(edit ?? { event: "", channel: "whatsapp", language: "en", body: "" }), subject: e.target.value })} maxLength={120} /></Field>
              <div className="sm:col-span-4"><Field label={t("comms.message")} hint={t("comms.placeholdersHint")}><Input value={edit?.body ?? ""} onChange={(e) => setEdit({ ...(edit ?? { event: "", channel: "whatsapp", language: "en", subject: "" }), body: e.target.value })} maxLength={1024} /></Field></div>
              {edit?.channel === "whatsapp" && <>
                <Field label={t("comms.whatsappProvider.template")}><Input value={provider.name} onChange={(e) => setProvider({ ...provider, name: e.target.value })} maxLength={120} /></Field>
                <Field label={t("comms.whatsappProvider.language")}><Input value={provider.language} onChange={(e) => setProvider({ ...provider, language: e.target.value })} /></Field>
                <Field label={t("comms.whatsappProvider.parameters")} hint={t("comms.whatsappProvider.parametersHint")}><Input value={provider.parameters} onChange={(e) => setProvider({ ...provider, parameters: e.target.value })} /></Field>
                {edit.event === "bill_sent" && <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={provider.invoicePdf} onChange={(e) => setProvider({ ...provider, invoicePdf: e.target.checked })} />{t("comms.whatsappProvider.invoicePdfHeader")}</label>}
              </>}
              <div className="sm:col-span-4"><Button type="submit" disabled={busy || !edit?.event || !edit?.body}>{t("comms.saveTemplate")}</Button></div>
            </form>
          ) : null}
        </Card>
      ) : null}

      {tab === "consent" ? (
        <Card className="p-0">
          <p className="px-4 py-2 text-sm text-muted">{t("comms.consentHelp")}</p>
          <table className="w-full text-sm">
            <thead className="text-left text-xs text-muted"><tr className="border-y border-rule"><th className="px-4 py-1.5 font-medium">{t("comms.contact")}</th><th className="px-4 py-1.5 font-medium">{t("comms.channel")}</th><th className="px-4 py-1.5 font-medium">{t("comms.marketing")}</th><th className="px-4 py-1.5 font-medium">{t("comms.optedOut")}</th></tr></thead>
            <tbody>{consents.map((c) => <tr key={c.id} className="border-b border-rule last:border-0">
              <td className="px-4 py-1.5">{canEdit ? <button type="button" className="text-primary underline" onClick={() => {
                setConsentAccounts([]);
                setConsent({ contact: c.contact, channel: c.channel, marketingOptIn: c.marketingOptIn, accountId: c.accountId ?? "" });
                setCategories(c.optInCategories ?? []);
              }}>{c.contact}</button> : c.contact}{c.accountName ? <span className="block text-xs text-muted">{c.accountName}</span> : null}</td>
              <td className="px-4 py-1.5">{t(`comms.channels.${c.channel}`)}</td>
              <td className="px-4 py-1.5">{c.channel === "whatsapp" ? (c.optInCategories ?? []).map(eventName).join(", ") : c.marketingOptIn ? t("comms.yes") : ""}</td>
              <td className="px-4 py-1.5">{c.optedOut ? <Badge tone="danger">{t("comms.optedOut")}</Badge> : ""}</td>
            </tr>)}</tbody>
          </table>
          {canEdit ? (
            <form className="flex flex-wrap items-end gap-3 border-t border-rule p-4" onSubmit={(e) => {
              e.preventDefault();
              void act(async () => {
                await api("/comms/consents", { method: "PUT", body: { ...consent,
                  ...(consent.channel === "whatsapp" ? { optInCategories: categories, marketingOptIn: categories.includes("promotion") } : {}),
                  accountId: consent.channel === "whatsapp" ? consent.accountId || undefined : undefined,
                  optedOut: false, source: "staff",
                } });
                setConsentAccounts([]);
                setConsent({ ...consent, contact: "", accountId: "" });
                setCategories([]);
              });
            }}>
              <Field label={t("comms.contact")}><Input value={consent.contact} onChange={(e) => { setConsentAccounts([]); setConsent({ ...consent, contact: e.target.value, accountId: "" }); }} required /></Field>
              <Field label={t("comms.channel")}><Select value={consent.channel} onChange={(e) => { setConsentAccounts([]); setConsent({ ...consent, channel: e.target.value, accountId: "" }); }}>{(meta?.channels ?? []).map((x) => <option key={x} value={x}>{t(`comms.channels.${x}`)}</option>)}</Select></Field>
              {consent.channel === "whatsapp" && consentAccounts.length > 0 ? (
                <Field label={t("vouchers.account")}><Select value={consent.accountId} required={consentAccounts.length > 1}
                  onChange={(e) => setConsent({ ...consent, accountId: e.target.value })}>
                  <option value="">{consentAccounts.length === 1 ? consentAccounts[0]!.name : t("vouchers.account")}</option>
                  {consentAccounts.filter((account) => consentAccounts.length > 1 || !!consent.accountId).map((account) => <option key={account.id} value={account.id}>{account.name}</option>)}
                </Select></Field>
              ) : null}
              {consent.channel === "whatsapp" ? <fieldset className="w-full">
                <legend className="mb-1 text-sm font-medium">{t("comms.consentCategoriesLegend")}</legend>
                <div className="flex flex-wrap gap-3">
                  {(meta?.consentCategories ?? []).map((category) => <label key={category} className="flex items-center gap-2 text-sm">
                    <input type="checkbox" checked={categories.includes(category)} onChange={(e) =>
                      setCategories(e.target.checked ? [...categories, category] : categories.filter((c) => c !== category))} />
                    {eventName(category)}
                  </label>)}
                </div>
              </fieldset> : <label className="flex items-center gap-2 pb-2 text-sm"><input type="checkbox" checked={consent.marketingOptIn} onChange={(e) => setConsent({ ...consent, marketingOptIn: e.target.checked })} />{t("comms.agreesMarketing")}</label>}
              <Button type="submit" disabled={busy}>{t("comms.saveConsent")}</Button>
              <Button type="button" variant="outline" disabled={busy || !consent.contact} onClick={() => act(async () => { await api("/comms/opt-out", { method: "POST", body: { contact: consent.contact } }); setConsentAccounts([]); setConsent({ ...consent, contact: "", accountId: "" }); })}>{t("comms.recordStop")}</Button>
            </form>
          ) : null}
        </Card>
      ) : null}

      {tab === "settings" && settings ? (
        <Card className="p-4">
          <p className="text-sm text-muted">{t("comms.settingsHelp")}</p>
          <form className="mt-3 grid gap-3 sm:grid-cols-3" onSubmit={(e) => { e.preventDefault(); const f = new FormData(e.currentTarget); const v = (k: string) => String(f.get(k) ?? "").trim(); act(() => api("/comms/settings", { method: "PUT", body: { costWhatsappUtility: v("costWhatsappUtility") || "0", costWhatsappMarketing: v("costWhatsappMarketing") || "0", costSms: v("costSms") || "0", costEmail: v("costEmail") || "0", costPush: v("costPush") || "0", ...(canConfigure ? { ownerPhone: v("ownerPhone") || null, ownerEmail: v("ownerEmail") || null, whatsappPhoneId: v("whatsappPhoneId") || null, autoReplyBalance: f.get("autoReplyBalance") === "on" } : {}), maxAttempts: Number(v("maxAttempts") || 3), autoEvents: AUTO.filter((k) => k === "owner_digest" && !canConfigure ? settings.autoEvents?.includes(k) : f.get(`auto_${k}`) === "on"), autoReplyAvailability: f.get("autoReplyAvailability") === "on" } }), t("comms.saved")); }}>
            {(["costWhatsappUtility", "costWhatsappMarketing", "costSms", "costEmail", "costPush"] as const).map((k) => <Field key={k} label={t(`comms.settings.${k}`)}><Input name={k} defaultValue={Number(settings[k])} inputMode="decimal" className="num" disabled={!canEdit} /></Field>)}
            <Field label={t("comms.settings.ownerPhone")}><Input name="ownerPhone" defaultValue={settings.ownerPhone ?? ""} inputMode="numeric" maxLength={10} disabled={!canEdit || !canConfigure} /></Field>
            <Field label={t("comms.settings.ownerEmail")}><Input name="ownerEmail" type="email" defaultValue={settings.ownerEmail ?? ""} disabled={!canEdit || !canConfigure} /></Field>
            <Field label={t("comms.settings.maxAttempts")}><Input name="maxAttempts" defaultValue={settings.maxAttempts} inputMode="numeric" className="num" disabled={!canEdit} /></Field>
            <Field label={t("comms.settings.whatsappPhoneId")}><Input name="whatsappPhoneId" defaultValue={settings.whatsappPhoneId ?? ""} inputMode="numeric" disabled={!canEdit || !canConfigure} /></Field>
            {canConfigure && <div className="flex items-end"><Button type="button" variant="outline" disabled={busy} onClick={() => void checkConnection()}>{t("comms.whatsappStatus.testConnection")}</Button></div>}
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="autoReplyAvailability" defaultChecked={settings.autoReplyAvailability} disabled={!canEdit} />{t("comms.settings.autoReplyAvailability")}</label>
            {canConfigure && <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="autoReplyBalance" defaultChecked={settings.autoReplyBalance} disabled={!canEdit} />{t("comms.settings.autoReplyBalance")}</label>}
            <fieldset className="sm:col-span-3">
              <legend className="mb-1 text-sm font-medium">{t("comms.auto.title")}</legend>
              <p className="mb-2 text-sm text-muted">{t("comms.auto.help")}</p>
              <div className="grid gap-1 sm:grid-cols-2">
                {AUTO.map((k) => <label key={k} className="flex items-center gap-2 text-sm"><input type="checkbox" name={`auto_${k}`} defaultChecked={settings.autoEvents?.includes(k)} disabled={!canEdit || (k === "owner_digest" && !canConfigure)} className="accent-[var(--primary)]" />{t(`comms.auto.${k}`)}</label>)}
              </div>
            </fieldset>
            {canEdit ? <div className="sm:col-span-3"><Button type="submit" disabled={busy}>{t("comms.save")}</Button></div> : null}
          </form>
        </Card>
      ) : null}
    </div>
  );
}
