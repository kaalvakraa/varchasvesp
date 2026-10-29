"use client";

import clsx from "clsx";
import {
  ChevronDown, Grid2x2Plus, LogOut, Menu, Plus, Search, X,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useMemo, useRef, useState } from "react";
import { intlLocale } from "@varchasv/i18n/locales";
import { BusinessSwitcher } from "./BusinessSwitcher";
import { GoTo, type GoToItem } from "./GoTo";
import { LanguageSwitch } from "./LanguageSwitch";
import { ThemeSwitch } from "./ThemeSwitch";
import { ALL_HREFS, CREATE, SECTIONS, type NavItem } from "@/lib/nav";

/** Indian financial year (April–March) for a date, e.g. "2026-27". */
const fiscalYear = (d: Date) => {
  const y = d.getMonth() >= 3 ? d.getFullYear() : d.getFullYear() - 1;
  return `${y}-${String((y + 1) % 100).padStart(2, "0")}`;
};

const OPEN_KEY = "varchasv.nav.open";

export interface ShellProps {
  userName: string;
  tenantId: string | null;
  tenants: { tenantId: string; name: string; role: string }[];
  permissions: string[];
  children: React.ReactNode;
}

export function Shell({ userName, tenantId, tenants, permissions, children }: ShellProps) {
  const t = useTranslations();
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [drawer, setDrawer] = useState(false);
  const [goTo, setGoTo] = useState(false);
  const [creating, setCreating] = useState(false);
  const [openSections, setOpenSections] = useState<string[]>([]);
  const [today, setToday] = useState<Date | null>(null);
  const createRef = useRef<HTMLDivElement>(null);
  const allowed = (i: { permission?: string }) => !i.permission || permissions.includes(i.permission);
  const business = tenants.find((x) => x.tenantId === tenantId)?.name ?? "";

  // Groups the user opened stay open between visits; the current page's group is always open.
  // The date is read on the client so it is the user's own day.
  useEffect(() => {
    setToday(new Date());
    try { setOpenSections(JSON.parse(localStorage.getItem(OPEN_KEY) ?? "[]")); } catch { /* storage unavailable */ }
  }, []);
  const toggle = (title: string) => setOpenSections((prev) => {
    const next = prev.includes(title) ? prev.filter((x) => x !== title) : [...prev, title];
    try { localStorage.setItem(OPEN_KEY, JSON.stringify(next)); } catch { /* storage unavailable */ }
    return next;
  });

  useEffect(() => {
    if (!creating) return;
    const close = (e: MouseEvent) => { if (!createRef.current?.contains(e.target as Node)) setCreating(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setCreating(false); };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("mousedown", close); document.removeEventListener("keydown", esc); };
  }, [creating]);

  const matches = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const isActive = (href: string) => matches(href) && !ALL_HREFS.some((h) => h.length > href.length && h.startsWith(`${href}/`) && matches(h));
  const creatable = CREATE.filter(allowed);

  const goToItems = useMemo<GoToItem[]>(() => [
    ...creatable.map((c) => ({ href: c.href, label: c.label(t), group: t("shell.entries"), icon: c.icon, key: c.key })),
    ...SECTIONS.flatMap((s) => s.items.filter((i) => allowed(i) && !i.phase).map((i) => ({
      href: i.href, label: t(`nav.${i.key}`), group: s.title ? t(`nav.${s.title}`) : t("shell.screens"), icon: i.icon,
    }))),
  // eslint-disable-next-line react-hooks/exhaustive-deps
  ], [permissions, t]);

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.replace("/login");
    router.refresh();
  }

  const link = (item: NavItem) => {
    const active = isActive(item.href);
    return (
      <li key={item.href}>
        <Link
          href={item.href}
          onClick={() => setDrawer(false)}
          aria-current={active ? "page" : undefined}
          className={clsx(
            "flex items-center gap-2.5 rounded-md px-2.5 py-[0.3125rem] text-[0.875rem]",
            active ? "bg-primary-soft font-medium text-primary" : "text-muted hover:bg-primary-soft hover:text-text",
          )}
        >
          <item.icon className={clsx("size-4 shrink-0", active ? "opacity-100" : "opacity-70")} aria-hidden />
          <span className="truncate">{t(`nav.${item.key}`)}</span>
        </Link>
      </li>
    );
  };

  const sidebar = (
    <nav aria-label={t("shell.menu")} className="flex h-full flex-col gap-4 px-3 pt-4 pb-3">
      <div className="flex items-center gap-2.5 px-1.5">
        <span aria-hidden className="grid size-8 place-items-center rounded-md bg-khata text-[1.05rem] font-semibold text-white">व</span>
        <span className="wordmark text-[1.0625rem] font-semibold tracking-tight">{t("brand.name")}</span>
      </div>
      <BusinessSwitcher current={tenantId} tenants={tenants} />
      <div className="-mx-1 flex flex-1 flex-col gap-1 overflow-y-auto px-1">
        {SECTIONS.map((section, i) => {
          const items = section.items.filter(allowed);
          if (!items.length) return null;
          if (!section.title) return <ul key={i} className="mb-1 flex flex-col gap-px">{items.map(link)}</ul>;
          const title = section.title;
          const here = items.some((it) => isActive(it.href));
          const open = here || openSections.includes(title);
          return (
            <div key={i}>
              <button
                type="button"
                onClick={() => toggle(title)}
                aria-expanded={open}
                className={clsx("flex w-full items-center justify-between rounded-md px-2.5 py-1.5 text-left text-[0.8125rem] font-medium hover:text-text", here ? "text-text" : "text-muted")}
              >
                {t(`nav.${title}`)}
                <ChevronDown className={clsx("size-3.5 opacity-60 transition-transform", open ? "" : "-rotate-90")} aria-hidden />
              </button>
              {open ? <ul className="mb-1.5 flex flex-col gap-px">{items.map(link)}</ul> : null}
            </div>
          );
        })}
      </div>
      <div className="flex flex-col gap-2.5 border-t border-border pt-3">
        <div className="flex items-center justify-between">
          <ThemeSwitch />
          <LanguageSwitch signedIn />
        </div>
        <div className="flex items-center gap-2 px-1">
          <Link href="/account" title={t("account.title")} className="flex min-w-0 flex-1 items-center gap-2.5 rounded-md py-1 hover:text-primary">
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-surface-2 text-sm font-semibold">{userName.charAt(0).toUpperCase()}</span>
            <span className="flex-1 truncate text-sm">{userName}</span>
          </Link>
          <button onClick={logout} title={t("auth.logout")} className="rounded-md p-1.5 text-muted hover:bg-surface-2 hover:text-text">
            <LogOut className="size-4" aria-hidden />
            <span className="sr-only">{t("auth.logout")}</span>
          </button>
        </div>
      </div>
    </nav>
  );

  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[264px_minmax(0,1fr)]">
      <aside className="cover margin-rule sticky top-0 hidden h-dvh lg:block print:hidden">{sidebar}</aside>

      {drawer ? (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-[rgb(10_13_27/0.5)]" onClick={() => setDrawer(false)} />
          <aside className="cover margin-rule absolute inset-y-0 left-0 w-72 max-w-[85vw]">
            <button onClick={() => setDrawer(false)} className="absolute top-4 right-3 z-10 rounded-md p-1.5 text-muted hover:bg-surface-2" aria-label={t("common.close")}>
              <X className="size-5" />
            </button>
            {sidebar}
          </aside>
        </div>
      ) : null}

      <div className="flex min-w-0 flex-col">
        <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-border bg-bg/90 px-4 backdrop-blur sm:px-8 print:hidden">
          <button onClick={() => setDrawer(true)} className="-ml-1.5 rounded-md p-1.5 hover:bg-surface-2 lg:hidden" aria-label={t("shell.menu")}>
            <Menu className="size-5" />
          </button>
          <span className="min-w-0 truncate font-semibold lg:hidden">{business}</span>
          <button
            type="button"
            onClick={() => setGoTo(true)}
            className="ml-auto flex h-9 shrink-0 items-center gap-2.5 rounded-lg border border-border bg-surface px-2.5 text-sm text-muted hover:border-primary/40 hover:text-text sm:w-72 sm:px-3 lg:ml-0 lg:w-80"
          >
            <Search className="size-4 shrink-0" aria-hidden />
            <span className="sr-only sm:not-sr-only sm:flex-1 sm:text-left">{t("shell.goTo")}</span>
            <kbd className="hidden rounded border border-border px-1.5 text-xs sm:inline">Ctrl K</kbd>
          </button>
          <Link href="/launcher" title={t("nav.allActions")} className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-muted hover:border-primary/40 hover:text-text">
            <Grid2x2Plus className="size-4" aria-hidden /><span className="sr-only">{t("nav.allActions")}</span>
          </Link>
          {today ? (
            <div className="ml-auto hidden items-center gap-2 text-sm md:flex">
              <span>{new Intl.DateTimeFormat(intlLocale(locale), { weekday: "short", day: "numeric", month: "short" }).format(today)}</span>
              <span className="rounded-md bg-surface-2 px-1.5 py-0.5 text-xs text-muted">{t("shell.fy", { years: fiscalYear(today) })}</span>
            </div>
          ) : <div className="ml-auto hidden md:block" />}
          {creatable.length ? (
            <div ref={createRef} className="relative shrink-0">
              <button
                type="button"
                onClick={() => setCreating((c) => !c)}
                aria-expanded={creating}
                aria-haspopup="menu"
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-primary px-3 text-sm font-medium text-on-primary hover:bg-primary-hover sm:px-3.5"
              >
                <Plus className="size-4" aria-hidden /><span>{t("shell.create")}</span>
              </button>
              {creating ? (
                <ul role="menu" className="absolute right-0 top-full z-40 mt-1.5 w-64 rounded-xl border border-border bg-surface p-1.5 shadow-card motion-safe:animate-[rise_120ms_ease-out]">
                  {creatable.map((c) => (
                    <li key={c.href} role="none">
                      <Link role="menuitem" href={c.href} onClick={() => setCreating(false)} className="flex items-center gap-3 rounded-lg px-2.5 py-2 text-sm hover:bg-surface-2">
                        <c.icon className="size-4 text-muted" aria-hidden />
                        <span className="flex-1">{c.label(t)}</span>
                        {c.key ? <kbd className="rounded border border-border px-1.5 text-xs text-muted">{c.key}</kbd> : null}
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          ) : null}
        </header>
        <main className="mx-auto w-full max-w-[1360px] px-4 py-7 sm:px-8 sm:py-9">{children}</main>
      </div>
      <GoTo items={goToItems} open={goTo} onOpenChange={setGoTo} />
    </div>
  );
}
