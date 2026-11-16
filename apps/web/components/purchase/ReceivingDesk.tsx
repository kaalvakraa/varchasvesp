"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { useCallback, useEffect, useState } from "react";
import { api } from "@/lib/client-api";
import { errorText } from "@/lib/error-text";
import { todayIso } from "@/lib/format";
import { Alert, Button, Card, Input } from "../ui";

interface Hold { receipt_id: string; number: string; date: string; supplier: string; line_id: string; item: string; hold: string; rate: string }

const NS = ["receiving.errors", "purchase.errors"];

/** Goods waiting for inspection (pass or reject each line) and what suppliers owe for goods that came short, damaged or went back. */
export function ReceivingDesk({ canApprove }: { canApprove: boolean }) {
  const t = useTranslations();
  const [holds, setHolds] = useState<Hold[]>([]);
  const [entry, setEntry] = useState<Record<string, { accept: string; reject: string }>>({});
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const fail = useCallback((err: unknown) => setError(errorText(t, err, NS)), [t]);
  const load = useCallback(() => {
    api<Hold[]>("/goods-receipts/holds").then(setHolds).catch(fail);
  }, [fail]);
  useEffect(() => { load(); }, [load]);

  async function release(h: Hold) {
    const e = entry[h.line_id] ?? { accept: "", reject: "" };
    setBusy(true); setError(null);
    try {
      await api(`/goods-receipts/${h.receipt_id}/release-hold`, { method: "POST", body: { date: todayIso(), lines: [{ lineId: h.line_id, accept: e.accept || "0", reject: e.reject || "0" }] } });
      setEntry((x) => ({ ...x, [h.line_id]: { accept: "", reject: "" } }));
      load();
    } catch (err) { fail(err); } finally { setBusy(false); }
  }

  return (
    <div className="flex flex-col gap-4">
      {error ? <Alert>{error}</Alert> : null}
      <Card className="p-0">
        <h2 className="border-b border-border px-4 py-2 text-sm font-semibold">{t("receiving.holdTitle")}</h2>
        <p className="px-4 py-2 text-sm text-muted">{t("receiving.holdHelp")}</p>
        {holds.length === 0 ? <p className="px-4 pb-4 text-sm text-muted">{t("receiving.noHold")}</p> : (
          <table className="w-full text-sm">
            <thead className="text-left text-xs text-muted"><tr className="border-y border-rule"><th className="px-4 py-1.5 font-medium">{t("receiving.receipt")}</th><th className="px-4 py-1.5 font-medium">{t("receiving.item")}</th><th className="px-4 py-1.5 text-right font-medium">{t("receiving.onHold")}</th>{canApprove ? <><th className="w-24 px-4 py-1.5 text-right font-medium">{t("receiving.pass")}</th><th className="w-24 px-4 py-1.5 text-right font-medium">{t("receiving.reject")}</th><th /></> : null}</tr></thead>
            <tbody>{holds.map((h) => (
              <tr key={h.line_id} className="border-b border-rule last:border-0">
                <td className="px-4 py-1.5">{h.number}<div className="text-xs text-muted">{h.supplier} · {h.date}</div></td><td className="px-4 py-1.5">{h.item}</td><td className="num px-4 py-1.5 text-right">{Number(h.hold)}</td>
                {canApprove ? (
                  <>
                    <td className="px-4 py-1.5"><Input inputMode="decimal" className="num text-right" aria-label={t("receiving.pass")} value={entry[h.line_id]?.accept ?? ""} onChange={(e) => setEntry((x) => ({ ...x, [h.line_id]: { accept: e.target.value, reject: x[h.line_id]?.reject ?? "" } }))} /></td>
                    <td className="px-4 py-1.5"><Input inputMode="decimal" className="num text-right" aria-label={t("receiving.reject")} value={entry[h.line_id]?.reject ?? ""} onChange={(e) => setEntry((x) => ({ ...x, [h.line_id]: { accept: x[h.line_id]?.accept ?? "", reject: e.target.value } }))} /></td>
                    <td className="px-4 py-1.5 text-right"><Button type="button" disabled={busy} onClick={() => release(h)}>{t("receiving.decide")}</Button></td>
                  </>
                ) : null}
              </tr>
            ))}</tbody>
          </table>
        )}
      </Card>

      <Card className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm">{t("receiving.claimsMoved")}</p>
        <Link href="/purchase/claims" className="text-sm font-medium text-primary hover:underline">{t("receiving.claimsOpen")}</Link>
      </Card>
    </div>
  );
}
