"use client";

import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { api } from "@/lib/client-api";
import { errorText } from "@/lib/error-text";
import { Alert, Badge, Button } from "../ui";

export interface BillMatch { id: string; matchStatus: "unchecked" | "matched" | "exception"; paymentHold: boolean; holdReason: string | null; holdOverrideReason: string | null }

/** Whether the bill agrees with the order and the goods received, and, if it does not, that it is on hold for payment and who may release it. */
export function BillMatchStatus({ bill, canRelease }: { bill: BillMatch; canRelease: boolean }) {
  const t = useTranslations();
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  if (bill.matchStatus === "unchecked") return null;

  async function release() {
    const reason = window.prompt(t("supplierCycle.match.releasePrompt"));
    if (!reason || reason.trim().length < 3) return;
    setBusy(true); setError(null);
    try { await api(`/purchase-bills/${bill.id}/release-hold`, { body: { reason: reason.trim() } }); router.refresh(); }
    catch (err) { setError(errorText(t, err, ["supplierCycle.errors", "purchase.errors"])); } finally { setBusy(false); }
  }
  async function recheck() {
    setBusy(true); setError(null);
    try { await api(`/purchase-bills/${bill.id}/recheck`, { body: {} }); router.refresh(); }
    catch (err) { setError(errorText(t, err, ["supplierCycle.errors", "purchase.errors"])); } finally { setBusy(false); }
  }

  return (
    <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">
      <Badge tone={bill.matchStatus === "matched" ? "success" : "warning"}>{t(`supplierCycle.match.status.${bill.matchStatus}`)}</Badge>
      {bill.paymentHold ? <Badge tone="danger">{t("supplierCycle.match.onHold")}</Badge> : null}
      {bill.holdReason && bill.matchStatus === "exception" ? <span className="text-muted">{bill.holdReason.split(", ").map((f) => t(`supplierCycle.match.flag.${f}`)).join(", ")}</span> : null}
      {bill.holdOverrideReason ? <span className="text-muted">{t("supplierCycle.match.released", { reason: bill.holdOverrideReason })}</span> : null}
      {bill.paymentHold && canRelease ? <Button variant="outline" disabled={busy} onClick={() => void release()}>{t("supplierCycle.match.release")}</Button> : null}
      <Button variant="ghost" disabled={busy} onClick={() => void recheck()}>{t("supplierCycle.match.recheck")}</Button>
      {error ? <Alert>{error}</Alert> : null}
    </div>
  );
}
