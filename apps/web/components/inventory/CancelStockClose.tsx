"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { api, ApiError } from "@/lib/client-api";
import { Alert, Button, Input } from "../ui";

/** Cancels the latest closing-stock journal, with a reason. Only the newest one that is still posted can be cancelled, so the reasoning on the page says so. */
export function CancelStockClose({ id, number }: { id: string; number: string }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function cancel() {
    setBusy(true); setError(null);
    try {
      await api(`/inventory/stock-ledger-reconciliations/${id}/cancel`, { body: { reason: reason.trim() } });
      setOpen(false); setReason("");
      router.refresh();
    } catch (err) {
      const code = err instanceof ApiError ? err.code : "";
      setError(code === "period_closed" ? "This date is in a locked or closed accounting period. Reopen it before cancelling."
        : code === "not_latest_stock_close" ? "Only the newest closing-stock journal can be cancelled. Cancel the later ones first."
          : "The journal could not be cancelled.");
    } finally { setBusy(false); }
  }

  if (!open) return <button type="button" onClick={() => setOpen(true)} className="text-primary hover:underline">Cancel {number}</button>;
  return (
    <div className="flex flex-col gap-2">
      <Input value={reason} onChange={(e) => setReason(e.target.value)} placeholder="Why is it being cancelled" aria-label={`Reason for cancelling ${number}`} minLength={3} maxLength={250} className="h-8 min-w-56" />
      <div className="flex gap-2">
        <Button className="h-8" onClick={() => void cancel()} disabled={busy || reason.trim().length < 3}>{busy ? "Cancelling…" : "Cancel journal"}</Button>
        <Button variant="outline" className="h-8" onClick={() => setOpen(false)} disabled={busy}>Keep it</Button>
      </div>
      {error ? <Alert>{error}</Alert> : null}
    </div>
  );
}
