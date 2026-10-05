"use client";

import { useRouter } from "next/navigation";
import { useFormatter, useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { api } from "@/lib/client-api";
import { errorText } from "@/lib/error-text";
import { Alert, Button, Card } from "../ui";
import { POS_NS } from "./Checkout";

export interface Kot { id: string; number: number; status: "new" | "preparing" | "ready"; createdAt: string; table: string | null; lines: { name: string; qty: string; note?: string }[] }
const NEXT = { new: "preparing", preparing: "ready", ready: "served" } as const;
const ACTION = { new: "start", preparing: "ready", ready: "served" } as const;

/** Kitchen display: tickets oldest first, refreshed every 15 seconds. */
export function Kitchen({ kots }: { kots: Kot[] }) {
  const t = useTranslations();
  const format = useFormatter();
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => { router.refresh(); setNow(Date.now()); }, 15_000);
    return () => clearInterval(id);
  }, [router]);
  async function move(k: Kot) {
    setError(null);
    try { await api(`/pos/kots/${k.id}/status`, { body: { status: NEXT[k.status] } }); router.refresh(); } catch (err) { setError(errorText(t, err, POS_NS)); }
  }
  if (!kots.length) return <Card><p className="py-10 text-center text-muted">{t("pos.kitchen.empty")}</p></Card>;
  return (
    <div className="flex flex-col gap-4">
      {error ? <Alert>{error}</Alert> : null}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
        {kots.map((k) => {
          const mins = Math.max(0, Math.round((now - new Date(k.createdAt).getTime()) / 60_000));
          return (
            <Card key={k.id} className={`flex flex-col gap-3 border-t-4 ${k.status === "new" ? "border-t-danger" : k.status === "preparing" ? "border-t-accent" : "border-t-success"}`}>
              <div className="flex items-baseline justify-between">
                <span className="text-lg font-semibold">{k.table ? t("pos.kitchen.table", { name: k.table }) : t("pos.kitchen.counter")}</span>
                <span className="font-mono text-sm text-muted">KOT {k.number}</span>
              </div>
              <div className="flex justify-between text-xs text-muted">
                <span>{format.dateTime(new Date(k.createdAt), { timeStyle: "short" })}</span>
                <span className={mins >= 20 ? "font-semibold text-danger" : ""}>{mins} min</span>
              </div>
              <ul className="flex flex-col gap-1">
                {k.lines.map((l, i) => (
                  <li key={i} className="flex justify-between gap-3">
                    <span>{l.name}{l.note ? <span className="block text-xs font-medium text-accent">{l.note}</span> : null}</span>
                    <span className="num font-semibold">× {Number(l.qty)}</span>
                  </li>
                ))}
              </ul>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted">{t(`pos.kitchen.statuses.${k.status}`)}</span>
                <Button onClick={() => move(k)} variant={k.status === "ready" ? "outline" : "primary"} className="h-9">{t(`pos.kitchen.${ACTION[k.status]}`)}</Button>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
