"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { useEffect, useMemo, useRef, useState } from "react";
import { BINDINGS } from "@/lib/shortcuts/catalog";
import { formatCombo } from "@/lib/shortcuts/keys";
import { effectiveKeys, type BindingDef } from "@/lib/shortcuts/registry";
import { shortcutStore, useOverlay, usePlatform, useShortcut } from "./ShortcutProvider";

interface Section { key: "here" | "everywhere" | "elsewhere"; rows: BindingDef[] }

/**
 * The help list: ? (when you are not typing) or Ctrl+/ opens it. It shows the keys that work on the screen you are on first,
 * then the ones that work everywhere, then the rest; everything is generated from the catalogue, so it cannot disagree with
 * what the keys do. Type to filter, Esc closes it. It is a dialog like Go To and traps the keys behind it while it is open.
 */
export function ShortcutHelp() {
  const t = useTranslations("shortcuts");
  const platform = usePlatform();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<Set<string>>(new Set());
  const input = useRef<HTMLInputElement>(null);

  useShortcut("global.help", () => setOpen((o) => !o));
  useOverlay(open, () => setOpen(false), true);
  useEffect(() => {
    if (!open) return;
    setQuery("");
    setActive(shortcutStore.activeIds());
    requestAnimationFrame(() => input.current?.focus());
  }, [open]);

  const sections = useMemo<Section[]>(() => {
    const q = query.trim().toLowerCase();
    const keysOf = (d: BindingDef) => effectiveKeys(d, shortcutStore.overrides).map((c) => formatCombo(c, platform));
    const match = (d: BindingDef) => !q || `${d.label} ${d.group} ${d.description ?? ""} ${keysOf(d).join(" ")}`.toLowerCase().includes(q);
    const all = BINDINGS.filter(match);
    const here = all.filter((d) => !d.widget && d.scope !== "global" && active.has(d.id));
    const hereIds = new Set(here.map((d) => d.id));
    const everywhere = all.filter((d) => d.scope === "global" && !d.widget);
    const elsewhere = all.filter((d) => !hereIds.has(d.id) && d.scope !== "global");
    return ([{ key: "here", rows: here }, { key: "everywhere", rows: everywhere }, { key: "elsewhere", rows: elsewhere }] as Section[]).filter((s) => s.rows.length);
  }, [query, active, platform, open]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-[rgb(10_13_27/0.45)] px-4 pt-[8vh]" onMouseDown={() => setOpen(false)}>
      <div role="dialog" aria-modal="true" aria-label={t("help.title")} onMouseDown={(e) => e.stopPropagation()}
        className="flex max-h-[80vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-card motion-safe:animate-[rise_160ms_ease-out]">
        <div className="flex items-center gap-3 border-b border-border px-4">
          <input ref={input} value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t("help.search")} aria-label={t("help.search")} type="search"
            className="h-13 flex-1 bg-transparent text-base outline-none placeholder:text-muted" />
          <kbd className="rounded border border-border px-1.5 text-xs text-muted">Esc</kbd>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto p-2" tabIndex={0} aria-label={t("help.title")}>
          {sections.length ? sections.map((s) => (
            <section key={s.key} className="mb-3">
              <h2 className="px-3 pt-2 pb-1 text-xs font-semibold text-muted">{t(`help.${s.key}`)}</h2>
              <ul>
                {s.rows.map((d) => (
                  <li key={d.id} className="flex items-start justify-between gap-3 rounded-lg px-3 py-2 hover:bg-surface-2">
                    <span className="min-w-0">
                      <span className="block text-[15px] leading-[22px]">{d.label}</span>
                      <span className="block text-[13px] leading-[18px] text-muted">{d.group}{d.description ? ` · ${d.description}` : ""}</span>
                    </span>
                    <span className="flex shrink-0 flex-wrap justify-end gap-1">
                      {effectiveKeys(d, shortcutStore.overrides).map((c) => <kbd key={c}>{formatCombo(c, platform)}</kbd>)}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          )) : <p className="px-3 py-6 text-sm text-muted">{t("help.none")}</p>}
        </div>
        <div className="border-t border-border px-4 py-2.5 text-sm">
          <Link href="/settings/shortcuts" onClick={() => setOpen(false)} className="font-medium text-primary hover:underline">{t("help.change")}</Link>
        </div>
      </div>
    </div>
  );
}
