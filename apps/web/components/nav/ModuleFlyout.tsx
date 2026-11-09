"use client";

import clsx from "clsx";
import { Search, Star, X } from "lucide-react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useEffect, useMemo, useRef, useState } from "react";
import { menuLabelText } from "@/lib/menu";
import { groupTitleKey, hintKey, moduleTitle, tidyLabel, type ModTab } from "@/lib/modules-nav";
import type { usePins } from "./usePins";

/** Groups longer than this show their first few entries and a "Show all" button, until the person searches. */
const LONG = 8;
const SHORT = 6;
const FOCUSABLE = "a[href], button:not([disabled]), input";

/**
 * The panel a section opens: its own search, a "Create new" grid with the real shortcut keys, and its screens in named
 * groups. It overlays the page, closes on Esc or an outside click, and keeps keyboard focus inside while it is open.
 * Entries the person may not use are left out. The star pins a screen to Home (shared with My Menu).
 */
export function ModuleFlyout({ tab, pathname, permissions, pins, onClose, onSearchEverywhere, onOpenReports, focusGroup }: {
  tab: ModTab; pathname: string; permissions: string[]; pins: ReturnType<typeof usePins>; onClose: () => void; onSearchEverywhere: () => void; onOpenReports: () => void; focusGroup?: string | undefined;
}) {
  const t = useTranslations();
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const search = useRef<HTMLInputElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const allowed = (p?: string) => !p || permissions.includes(p);
  const title = moduleTitle(tab.key);
  const text = (label: string) => tidyLabel(menuLabelText(label, t));
  const heading = (column: string) => t.has(groupTitleKey(tab.key, column)) ? t(groupTitleKey(tab.key, column)) : column.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/^./, (x) => x.toUpperCase());

  useEffect(() => { search.current?.focus({ preventScroll: true }); }, []);
  useEffect(() => {
    if (!focusGroup) return;
    panel.current?.querySelector(`[data-group="${focusGroup}"]`)?.scrollIntoView({ block: "start" });
  }, [focusGroup]);

  const q = query.trim().toLowerCase();
  const create = useMemo(() => tab.create.filter((c) => allowed(c.permission)).map((c) => ({ ...c, text: t(c.label) })).filter((c) => !q || c.text.toLowerCase().includes(q)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [tab, q, permissions, t]);
  const groups = useMemo(() => tab.columns.map((column) => ({
    key: column.key,
    items: column.items.filter((i) => allowed(i.permission)).map((i) => ({ ...i, text: text(i.label) })).filter((i) => !q || i.text.toLowerCase().includes(q)),
  })).filter((g) => g.items.length),
  // eslint-disable-next-line react-hooks/exhaustive-deps
  [tab, q, permissions, t]);
  const nothing = !create.length && !groups.length;
  const hasReports = tab.key !== "reports" && tab.key !== "workspace" && tab.key !== "utilities" && tab.key !== "crm" && tab.key !== "masters" && tab.key !== "admin";

  /** Arrow keys walk the entries in reading order; Tab stays inside the panel. */
  function onKeyDown(e: React.KeyboardEvent) {
    const root = panel.current;
    if (!root) return;
    const nodes = [...root.querySelectorAll<HTMLElement>(FOCUSABLE)].filter((el) => !el.hasAttribute("data-skip"));
    const i = nodes.indexOf(document.activeElement as HTMLElement);
    if (e.key === "Tab" && nodes.length) {
      if (e.shiftKey && (i <= 0)) { e.preventDefault(); nodes[nodes.length - 1]!.focus(); }
      else if (!e.shiftKey && i === nodes.length - 1) { e.preventDefault(); nodes[0]!.focus(); }
    } else if ((e.key === "ArrowDown" || e.key === "ArrowUp") && nodes.length) {
      const entries = nodes.filter((el) => el.hasAttribute("data-entry"));
      const here = entries.indexOf(document.activeElement as HTMLElement);
      if (here < 0 && e.key === "ArrowDown") { e.preventDefault(); entries[0]?.focus(); return; }
      if (here < 0) return;
      e.preventDefault();
      if (e.key === "ArrowUp" && here === 0) search.current?.focus();
      else entries[Math.min(entries.length - 1, Math.max(0, here + (e.key === "ArrowDown" ? 1 : -1)))]?.focus();
    }
  }

  const pinStar = (href: string, label: string) => {
    const pinned = pins.isPinned(href);
    return (
      <button type="button" data-skip disabled={!pins.ready} onClick={() => void pins.toggle(href)} aria-pressed={pinned} aria-label={t(pinned ? "navmenu.unpin" : "navmenu.pin", { label })} title={t(pinned ? "navmenu.unpin" : "navmenu.pin", { label })}
        className={clsx("absolute top-1/2 right-1 grid size-7 -translate-y-1/2 place-items-center rounded-md text-faint hover:bg-surface-2 hover:text-text focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-primary pointer-coarse:size-9",
          pinned ? "text-accent opacity-100" : "[@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-focus-within/row:opacity-100 [@media(hover:hover)]:group-hover/row:opacity-100")}>
        <Star className="size-3.5" fill={pinned ? "currentColor" : "none"} aria-hidden />
      </button>
    );
  };

  return (
    <>
      <button type="button" tabIndex={-1} aria-hidden onClick={onClose} className="fixed top-14 right-0 bottom-0 left-[5.5rem] z-30 cursor-default bg-[rgb(11_22_38/0.22)] print:hidden" />
      <div ref={panel} role="dialog" aria-label={t("navmenu.panel", { module: title })} onKeyDown={onKeyDown}
        style={{ "--tone": `var(--mod-${tab.key})` } as React.CSSProperties}
        className="fixed top-14 bottom-0 left-[5.5rem] z-40 flex w-[min(46rem,calc(100vw-5.5rem))] flex-col border-r border-border bg-surface text-text shadow-overlay motion-safe:animate-[rise_140ms_ease-out] print:hidden">
        <div className="flex items-center gap-3 border-b border-border px-4 py-3">
          <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-lg text-[var(--tone)]" style={{ background: "color-mix(in srgb, var(--tone) 14%, transparent)" }}>
            <tab.icon className="size-[1.15rem]" strokeWidth={1.75} />
          </span>
          <div className="min-w-0 flex-1">
            <h2 className="truncate text-[1.0714rem] leading-tight font-semibold">{title}</h2>
            <p className="truncate text-[0.8571rem] text-muted">{t(hintKey(tab.key))}</p>
          </div>
          <button type="button" onClick={onClose} aria-label={t("navmenu.close")} className="grid size-9 place-items-center rounded-md text-muted hover:bg-surface-2 hover:text-text focus-visible:outline-2 focus-visible:outline-primary">
            <X className="size-4" aria-hidden />
          </button>
        </div>

        <div className="px-4 pt-3">
          <label className="flex h-10 items-center gap-2 rounded-lg border border-border-input bg-surface-3 px-3 text-[0.9286rem] focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/25">
            <Search className="size-4 shrink-0 text-muted" aria-hidden />
            <span className="sr-only">{t("navmenu.find", { module: title })}</span>
            <input ref={search} value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t("navmenu.find", { module: title })} autoComplete="off" spellCheck={false}
              onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); panel.current?.querySelector<HTMLElement>("[data-entry]")?.click(); } }}
              className="min-w-0 flex-1 bg-transparent text-text outline-none placeholder:text-faint" />
            <kbd>{t("navmenu.esc")}</kbd>
          </label>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-4 pt-4 pb-4">
          {create.length ? (
            <section aria-labelledby="navmenu-create">
              <h3 id="navmenu-create" className="mb-2 text-[0.8571rem] font-semibold text-muted">{t("navmenu.createNew")}</h3>
              <ul className="grid gap-2 sm:grid-cols-2">
                {create.map((c) => (
                  <li key={c.href}>
                    <Link href={c.href} data-entry onClick={onClose}
                      className="flex min-h-10 items-center gap-2.5 rounded-lg border border-border bg-surface px-3 text-[0.9286rem] hover:border-border-strong hover:bg-surface-2 focus-visible:outline-2 focus-visible:outline-primary pointer-coarse:min-h-12">
                      <c.icon className="size-4 shrink-0 text-[var(--tone)]" aria-hidden />
                      <span className="min-w-0 flex-1 truncate">{c.text}</span>
                      {c.key ? <kbd>{c.key}</kbd> : null}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          <div className={clsx("gap-x-8 sm:columns-2", create.length ? "mt-5" : "")}>
            {groups.map((g) => {
              const open = !!q || !!expanded[g.key] || g.items.length <= LONG;
              const shown = open ? g.items : g.items.slice(0, SHORT);
              return (
                <section key={g.key} data-group={g.key} aria-label={heading(g.key)} className="mb-5 break-inside-avoid">
                  <h3 className="mb-1 px-2 text-[0.8571rem] font-semibold text-muted">{heading(g.key)}</h3>
                  <ul>
                    {shown.map((item) => {
                      const route = (item.href ?? "").split("?")[0]!;
                      const current = pathname === route || pathname.startsWith(`${route}/`);
                      return (
                        <li key={item.href} className="group/row relative">
                          <Link href={item.href!} data-entry onClick={onClose} aria-current={current ? "page" : undefined}
                            className={clsx("flex min-h-9 items-center rounded-md py-1.5 pr-10 pl-2 text-[0.9286rem] leading-5 focus-visible:outline-2 focus-visible:outline-primary pointer-coarse:min-h-11",
                              current ? "bg-primary-soft font-medium text-primary" : "text-text hover:bg-surface-2")}>
                            <span className="min-w-0 flex-1">{item.text}</span>
                          </Link>
                          {pinStar(item.href!, item.text)}
                        </li>
                      );
                    })}
                  </ul>
                  {!open ? (
                    <button type="button" onClick={() => setExpanded((x) => ({ ...x, [g.key]: true }))} className="mt-0.5 rounded-md px-2 py-1.5 text-[0.8571rem] font-medium text-primary hover:bg-primary-soft focus-visible:outline-2 focus-visible:outline-primary">
                      {t("navmenu.showAll", { count: g.items.length })}
                    </button>
                  ) : null}
                </section>
              );
            })}
          </div>

          {nothing ? (
            <div className="py-10 text-center text-[0.9286rem]">
              <p className="text-muted">{t("navmenu.noMatch", { module: title, query })}</p>
              <button type="button" onClick={() => { onClose(); onSearchEverywhere(); }} className="mt-3 inline-flex h-9 items-center rounded-lg border border-border-input px-3 font-medium hover:bg-surface-2 focus-visible:outline-2 focus-visible:outline-primary">{t("navmenu.searchEverywhere")}</button>
            </div>
          ) : null}
          {pins.failed ? <p role="alert" className="mt-2 text-[0.8571rem] text-danger">{t("navmenu.pinFailed")}</p> : null}
        </div>

        <div className="flex items-center gap-3 border-t border-border bg-surface-3 px-4 py-2 text-[0.8571rem] text-muted">
          <span className="min-w-0 flex-1 truncate">{t("navmenu.pinHint")}</span>
          {tab.key === "reports" || tab.key === "utilities" ? <Link href={`/${tab.key}`} onClick={onClose} className="shrink-0 rounded-md px-2 py-1 font-medium text-primary hover:bg-primary-soft focus-visible:outline-2 focus-visible:outline-primary">{t("navmenu.openPage")}</Link> : null}
          {hasReports ? <button type="button" onClick={onOpenReports} className="shrink-0 rounded-md px-2 py-1 font-medium text-primary hover:bg-primary-soft focus-visible:outline-2 focus-visible:outline-primary">{t("navmenu.seeReports")}</button> : null}
        </div>
      </div>
    </>
  );
}
