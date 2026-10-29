"use client";

import { ArrowLeft, ArrowRight, Check, Pencil, Plus, RotateCcw, X } from "lucide-react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { api } from "@/lib/client-api";
import { Button } from "../ui";
import { DEFAULT_MENU, TileIcon, useActions } from "./actions";

/**
 * Each user's favourites as big square tiles: the name at the top left, a large coloured icon at the
 * bottom right. Edit mode removes and reorders them; the launcher adds more.
 */
export function MyMenu({ permissions, menu }: { permissions: string[]; menu: string[] | null }) {
  const t = useTranslations("launcher");
  const actions = useActions(permissions);
  const [items, setItems] = useState<string[]>(menu ?? DEFAULT_MENU);
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState(false);
  const tiles = items.map((h) => actions.find((a) => a.href === h)).filter((a): a is NonNullable<typeof a> => !!a);

  const save = async (next: string[] | null) => {
    const before = items;
    setItems(next ?? DEFAULT_MENU);
    setError(false);
    try { await api("/me/menu", { method: "PUT", body: { items: next } }); } catch { setItems(before); setError(true); }
  };
  const move = (href: string, by: number) => {
    const i = items.indexOf(href);
    const j = i + by;
    if (i < 0 || j < 0 || j >= items.length) return;
    const next = [...items];
    [next[i], next[j]] = [next[j]!, next[i]!];
    void save(next);
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <Button variant={editing ? "primary" : "outline"} onClick={() => setEditing(!editing)}>
          {editing ? <><Check className="size-4" aria-hidden />{t("done")}</> : <><Pencil className="size-4" aria-hidden />{t("edit")}</>}
        </Button>
        <Link href="/launcher" className="inline-flex h-10 items-center gap-2 rounded-lg border border-border px-4 text-sm font-medium hover:bg-surface-2"><Plus className="size-4" aria-hidden />{t("addTiles")}</Link>
        {editing ? <Button variant="ghost" onClick={() => save(null)}><RotateCcw className="size-4" aria-hidden />{t("reset")}</Button> : null}
        {error ? <span className="text-sm text-danger">{t("saveFailed")}</span> : null}
      </div>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-6">
        {tiles.map((a, i) => {
          const body = (
            <>
              <span className="text-[0.9375rem] leading-snug font-semibold">{a.label}</span>
              {a.shortcut ? <kbd className="absolute bottom-3 left-3 rounded border border-border px-1.5 text-xs text-muted">{a.shortcut}</kbd> : null}
              <span className="absolute right-3 bottom-3"><TileIcon action={a} /></span>
            </>
          );
          return (
            <li key={a.href} className="relative aspect-square">
              {editing ? (
                <div className="relative h-full rounded-2xl border border-dashed border-primary/50 bg-surface p-3.5">
                  {body}
                  <div className="absolute top-2 right-2 flex gap-1">
                    <button type="button" onClick={() => move(a.href, -1)} disabled={i === 0} className="rounded-md bg-surface-2 p-1 text-muted hover:text-text disabled:opacity-30" title={t("moveLeft")}><ArrowLeft className="size-3.5" aria-hidden /><span className="sr-only">{t("moveLeft")}</span></button>
                    <button type="button" onClick={() => move(a.href, 1)} disabled={i === tiles.length - 1} className="rounded-md bg-surface-2 p-1 text-muted hover:text-text disabled:opacity-30" title={t("moveRight")}><ArrowRight className="size-3.5" aria-hidden /><span className="sr-only">{t("moveRight")}</span></button>
                    <button type="button" onClick={() => save(items.filter((h) => h !== a.href))} className="rounded-md bg-surface-2 p-1 text-muted hover:text-danger" title={t("unpin")}><X className="size-3.5" aria-hidden /><span className="sr-only">{t("unpin")}</span></button>
                  </div>
                </div>
              ) : (
                <Link href={a.href} className="relative block h-full rounded-2xl border border-border bg-surface p-3.5 shadow-sm transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-card">
                  {body}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
      {!tiles.length ? <p className="text-sm text-muted">{t("empty")}</p> : null}
    </div>
  );
}
