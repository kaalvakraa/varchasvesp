"use client";

import clsx from "clsx";
import { useTranslations } from "next-intl";
import { useCallback, useEffect, useRef, useState } from "react";
import { api } from "@/lib/client-api";
import { errorText } from "@/lib/error-text";
import { Alert, Badge, Button, Card, Input, Select } from "../ui";

interface PackData {
  list: { id: string; number: string; status: string };
  lines: { lineId: string; item: string; picked: string; packed: string; toPack: string }[];
  totalToPack: string; allPacked: boolean;
  boxes: { id: string; code: string; status: "open" | "packed"; partial: boolean; deliveryNoteId: string | null; pieces: string }[];
}
const q = (v: string) => Number(v).toLocaleString("en-IN", { maximumFractionDigits: 3 });

/**
 * Packs the pieces of a finished pick list into cartons by scanning. A carton can hold only what was picked and is not yet packed,
 * so a wrong item or one piece too many is refused here, before the challan is made.
 */
export function PackScan({ listId }: { listId: string }) {
  const t = useTranslations();
  const input = useRef<HTMLInputElement>(null);
  const [data, setData] = useState<PackData | null>(null);
  const [boxId, setBoxId] = useState("");
  const [code, setCode] = useState("");
  const [qty, setQty] = useState("1");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const apply = useCallback((d: PackData) => {
    setData(d);
    setBoxId((cur) => (d.boxes.some((b) => b.id === cur && b.status === "open") ? cur : d.boxes.find((b) => b.status === "open")?.id ?? ""));
  }, []);
  useEffect(() => { api<PackData>(`/pick-lists/${listId}/pack`).then(apply).catch((err) => setError(errorText(t, err, ["picking.errors"]))); }, [listId, apply, t]);

  async function run(fn: () => Promise<PackData | void>) {
    setBusy(true); setError(null);
    try { const d = await fn(); if (d) apply(d); } catch (err) { setError(errorText(t, err, ["picking.errors"])); } finally { setBusy(false); input.current?.focus(); }
  }
  const newCarton = () => run(async () => {
    const box = await api<{ id: string }>("/packing-boxes", { body: {} });
    setBoxId(box.id);
    return api<PackData>(`/pick-lists/${listId}/pack`);
  });
  const pack = (e: React.FormEvent) => {
    e.preventDefault();
    if (!boxId || !code.trim()) return;
    void run(async () => { const d = await api<PackData>(`/pick-lists/${listId}/pack-scan`, { body: { boxId, code: code.trim(), qty } }); setCode(""); return d; });
  };
  const seal = () => run(() => api<PackData>(`/pick-lists/${listId}/pack/${boxId}/close`, { body: {} }));
  if (!data) return error ? <Alert>{error}</Alert> : null;
  const open = data.boxes.filter((b) => b.status === "open");

  return (
    <Card>
      <h2 className="font-semibold">{t("picking.pack.title")}</h2>
      <p className="mt-1 text-sm text-muted">{t("picking.pack.hint")}</p>
      {error ? <div className="mt-3"><Alert>{error}</Alert></div> : null}
      <form onSubmit={pack} className="mt-3 flex flex-wrap items-end gap-3">
        <label className="flex flex-col gap-1 text-sm"><span className="text-muted">{t("picking.pack.carton")}</span>
          <Select value={boxId} onChange={(e) => setBoxId(e.target.value)} className="w-44" aria-label={t("picking.pack.carton")}>
            {!open.length ? <option value="">{t("picking.pack.none")}</option> : null}
            {open.map((b) => <option key={b.id} value={b.id}>{b.code}</option>)}
          </Select>
        </label>
        <Button type="button" variant="outline" onClick={() => void newCarton()} disabled={busy}>{t("picking.pack.newCarton")}</Button>
        <label className="flex flex-col gap-1 text-sm"><span className="text-muted">{t("picking.pack.scan")}</span>
          <Input ref={input} value={code} onChange={(e) => setCode(e.target.value)} autoComplete="off" spellCheck={false} className="w-64 max-w-full font-mono" />
        </label>
        <label className="flex flex-col gap-1 text-sm"><span className="text-muted">{t("picking.pack.qty")}</span>
          <Input value={qty} onChange={(e) => setQty(e.target.value.replace(/[^\d.]/g, ""))} inputMode="decimal" className="num w-20 text-right" />
        </label>
        <Button type="submit" disabled={busy || !boxId || !code.trim()}>{t("picking.pack.add")}</Button>
        <Button type="button" variant="outline" onClick={() => void seal()} disabled={busy || !boxId}>{t("picking.pack.seal")}</Button>
      </form>
      <p role="status" className={clsx("mt-3 text-sm", data.allPacked ? "text-success" : "text-muted")}>{data.allPacked ? t("picking.pack.allPacked") : t("picking.pack.left", { count: q(data.totalToPack) })}</p>
      <div className="mt-2 overflow-x-auto">
        <table className="w-full min-w-[480px] text-sm">
          <thead className="text-left text-muted"><tr className="border-b border-border"><th className="py-1 pr-3 font-medium">{t("picking.pack.item")}</th><th className="py-1 text-right font-medium">{t("picking.pack.picked")}</th><th className="py-1 text-right font-medium">{t("picking.pack.packed")}</th><th className="py-1 text-right font-medium">{t("picking.pack.toPack")}</th></tr></thead>
          <tbody>
            {data.lines.map((l) => (
              <tr key={l.lineId} className="border-b border-border last:border-0">
                <td className="py-1 pr-3">{l.item}</td><td className="num py-1 text-right">{q(l.picked)}</td><td className="num py-1 text-right">{q(l.packed)}</td>
                <td className={clsx("num py-1 text-right font-medium", Number(l.toPack) > 0 && "text-danger")}>{q(l.toPack)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {data.boxes.length ? (
        <div className="mt-3">
          <h3 className="text-sm font-medium">{t("picking.pack.cartons")}</h3>
          <ul className="mt-1 flex flex-wrap gap-2 text-sm">
            {data.boxes.map((b) => (
              <li key={b.id} className="flex items-center gap-2 rounded border border-border px-2 py-1">
                <span className="font-mono">{b.code}</span><span className="num text-muted">{t("picking.pack.pieces", { count: q(b.pieces) })}</span>
                <Badge tone={b.status === "open" ? "warning" : "success"}>{b.status === "open" ? t("picking.pack.open") : b.partial ? t("picking.pack.partial") : t("picking.pack.sealed")}</Badge>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </Card>
  );
}
