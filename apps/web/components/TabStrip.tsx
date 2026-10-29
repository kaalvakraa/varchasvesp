"use client";

import clsx from "clsx";
import { Home, X } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

interface Tab { href: string; title: string }
const KEY = "varchasv.tabs";
const HOME = "/my-menu";
const MAX = 14;

const read = (): Tab[] => { try { return JSON.parse(localStorage.getItem(KEY) ?? "[]") as Tab[]; } catch { return []; } };
const write = (tabs: Tab[]) => { try { localStorage.setItem(KEY, JSON.stringify(tabs)); } catch { /* storage unavailable */ } };

/**
 * Open screens as browser-style tabs under the menu: every screen opened becomes a tab (Home stays
 * first), a click goes back to it, the cross closes it. Tabs are remembered on this device.
 */
export function TabStrip() {
  const t = useTranslations();
  const pathname = usePathname();
  const search = useSearchParams();
  const router = useRouter();
  const [tabs, setTabs] = useState<Tab[]>([]);
  const strip = useRef<HTMLDivElement>(null);
  const here = `${pathname}${search.toString() ? `?${search.toString()}` : ""}`;

  useEffect(() => { setTabs(read()); }, []);
  // The page now showing joins the strip once it has its title (a tab per screen, not per filter).
  useEffect(() => {
    if (pathname === HOME) return;
    const id = setTimeout(() => {
      const title = document.title.replace(/ · Varchasv.*$/, "").trim() || pathname;
      setTabs((prev) => {
        const i = prev.findIndex((x) => x.href.split("?")[0] === pathname);
        const next = i >= 0 ? prev.map((x, j) => (j === i ? { href: here, title } : x)) : [...prev, { href: here, title }].slice(-MAX);
        write(next);
        return next;
      });
    }, 500);
    return () => clearTimeout(id);
  }, [pathname, here]);

  // Keep the screen now showing in view when the strip is wider than the window.
  useEffect(() => { strip.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: "nearest", inline: "nearest" }); }, [tabs, pathname]);

  const close = (href: string) => {
    const i = tabs.findIndex((x) => x.href === href);
    const next = tabs.filter((x) => x.href !== href);
    setTabs(next);
    write(next);
    if (href.split("?")[0] === pathname) router.push(next[Math.min(i, next.length - 1)]?.href ?? HOME);
  };
  const active = (href: string) => href.split("?")[0] === pathname;

  return (
    <div ref={strip} className="flex items-end gap-0.5 overflow-x-auto border-b border-border-strong bg-surface-2 px-2 pt-1.5 print:hidden" role="tablist" aria-label={t("menu.openScreens")}>
      <Link href={HOME} role="tab" aria-selected={pathname === HOME}
        className={clsx("flex shrink-0 items-center gap-1.5 rounded-t-md border border-b-0 px-3 py-1.5 text-[0.9286rem] font-semibold", pathname === HOME ? "border-border-strong bg-bg text-text" : "border-transparent text-muted hover:bg-surface hover:text-text")}>
        <Home className="size-4 text-[#ea580c]" aria-hidden />{t("menu.home")}
      </Link>
      {tabs.map((x) => (
        <div key={x.href} role="tab" aria-selected={active(x.href)}
          className={clsx("group flex max-w-60 shrink-0 items-center gap-1 rounded-t-md border border-b-0 pr-1 pl-3 text-[0.9286rem]", active(x.href) ? "border-border-strong bg-bg font-semibold text-text" : "border-transparent text-muted hover:bg-surface hover:text-text")}>
          <Link href={x.href} className="truncate py-1.5" title={x.title}>{x.title}</Link>
          <button type="button" onClick={() => close(x.href)} className="rounded p-0.5 text-faint hover:bg-surface-2 hover:text-danger" title={t("common.close")}>
            <X className="size-3.5" aria-hidden /><span className="sr-only">{t("common.close")}</span>
          </button>
        </div>
      ))}
    </div>
  );
}
