"use client";

import { Grid3x3, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useMemo, useState } from "react";
import { api } from "@/lib/client-api";
import { Button, Input } from "../ui";

interface StyleRow { id: string; code: string; name: string; brand: string | null }
interface Variant { id: string; color: string; size: string; fit: string | null; saleRate: string; freeQty: string; incomingQty: string; archived: boolean }
interface StyleDetail { id: string; code: string; name: string; sizes: string[]; colors: string[]; fits: (string | null)[]; variants: Variant[] }
/** What the grid needs to know about the order's lines being edited; it reads the quantities from them and writes changes back through `onSet`. */
export interface GridRow { itemId: string; qty: string; fixed: boolean; floor: number }

const QTY = /^\d*\.?\d{0,4}$/;

/**
 * The order's lines as a colour-by-size grid: pick a style and the quantities already on the order sit in their boxes, ready to be changed. A box emptied
 * takes its line off the order (unless pieces have already been sent or billed, which cannot go below what they are); a box filled adds a line at the
 * variant's sale rate. Saving is still the order editor's: the server checks credit, stock set aside and pick lists again.
 */
export function OrderSizeGrid({ rows, onSet }: { rows: GridRow[]; onSet: (itemId: string, qty: string, variant: { name: string; rate: string }) => void }) {
  const t = useTranslations();
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [list, setList] = useState<StyleRow[]>([]);
  const [style, setStyle] = useState<StyleDetail | null>(null);

  useEffect(() => {
    if (!open || style) return;
    const handle = setTimeout(() => {
      api<StyleRow[]>(`/styles${search.trim() ? `?search=${encodeURIComponent(search.trim())}` : ""}`).then(setList).catch(() => setList([]));
    }, 200);
    return () => clearTimeout(handle);
  }, [open, search, style]);

  const lines = useMemo(() => {
    if (!style) return [];
    const out: { color: string; fit: string | null }[] = [];
    for (const color of style.colors) for (const fit of style.fits.length ? style.fits : [null]) {
      if (style.variants.some((v) => v.color === color && v.fit === fit)) out.push({ color, fit });
    }
    return out;
  }, [style]);
  const cell = (color: string, fit: string | null, size: string) => style?.variants.find((v) => v.color === color && v.fit === fit && v.size === size && !v.archived);
  const onOrder = (itemId: string) => rows.find((r) => r.itemId === itemId);
  const close = () => { setOpen(false); setStyle(null); setSearch(""); };

  if (!open) {
    return <Button type="button" variant="ghost" onClick={() => setOpen(true)} className="mt-2"><Grid3x3 className="size-4" aria-hidden />{t("orderEdit.bySize")}</Button>;
  }
  return (
    <section className="mt-3 rounded-xl border border-border bg-surface-2/50 p-4" aria-label={t("orderEdit.bySize")}>
      <div className="mb-3 flex items-center justify-between gap-3">
        <h3 className="font-semibold">{style ? `${style.code} ${style.name}` : t("styles.chooseStyle")}</h3>
        <button type="button" onClick={close} className="rounded-md p-1.5 text-muted hover:bg-surface-2 hover:text-text" aria-label={t("common.close")}><X className="size-4" /></button>
      </div>
      {!style ? (
        <>
          <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder={t("styles.searchStyles")} autoFocus aria-label={t("styles.searchStyles")} />
          <ul className="mt-2 max-h-64 overflow-y-auto">
            {list.map((s) => (
              <li key={s.id}>
                <button type="button" onClick={() => api<StyleDetail>(`/styles/${s.id}`).then(setStyle)} className="flex w-full items-baseline gap-3 rounded-lg px-2.5 py-2 text-left text-sm hover:bg-surface">
                  <span className="font-mono text-xs text-muted">{s.code}</span><span className="flex-1">{s.name}</span>{s.brand ? <span className="text-xs text-muted">{s.brand}</span> : null}
                </button>
              </li>
            ))}
            {!list.length ? <li className="px-2.5 py-4 text-sm text-muted">{t("styles.noStyles")}</li> : null}
          </ul>
        </>
      ) : (
        <>
          <p className="mb-2 text-sm text-muted">{t("orderEdit.sizeHelp")}</p>
          <div data-no-stack className="overflow-x-auto">
            <table className="text-sm">
              <thead>
                <tr>
                  <th className="py-1.5 pr-4 text-left font-medium">{t("styles.color")}</th>
                  {style.sizes.map((s) => <th key={s} className="min-w-16 px-1 py-1.5 text-center font-medium">{s}</th>)}
                </tr>
              </thead>
              <tbody>
                {lines.map((r) => (
                  <tr key={`${r.color}|${r.fit}`}>
                    <td className="py-1 pr-4 whitespace-nowrap">{r.color}{r.fit ? <span className="text-muted"> · {r.fit}</span> : null}</td>
                    {style.sizes.map((s) => {
                      const v = cell(r.color, r.fit, s);
                      const mine = v ? onOrder(v.id) : undefined;
                      return (
                        <td key={s} className="px-1 py-1 align-top">
                          {v ? (
                            <>
                              <Input value={mine?.qty ?? ""} inputMode="decimal" className="num h-8 w-16 px-2 text-center" aria-label={`${r.color} ${s}`}
                                aria-invalid={!!mine && Number(mine.qty) < mine.floor}
                                onChange={(e) => { if (QTY.test(e.target.value)) onSet(v.id, e.target.value, { name: `${style.name} ${r.color} ${s}`, rate: Number(v.saleRate) ? String(Number(v.saleRate)) : "0" }); }} />
                              <span className="block text-center text-[0.6875rem] text-muted" title={mine?.floor ? t("orderEdit.sizeBelowSent", { n: mine.floor }) : t("styles.freeUnder")}>
                                {mine?.floor ? t("orderEdit.sizeSent", { n: mine.floor }) : <>{Number(v.freeQty)}{Number(v.incomingQty) > 0 ? <span className="text-primary"> +{Number(v.incomingQty)}</span> : null}</>}
                              </span>
                            </>
                          ) : <span className="block text-center text-muted">·</span>}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <Button type="button" variant="ghost" onClick={() => setStyle(null)}>{t("styles.otherStyle")}</Button>
            <span className="text-xs text-muted">{t("styles.freeUnder")}</span>
          </div>
        </>
      )}
    </section>
  );
}
