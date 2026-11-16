"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { Button, Input } from "../ui";

/**
 * Shown when a payment is refused because the supplier has a bill on payment hold. Someone with the approve right can pay anyway by giving a
 * reason (kept in the audit log); anyone else is told to release the hold on the bill or to ask an approver.
 */
export function HoldOverride({ canOverride, busy, onOverride }: { canOverride: boolean; busy: boolean; onOverride: (reason: string) => void }) {
  const t = useTranslations("paymentHold");
  const [reason, setReason] = useState("");
  return (
    <div role="group" aria-label={t("title")} className="rounded-md border border-danger/40 bg-danger-soft px-3 py-3 text-sm">
      <p className="font-semibold text-danger">{t("title")}</p>
      <p className="mt-1">{t("body")}</p>
      {canOverride ? (
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <Input value={reason} onChange={(e) => setReason(e.target.value)} placeholder={t("reason")} aria-label={t("reason")} maxLength={200} className="w-72 max-w-full" />
          <Button type="button" variant="danger" disabled={busy || reason.trim().length < 3} onClick={() => onOverride(reason.trim())}>{t("payAnyway")}</Button>
        </div>
      ) : <p className="mt-1 text-muted">{t("needApprover")}</p>}
    </div>
  );
}
