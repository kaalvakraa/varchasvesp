"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { useCallback, useEffect, useRef, useState } from "react";
import { api } from "@/lib/client-api";
import { Alert, Badge, Button, Card, Field, Input, Select } from "../ui";

interface InboundMessage {
  id: string;
  from: string;
  accountId: string | null;
  customer: string | null;
  kind: string;
  body: string | null;
  status: string;
  receivedAt: string;
  note: string | null;
  hasAttachment: boolean;
  orderId: string | null;
  fileAttached: boolean;
  billDraftId: string | null;
  paymentPromiseId: string | null;
  suggestedPaymentDate: string | null;
  canReply: boolean;
  parsed: {
    intent: string;
    reply: string | null;
    transcript?: string;
    deliveryNoteId?: string | null;
    deliveryProofId?: string;
    credit?: { exposure: string; limit: string | null; headroom: string | null };
    lines: { text: string; qty: string | null; candidates: { id: string; label: string }[]; chosenId: string | null }[];
  };
}

interface Recognition {
  lang: string;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start(): void;
  abort(): void;
}

function Dictate({ onText }: { onText: (text: string) => void }) {
  const t = useTranslations();
  const [listening, setListening] = useState(false);
  const [notice, setNotice] = useState("");
  const current = useRef<Recognition | null>(null);
  useEffect(() => () => {
    const recognition = current.current;
    if (!recognition) return;
    recognition.onend = recognition.onerror = recognition.onresult = null;
    recognition.abort();
  }, []);
  return <div className="space-y-1">
    <Button type="button" variant="outline" disabled={listening} onClick={() => {
      const browser = window as typeof window & { SpeechRecognition?: new () => Recognition; webkitSpeechRecognition?: new () => Recognition };
      const SpeechRecognition = browser.SpeechRecognition ?? browser.webkitSpeechRecognition;
      if (!SpeechRecognition) { setNotice(t("comms.inbox.dictationUnavailable")); return; }
      const recognition = new SpeechRecognition();
      recognition.lang = "en-IN";
      recognition.onresult = ({ results }) => {
        const text = Array.from(results, (result) => result[0]?.transcript ?? "").join(" ").trim();
        if (text) onText(text);
      };
      recognition.onerror = () => setNotice(t("comms.inbox.dictationError"));
      recognition.onend = () => { current.current = null; setListening(false); };
      try { recognition.start(); current.current = recognition; setListening(true); setNotice(""); }
      catch { setNotice(t("comms.inbox.micUnavailable")); }
    }}>{listening ? t("comms.inbox.listening") : t("comms.inbox.dictate")}</Button>
    {notice && <p role="status" className="text-xs text-muted">{notice}</p>}
  </div>;
}

export function MessageInbox({ canEdit, canOrder, canCollect, canPurchase }: { canEdit: boolean; canOrder: boolean; canCollect: boolean; canPurchase: boolean }) {
  const t = useTranslations();
  const [messages, setMessages] = useState<InboundMessage[] | null>(null);
  const [selectedId, setSelectedId] = useState<string>();
  const [phone, setPhone] = useState("");
  const [sample, setSample] = useState("");
  const [sampleKind, setSampleKind] = useState("text");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const load = useCallback(async () => {
    try { setMessages(await api<InboundMessage[]>("/comms/inbound")); }
    catch { setError(t("comms.inbox.loadError")); }
  }, [t]);
  useEffect(() => { void load(); }, [load]);

  const selected = messages?.find((message) => message.id === selectedId) ?? messages?.[0];
  const act = async (path: string, method: "POST" | "PUT", body: object) => {
    setBusy(true);
    setError("");
    try {
      const result = await api<{ id?: string }>(path, { method, body });
      if (path.endsWith("/simulate")) {
        setSelectedId(result.id);
        setSample("");
      }
      await load();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : t("comms.inbox.updateError"));
    } finally {
      setBusy(false);
    }
  };

  return <div className="flex flex-col gap-4">
    {error && <Alert>{error}</Alert>}
    {canEdit && <Card className="p-4">
      <form className="grid items-end gap-3 md:grid-cols-[12rem_8rem_1fr_auto]" onSubmit={(event) => {
        event.preventDefault();
        void act("/comms/inbound/simulate", "POST", { from: phone, text: sample, kind: sampleKind });
      }}>
        <Field label={t("comms.inbox.sampleSender")}><Input required type="tel" value={phone} onChange={(event) => setPhone(event.target.value)} /></Field>
        <Field label={t("comms.inbox.messageType")}><Select value={sampleKind} onChange={(event) => setSampleKind(event.target.value)}>
          <option value="text">{t("comms.inbox.kinds.text")}</option><option value="audio">{t("comms.inbox.kinds.audio")}</option><option value="image">{t("comms.inbox.kinds.image")}</option><option value="document">{t("comms.inbox.kinds.document")}</option>
        </Select></Field>
        <Field label={t("comms.inbox.sampleMessage")}><Input required maxLength={2000} value={sample} onChange={(event) => setSample(event.target.value)} /></Field>
        <Button type="submit" disabled={busy}>{t("comms.inbox.simulateInbound")}</Button>
      </form>
      <div className="mt-2"><Dictate onText={(text) => setSample(text.slice(0, 2000))} /></div>
    </Card>}
    <div className="grid gap-4 lg:grid-cols-[minmax(15rem,1fr)_2fr]">
      <Card className="max-h-[34rem] overflow-y-auto p-2">
        <div className="flex items-center justify-between p-2">
          <h2 className="text-sm font-semibold">{t("comms.inbox.incomingTitle")}</h2>
          <Button type="button" variant="outline" onClick={() => void load()}>{t("comms.inbox.refresh")}</Button>
        </div>
        {messages === null ? <p className="p-2 text-sm text-muted">{t("comms.inbox.loading")}</p> : messages.length === 0 ? <p className="p-2 text-sm text-muted">{t("comms.inbox.empty")}</p> : messages.map((message) => (
          <button type="button" key={message.id} onClick={() => setSelectedId(message.id)} aria-pressed={selected?.id === message.id}
            className={`block w-full rounded-lg p-3 text-left text-sm hover:bg-surface-2 ${selected?.id === message.id ? "bg-primary-soft" : ""}`}>
            <span className="block font-semibold">{message.customer ?? message.from}</span>
            <span className="block truncate text-muted">{message.body ?? message.kind}</span>
          </button>
        ))}
      </Card>
      {selected && <MessageDetail key={selected.id + (selected.parsed.transcript ?? "")} message={selected} canEdit={canEdit} canOrder={canOrder} canCollect={canCollect} canPurchase={canPurchase} busy={busy}
        send={(action, body) => void act(`/comms/inbound/${selected.id}/${action}`, action === "transcript" ? "PUT" : "POST", body)} />}
    </div>
  </div>;
}

function MessageDetail({ message, canEdit, canOrder, canCollect, canPurchase, busy, send }: {
  message: InboundMessage;
  canEdit: boolean;
  canOrder: boolean;
  canCollect: boolean;
  canPurchase: boolean;
  busy: boolean;
  send: (action: string, body: object) => void;
}) {
  const t = useTranslations();
  const [reply, setReply] = useState(message.parsed.reply ?? "");
  const [transcript, setTranscript] = useState(message.parsed.transcript ?? "");
  const [paymentDate, setPaymentDate] = useState(message.suggestedPaymentDate ?? "");
  const [attachmentError, setAttachmentError] = useState("");
  const [recognising, setRecognising] = useState(false);
  const closed = message.status === "ordered" || message.status === "ignored";
  const canTranscribe = ["audio", "image", "document"].includes(message.kind);
  return <Card className="space-y-4 p-4">
    <header>
      <div className="flex flex-wrap items-center gap-2">
        <h2 className="font-semibold">{message.customer ?? t("comms.inbox.unmatchedSender")}</h2>
        <Badge tone="neutral">{message.status}</Badge>
      </div>
      <p className="text-sm text-muted">{message.from} · {new Date(message.receivedAt).toLocaleString("en-IN")}</p>
    </header>
    {message.body && <p className="whitespace-pre-wrap rounded-lg bg-surface-2 p-3 text-sm">{message.body}</p>}
    {message.hasAttachment && <p className="text-sm text-muted">{t("comms.inbox.attachmentPresent", { kind: message.kind })}</p>}
    {message.fileAttached ? <a className="inline-block text-sm font-semibold text-primary underline" href={`/api/comms/inbound/${message.id}/file`}>{t("comms.inbox.downloadAttachment")}</a>
      : canEdit && canTranscribe && <div className="space-y-2">
        {message.hasAttachment && <Button type="button" variant="outline" disabled={busy} onClick={() => send("load-attachment", {})}>{t("comms.inbox.loadWhatsappAttachment")}</Button>}
        <Field label={t("comms.inbox.attachSavedCopy")}>
        <Input type="file" accept={message.kind === "audio" ? "audio/ogg,audio/mpeg,audio/mp4" : "image/jpeg,image/png,image/webp,application/pdf"} disabled={busy} onChange={(event) => {
          const file = event.target.files?.[0];
          if (!file) return;
          setAttachmentError("");
          if (file.size > 5 * 1024 * 1024) { setAttachmentError(t("comms.inbox.fileTooBig")); return; }
          const reader = new FileReader();
          reader.onerror = () => setAttachmentError(t("comms.inbox.fileReadError"));
          reader.onload = () => send("file", { name: file.name, contentType: file.type, base64: String(reader.result).split(",")[1] });
          reader.readAsDataURL(file);
        }} />
        </Field>
      </div>}
    {attachmentError && <Alert>{attachmentError}</Alert>}
    {canPurchase && (message.billDraftId || (message.fileAttached && message.kind !== "audio")) && <Link className="block text-sm font-semibold text-primary underline" href={`/purchase/bills/new?${message.billDraftId ? `draftId=${message.billDraftId}` : `inboundId=${message.id}`}`}>{t("comms.inbox.openBillDraft")}</Link>}
    {canPurchase && /\bPO\//i.test([message.body, message.parsed.transcript].join(" ")) && <Link className="block text-sm font-semibold text-primary underline" href={`/purchase/receipts/new?inboundId=${message.id}`}>{t("comms.inbox.reviewDeliveryAgainstPo")}</Link>}
    {message.note && <p className="text-sm text-muted">{message.note}</p>}
    {canEdit && canTranscribe && !closed && <form className="space-y-2" onSubmit={(event) => {
      event.preventDefault();
      send("transcript", { text: transcript });
    }}>
      <label className="block text-sm font-medium" htmlFor="inbox-transcript">{t("comms.inbox.transcriptLabel")}</label>
      <textarea id="inbox-transcript" className="w-full rounded-lg border border-border bg-transparent p-2 text-sm" rows={3}
        required maxLength={2000} value={transcript} onChange={(event) => setTranscript(event.target.value)} />
      <Dictate onText={(text) => setTranscript(text.slice(0, 2000))} />
      {message.fileAttached && <Button type="button" variant="outline" disabled={recognising} onClick={async () => {
        setRecognising(true);
        setAttachmentError("");
        const before = transcript;
        const action = message.kind === "audio" ? "transcribe" : "ocr";
        try {
          const { text } = await api<{ text: string | null }>(`/comms/inbound/${message.id}/${action}`, { method: "POST", body: {} });
          if (text) setTranscript((current) => current === before ? text : current);
          else setAttachmentError(t("comms.inbox.autoReadUnavailable"));
        } catch { setAttachmentError(t("comms.inbox.autoReadFailed")); }
        finally { setRecognising(false); }
      }}>{recognising ? t("comms.inbox.readingAttachment") : message.kind === "audio" ? t("comms.inbox.transcribeVoice") : t("comms.inbox.readImage")}</Button>}
      <Button type="submit" variant="outline" disabled={busy || !transcript.trim()}>{t("comms.inbox.reviewText")}</Button>
    </form>}
    {message.parsed.lines.length > 0 && <ul className="space-y-1 text-sm">
      {message.parsed.lines.map((line, index) => <li key={index}>
        {line.qty && <strong>{line.qty} × </strong>}{line.candidates.find((item) => item.id === line.chosenId)?.label ?? line.text}
        {(!line.chosenId || !line.qty) && <span className="ml-2 text-muted">{t("comms.inbox.needsReview")}</span>}
      </li>)}
    </ul>}
    {message.parsed.credit && <div className="rounded-lg bg-surface-2 p-3 text-sm">
      <strong>{t("comms.inbox.creditReviewTitle")}</strong>
      <p>{t("comms.inbox.creditExposure", { exposure: message.parsed.credit.exposure })}
        {message.parsed.credit.limit !== null ? ` · ${t("comms.inbox.creditLimit", { limit: message.parsed.credit.limit, headroom: message.parsed.credit.headroom ?? "-" })}` : ` · ${t("comms.inbox.creditNoLimit")}`}</p>
    </div>}
    {canOrder && !closed && message.accountId && message.parsed.intent === "order" &&
      <Link className="inline-block text-sm font-semibold text-primary underline" href={`/sales/orders/new?inboundId=${message.id}`}>{t("comms.inbox.reviewOrderDraft")}</Link>}
    {canOrder && message.parsed.deliveryNoteId && <Link className="inline-block text-sm font-semibold text-primary underline"
      href={`/sales/deliveries/${message.parsed.deliveryNoteId}?inboundId=${message.id}`}>
      {message.parsed.deliveryProofId ? t("comms.inbox.openDeliveryProof") : t("comms.inbox.reviewDeliveryProof")}
    </Link>}
    {message.paymentPromiseId ? <p className="text-sm text-muted">{t("comms.inbox.promiseRecorded")}</p>
      : canEdit && canCollect && message.accountId && message.suggestedPaymentDate && <form className="flex flex-wrap items-end gap-2" onSubmit={(event) => {
        event.preventDefault();
        send("payment-promise", { promisedOn: paymentDate });
      }}>
        <Field label={t("comms.inbox.promisedDate")}><Input type="date" required value={paymentDate} onChange={(event) => setPaymentDate(event.target.value)} /></Field>
        <Button type="submit" variant="outline" disabled={busy || !paymentDate}>{t("comms.inbox.confirmPromise")}</Button>
      </form>}
    {canEdit && message.canReply && !closed && message.status !== "replied" && <form className="space-y-2" onSubmit={(event) => {
      event.preventDefault();
      send("reply", { text: reply });
    }}>
      <label htmlFor="inbox-reply" className="block text-sm font-medium">{t("comms.inbox.reply")}</label>
      <textarea id="inbox-reply" className="w-full rounded-lg border border-border bg-transparent p-2 text-sm" rows={3}
        value={reply} required maxLength={900} onChange={(event) => setReply(event.target.value)} />
      <Button type="submit" disabled={busy || !reply.trim()}>{t("comms.inbox.queueReply")}</Button>
    </form>}
    {message.orderId && canOrder && <Link className="inline-block text-sm font-semibold text-primary underline" href={`/sales/orders/${message.orderId}`}>{t("comms.inbox.openSalesOrder")}</Link>}
    {canEdit && !message.orderId && <div className="flex flex-wrap gap-2">
      {closed ? <Button type="button" variant="outline" disabled={busy} onClick={() => send("status", { status: "new" })}>{t("comms.inbox.reopen")}</Button> : <>
        {canOrder && <Button type="button" variant="outline" disabled={busy} onClick={() => send("status", { status: "ordered" })}>{t("comms.inbox.markOrdered")}</Button>}
        <Button type="button" variant="outline" disabled={busy} onClick={() => send("status", { status: "ignored" })}>{t("comms.inbox.ignore")}</Button>
      </>}
    </div>}
  </Card>;
}
