"use client";

import { ShieldCheck } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { api } from "@/lib/client-api";
import { Alert, Button } from "../ui";

interface Check { ok: boolean; checked: number; broken?: { seq: number; reason: "gap" | "link" | "content" } }

/** Runs the hash-chain check on the audit trail and says plainly whether anything was changed or removed. */
export function VerifyAudit() {
  const t = useTranslations("audit");
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<Check | null>(null);
  const [failed, setFailed] = useState(false);

  async function run() {
    setBusy(true);
    setFailed(false);
    try { setResult(await api<Check>("/audit-log/verify", { method: "POST" })); } catch { setFailed(true); } finally { setBusy(false); }
  }

  return (
    <div className="mb-4 flex flex-col gap-3 print:hidden">
      <div><Button type="button" variant="outline" onClick={run} disabled={busy}><ShieldCheck className="size-4" aria-hidden />{busy ? t("verifying") : t("verify")}</Button></div>
      {failed ? <Alert>{t("verifyFailed")}</Alert> : null}
      {result?.ok ? <div role="status" className="rounded-md border border-success/30 bg-success-soft px-3 py-2 text-[0.9286rem] text-success">{t("verifyOk", { n: result.checked })}</div> : null}
      {result && !result.ok && result.broken ? <Alert>{t("verifyBroken", { seq: result.broken.seq, reason: t(`reason.${result.broken.reason}`) })}</Alert> : null}
    </div>
  );
}
