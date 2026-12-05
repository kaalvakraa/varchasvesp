"use client";

import { CheckCircle2, MessageCircle } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { api } from "@/lib/client-api";
import { errorText } from "@/lib/error-text";
import { Button, Input } from "../ui";

const masked = (to: string) => `XXXXXX${to.slice(-4)}`;

/**
 * Sends a bill or invoice on WhatsApp with a link to it. Uses the number on the document when there is
 * one; otherwise asks for a mobile. `sent` shows a send that already happened (the counter's auto-send).
 */
export function SendWhatsApp({ endpoint, phone, sent: already, compact = false, fixedRecipient = false }: { endpoint: string; phone?: string | null; sent?: string | null; compact?: boolean; fixedRecipient?: boolean }) {
  const t = useTranslations();
  const [asking, setAsking] = useState(false);
  const [mobile, setMobile] = useState("");
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState<string | null>((already === "sent" || already === "queued") && phone ? phone : null);
  const [queued, setQueued] = useState(already === "queued");
  const [error, setError] = useState<string | null>(already === "failed" ? t("share.autoFailed") : null);

  const send = async (to?: string) => {
    setBusy(true);
    setError(null);
    try {
      const m = await api<{ to: string; status: string; error?: string }>(endpoint, { body: to ? { phone: to } : {} });
      if (["queued", "attempting", "sent", "delivered", "read"].includes(m.status)) {
        setSent(m.to);
        setQueued(m.status === "queued" || m.status === "attempting");
        setAsking(false);
      } else {
        const reason = m.error === "no_category_consent" ? "The recipient has no consent for order updates."
          : m.error === "outside_24h_window" ? "An approved WhatsApp template is required outside the reply window."
          : m.error === "opted_out" ? "This number has opted out of WhatsApp messages." : t("share.failed");
        setError(reason);
      }
    } catch (err) {
      setError(errorText(t, err, ["share.errors"]));
    } finally {
      setBusy(false);
    }
  };

  if (sent) {
    return (
      <span className="inline-flex h-10 items-center gap-2 text-sm text-success">
        <CheckCircle2 className="size-4" aria-hidden />{queued ? `Queued for ${masked(sent)}` : t("share.sentTo", { to: masked(sent) })}
        {!fixedRecipient ? <button type="button" onClick={() => { setSent(null); setAsking(true); }} className="text-muted underline-offset-2 hover:underline">{t("share.again")}</button> : null}
      </span>
    );
  }
  return (
    <div className="flex flex-col items-center gap-1">
      {asking ? (
        <form className="flex items-center gap-2" onSubmit={(e) => { e.preventDefault(); void send(mobile); }}>
          <Input value={mobile} onChange={(e) => setMobile(e.target.value.replace(/\D/g, "").slice(0, 10))} inputMode="numeric" placeholder={t("share.mobile")} aria-label={t("share.mobile")} className="h-10 w-40" autoFocus />
          <Button type="submit" disabled={busy || mobile.length !== 10}><MessageCircle className="size-4" aria-hidden />{t("share.send")}</Button>
        </form>
      ) : (
        <Button variant="outline" disabled={busy || (fixedRecipient && !phone)} onClick={() => (phone ? send() : setAsking(true))} className={compact ? "h-9" : ""}>
          <MessageCircle className="size-4" aria-hidden />{t("share.sendWhatsApp")}
        </Button>
      )}
      {fixedRecipient && !phone ? <p className="text-xs text-muted">{t("share.customerPhoneRequired")}</p> : null}
      {error ? <p className="text-xs text-danger">{error}</p> : null}
    </div>
  );
}
