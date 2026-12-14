"use client";

import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { ApiError, api } from "@/lib/client-api";
import { rupees } from "@/lib/format";
import { Alert, Button, Card, Input } from "../ui";

export interface HeldJournal {
  id: string; date: string; narration: string | null; reference: string | null; total: string; requestedBy: string; requestedByName: string | null;
  lines: { accountId: string; accountName: string | null; debit?: string; credit?: string }[];
}

const HEAD = "border-b border-border [&>th]:border-r [&>th]:border-rule [&>th]:px-2 [&>th]:py-1 [&>th]:font-medium [&>th:last-child]:border-r-0";
const ROW = "border-b border-rule last:border-0 [&>td]:border-r [&>td]:border-rule [&>td]:px-2 [&>td]:py-1 [&>td:last-child]:border-r-0";

/**
 * Journals keyed by someone without the approve right while journal approval is on (SEC-7). They post only when a second
 * person approves them; the person who keyed one sees it waiting but cannot approve it, and a rejection needs a reason.
 */
export function HeldJournals({ rows, canApprove, meId }: { rows: HeldJournal[]; canApprove: boolean; meId: string }) {
  const t = useTranslations();
  const router = useRouter();
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [rejecting, setRejecting] = useState<string | null>(null);
  const [note, setNote] = useState("");
  const errorText = (code: string) => (t.has(`vouchers.errors.${code}`) ? t(`vouchers.errors.${code}`) : t("auth.errors.generic"));

  async function decide(id: string, decision: "approve" | "reject") {
    setBusy(id);
    setError(null);
    try {
      await api(`/vouchers/held/${id}/decide`, { method: "POST", body: decision === "reject" ? { decision, note: note.trim() } : { decision } });
      setRejecting(null);
      setNote("");
      router.refresh();
    } catch (err) {
      setError(errorText(err instanceof ApiError ? err.code : "generic"));
    } finally {
      setBusy(null);
    }
  }

  if (!rows.length) return null;
  return (
    <Card className="mb-4 p-3" id="held">
      <h2 className="text-sm font-semibold">{t("vouchers.held.title", { count: rows.length })}</h2>
      <p className="mb-2 text-xs text-muted">{canApprove ? t("vouchers.held.hintApprover") : t("vouchers.held.hint")}</p>
      {error ? <div className="mb-2"><Alert>{error}</Alert></div> : null}
      <div className="flex flex-col gap-3">
        {rows.map((j) => {
          const own = j.requestedBy === meId;
          return (
            <div key={j.id} className="border border-border">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-b border-border bg-surface-2/70 px-2 py-1.5 text-sm">
                <span className="num">{j.date}</span>
                <span className="font-medium">{j.narration ?? t("vouchers.types.journal")}</span>
                {j.reference ? <span className="text-muted">{j.reference}</span> : null}
                <span className="text-muted">{t("vouchers.held.keyedBy", { name: j.requestedByName ?? "-" })}</span>
                <span className="num ml-auto font-semibold">{rupees(j.total)}</span>
              </div>
              <table className="w-full text-sm">
                <thead className="text-left text-muted"><tr className={HEAD}><th>{t("vouchers.account")}</th><th className="w-36 text-right">{t("common.debit")}</th><th className="w-36 text-right">{t("common.credit")}</th></tr></thead>
                <tbody>
                  {j.lines.map((l, i) => (
                    <tr key={i} className={ROW}><td>{l.accountName ?? "-"}</td><td className="num text-right">{l.debit && Number(l.debit) ? rupees(l.debit) : ""}</td><td className="num text-right">{l.credit && Number(l.credit) ? rupees(l.credit) : ""}</td></tr>
                  ))}
                </tbody>
              </table>
              {canApprove ? (
                <div className="flex flex-wrap items-center gap-2 border-t border-border px-2 py-1.5">
                  {own ? <span className="text-xs text-muted">{t("vouchers.errors.cannot_approve_own_journal")}</span> : rejecting === j.id ? (
                    <>
                      <Input value={note} onChange={(e) => setNote(e.target.value)} maxLength={300} placeholder={t("vouchers.held.reason")} aria-label={t("vouchers.held.reason")} className="h-8 max-w-sm" autoFocus />
                      <Button type="button" size="sm" variant="danger" disabled={busy === j.id || !note.trim()} onClick={() => void decide(j.id, "reject")}>{t("vouchers.held.reject")}</Button>
                      <Button type="button" size="sm" variant="outline" onClick={() => { setRejecting(null); setNote(""); }}>{t("common.cancel")}</Button>
                    </>
                  ) : (
                    <>
                      <Button type="button" size="sm" disabled={busy === j.id} onClick={() => void decide(j.id, "approve")}>{t("vouchers.held.approve")}</Button>
                      <Button type="button" size="sm" variant="outline" disabled={busy === j.id} onClick={() => setRejecting(j.id)}>{t("vouchers.held.reject")}</Button>
                    </>
                  )}
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </Card>
  );
}
