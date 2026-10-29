"use client";

import { Search, Star } from "lucide-react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useMemo, useState } from "react";
import { api } from "@/lib/client-api";
import { Input } from "../ui";
import { DEFAULT_MENU, GROUPS, TileIcon, useActions } from "./actions";

/**
 * Every action as an icon tile in labelled groups, with a filter box. The star pins a tile to the
 * user's My Menu.
 */
export function Launcher({ permissions, menu: initialMenu }: { permissions: string[]; menu: string[] | null }) {
  const t = useTranslations("launcher");
  const actions = useActions(permissions);
  const [q, setQ] = useState("");
  const [menu, setMenu] = useState<string[]>(initialMenu ?? DEFAULT_MENU.filter((h) => actions.some((a) => a.href === h)));
  const [error, setError] = useState(false);

  const s = q.trim().toLowerCase();
  // Tile names first; a group's name only when no tile matches ("purchase" lists the purchase group).
  const byLabel = s ? actions.filter((a) => a.label.toLowerCase().includes(s)) : actions;
  const shown = s && !byLabel.length ? actions.filter((a) => a.group.toLowerCase().includes(s)) : byLabel;
  const groups = useMemo(() => GROUPS.map((g) => ({ key: g, items: shown.filter((a) => a.groupKey === g) })).filter((g) => g.items.length), [shown]);

  const pin = async (href: string) => {
    const next = menu.includes(href) ? menu.filter((h) => h !== href) : [...menu, href];
    const before = menu;
    setMenu(next);
    setError(false);
    try { await api("/me/menu", { method: "PUT", body: { items: next } }); } catch { setMenu(before); setError(true); }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="relative max-w-md">
        <Search className="pointer-events-none absolute top-2.5 left-3 size-4 text-muted" aria-hidden />
        <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("filter")} aria-label={t("filter")} className="pl-9" autoFocus />
      </div>
      {error ? <p className="text-sm text-danger">{t("saveFailed")}</p> : null}
      {groups.map((g) => (
        <section key={g.key} aria-labelledby={`lg-${g.key}`}>
          <h2 id={`lg-${g.key}`} className="mb-2.5 text-sm font-semibold text-muted">{g.items[0]!.group}</h2>
          <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-6">
            {g.items.map((a) => {
              const pinned = menu.includes(a.href);
              return (
                <li key={`${g.key}${a.href}`} className="group relative">
                  <Link href={a.href} className="flex h-full items-center gap-3 rounded-xl border border-border bg-surface p-3 pr-9 text-sm font-medium hover:border-primary/40 hover:bg-surface-2">
                    <TileIcon action={a} size="sm" />
                    <span className="min-w-0 flex-1 leading-snug">{a.label}</span>
                    {a.shortcut ? <kbd className="rounded border border-border px-1.5 text-xs font-normal text-muted">{a.shortcut}</kbd> : null}
                  </Link>
                  <button type="button" onClick={() => pin(a.href)} aria-pressed={pinned} title={pinned ? t("unpin") : t("pin")}
                    className={`absolute top-1/2 right-2 -translate-y-1/2 rounded-md p-1 ${pinned ? "text-amber-500" : "text-muted opacity-60 hover:opacity-100"}`}>
                    <Star className="size-4" fill={pinned ? "currentColor" : "none"} aria-hidden /><span className="sr-only">{pinned ? t("unpin") : t("pin")}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
      {!groups.length ? <p className="text-sm text-muted">{t("noMatch")}</p> : null}
    </div>
  );
}
