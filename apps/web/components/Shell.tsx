"use client";

import clsx from "clsx";
import { ChevronDown, ChevronsLeft, ChevronsRight, LogOut, Menu, Plus, Search, Sparkles, X } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { BusinessSwitcher } from "./BusinessSwitcher";
import { GoTo, type GoToItem } from "./GoTo";
import { LockScreen } from "./LockScreen";
import { StepUpDialog } from "./StepUpDialog";
import { WorkingDateControl } from "./WorkingDate";
import { ThemeSwitch } from "./ThemeSwitch";
import { MobileNav } from "./MobileNav";
import { PhoneTables } from "./PhoneTables";
import { TabStrip } from "./TabStrip";
import { noteVisit } from "./launcher/recent";
import { MENU_LINKS, menuLabelText } from "@/lib/menu";
import { ALL_HREFS, CREATE, SECTIONS } from "@/lib/nav";
import { MODULE_TABS, moduleTitle } from "@/lib/modules-nav";

/** Indian financial year (April to March) for a date, e.g. "2026-27". */
const fiscalYear = (d: Date) => {
  const y = d.getMonth() >= 3 ? d.getFullYear() : d.getFullYear() - 1;
  return `${y}-${String((y + 1) % 100).padStart(2, "0")}`;
};

const OPEN_KEY = "varchasv.nav.open";
const FOLD_KEY = "varchasv.nav.folded";

export interface ShellProps {
  userName: string;
  tenantId: string | null;
  tenants: { tenantId: string; name: string; role: string }[];
  permissions: string[];
  children: React.ReactNode;
}

/**
 * The application frame: a compact light action bar, a persistent dark feature rail, and a light work area.
 * Navigation stays permission-filtered; the rail folds on desktop and the thumb navigation remains on phones.
 */
export function Shell({ userName, tenantId, tenants, permissions, children }: ShellProps) {
  const t = useTranslations();
  const pathname = usePathname();
  const router = useRouter();
  const [drawer, setDrawer] = useState(false);
  const [goTo, setGoTo] = useState(false);
  const [creating, setCreating] = useState(false);
  const [openSections, setOpenSections] = useState<string[]>([]);
  const [folded, setFolded] = useState(false);
  const [today, setToday] = useState<Date | null>(null);
  const createRef = useRef<HTMLDivElement>(null);
  const allowed = (i: { permission?: string }) => !i.permission || permissions.includes(i.permission);

  // Open sections and the folded state are remembered; the date is read on the client so it is the user's own day.
  useEffect(() => {
    setToday(new Date());
    try {
      setOpenSections(JSON.parse(localStorage.getItem(OPEN_KEY) ?? "[]"));
      setFolded(localStorage.getItem(FOLD_KEY) === "1");
    } catch { /* storage unavailable */ }
  }, []);
  const remember = (key: string, value: string) => { try { localStorage.setItem(key, value); } catch { /* storage unavailable */ } };
  const toggle = (title: string) => setOpenSections((prev) => {
    const next = prev.includes(title) ? prev.filter((x) => x !== title) : [...prev, title];
    remember(OPEN_KEY, JSON.stringify(next));
    return next;
  });
  const fold = (v: boolean) => { setFolded(v); remember(FOLD_KEY, v ? "1" : "0"); };

  useEffect(() => {
    if (!creating) return;
    const close = (e: MouseEvent) => { if (!createRef.current?.contains(e.target as Node)) setCreating(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setCreating(false); };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("mousedown", close); document.removeEventListener("keydown", esc); };
  }, [creating]);
  // F2 opens search too (the design's omni-search key), outside text fields.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      const typing = !!el && (el.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName));
      if (e.key === "F2" && !typing && !e.defaultPrevented) { e.preventDefault(); setGoTo(true); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Remember the page for My Menu's "recently opened", once its title is set.
  useEffect(() => {
    const id = setTimeout(() => noteVisit(pathname, document.title.replace(/ · Varchasv.*$/, "").trim()), 600);
    return () => clearTimeout(id);
  }, [pathname]);

  const creatable = CREATE.filter(allowed);

  const goToItems = useMemo<GoToItem[]>(() => [
    ...MENU_LINKS.filter((x) => allowed(x) && !ALL_HREFS.includes(x.href!) && !CREATE.some((c) => c.href === x.href)).map((x) => ({
      href: x.href!, label: menuLabelText(x.label, t), group: t(`menu.h.${x.heading}`), icon: x.icon,
    })),
    ...creatable.map((c) => ({ href: c.href, label: c.label(t), group: t("shell.entries"), icon: c.icon, key: c.key })),
    ...SECTIONS.flatMap((s) => s.items.filter((i) => allowed(i) && !i.phase).map((i) => ({
      href: i.href, label: t(`nav.${i.key}`), group: t(`nav.${s.title}`), icon: i.icon,
    }))),
  // eslint-disable-next-line react-hooks/exhaustive-deps
  ], [permissions, t]);

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.replace("/login");
    router.refresh();
  }

  const columnTitle = (tab: string, column: string) => column === "planned" ? t.has(`mega.col.${tab}.planned`) ? t(`mega.col.${tab}.planned`) : "Coming soon"
    : tab === "crm" ? "Customers and communications" : tab === "projects" ? "Projects and delivery"
      : tab === "accounting" ? column === "books" ? "Books and ledgers" : "Banking and reconciliation"
        : tab === "gst" ? "GST returns and compliance" : t(`mega.col.${tab}.${column}`);
  const activeModule = (tab: typeof MODULE_TABS[number]) => tab.columns.some((column) => column.items.some((item) => {
    if (!item.href) return false;
    const route = item.href.split("?")[0]!;
    return pathname === route || pathname.startsWith(`${route}/`);
  }));

  const sidebar = (inDrawer: boolean) => {
    const narrow = folded && !inDrawer;
    return (
      <nav aria-label={t("shell.menu")} className="flex h-full flex-col">
        <div className={clsx("flex-1 overflow-y-auto py-3", narrow ? "px-2" : "px-2.5")}>
          {!narrow ? <p className="mb-2 px-2.5 text-[0.72rem] font-semibold tracking-[0.1em] text-rail-muted/80 uppercase">{t("mega.modules")}</p> : null}
          {MODULE_TABS.map((tab) => {
            const here = activeModule(tab);
            const open = here || openSections.includes(tab.key);
            if (narrow) return (
              <button key={tab.key} type="button" title={moduleTitle(tab.key)} onClick={() => { fold(false); if (!openSections.includes(tab.key)) toggle(tab.key); }}
                className={clsx("mb-0.5 grid size-10 place-items-center rounded-lg", here ? "bg-rail-active text-rail-text" : "text-rail-muted hover:bg-rail-hover hover:text-rail-text")}>
                <tab.icon className="size-[1.15rem]" aria-hidden /><span className="sr-only">{moduleTitle(tab.key)}</span>
              </button>
            );
            const items = tab.columns.flatMap((column) => column.items.filter(allowed).map((item) => ({ item, column: column.key })));
            if (!items.length) return null;
            return (
              <section key={tab.key} className="mb-1.5">
                <button type="button" onClick={() => toggle(tab.key)} aria-expanded={open}
                  className={clsx("flex w-full items-center gap-2.5 rounded-lg border-l-2 py-2 pr-2 pl-2 text-left text-[0.9rem] transition-colors hover:bg-rail-hover", here ? "border-primary bg-rail-hover font-semibold text-rail-text" : "border-transparent text-rail-text/85")}>
                  <tab.icon className={clsx("size-4 shrink-0", here ? "text-primary" : "text-rail-muted")} aria-hidden />
                  <span className="flex-1 truncate">{moduleTitle(tab.key)}</span>
                  <ChevronDown className={clsx("size-3.5 text-rail-muted transition-transform", open ? "" : "-rotate-90")} aria-hidden />
                </button>
                {open ? <div className="mt-1 mb-2 ml-3 flex flex-col gap-1 border-l border-white/10 pl-2">
                  {tab.columns.map((column) => {
                    const visible = column.items.filter(allowed);
                    if (!visible.length) return null;
                    return <div key={column.key}>
                      <p className="px-2 py-1 text-[0.68rem] font-semibold tracking-wide text-rail-muted/75 uppercase">{columnTitle(tab.key, column.key)}</p>
                      <ul className="flex flex-col gap-px">{visible.map((item) => {
                        const label = menuLabelText(item.label, t);
                        const active = item.href ? pathname === item.href.split("?")[0] : false;
                        const className = clsx("flex items-center gap-2 rounded-md border-l-2 py-1.5 pr-2 pl-2 text-[0.82rem] transition-colors", active ? "border-primary bg-rail-active font-semibold text-rail-text" : item.soon ? "border-transparent text-rail-muted/65" : "border-transparent text-rail-text/85 hover:bg-rail-hover hover:text-rail-text");
                        return <li key={`${item.href ?? "soon"}-${item.label}`}>
                          {item.href && !item.soon ? <Link href={item.href} onClick={() => setDrawer(false)} aria-current={active ? "page" : undefined} className={className}><item.icon className={clsx("size-3.5 shrink-0", active ? "text-primary" : "text-rail-muted")} aria-hidden /><span className="min-w-0 flex-1 truncate">{label}</span></Link>
                            : <span aria-disabled="true" title={`${label} · ${t("menu.soon")}`} className={className}><item.icon className="size-3.5 shrink-0" aria-hidden /><span className="min-w-0 flex-1 truncate">{label}</span><span className="rounded-full border border-white/10 px-1.5 py-0.5 text-[0.58rem] font-bold tracking-wide text-rail-muted/70 uppercase">{t("menu.soon")}</span></span>}
                        </li>;
                      })}</ul>
                    </div>;
                  })}
                </div> : null}
              </section>
            );
          })}
        </div>
        <div className={clsx("flex items-center gap-2 border-t border-white/10 py-2.5", narrow ? "flex-col px-2" : "justify-between px-3")}>
          <ThemeSwitch variant="rail" />
          {inDrawer ? null : (
            <button type="button" onClick={() => fold(!folded)} title={folded ? t("shell.unfold") : t("shell.fold")}
              className="rounded-md p-1.5 text-rail-muted hover:bg-rail-hover hover:text-rail-text">
              {folded ? <ChevronsRight className="size-4" aria-hidden /> : <ChevronsLeft className="size-4" aria-hidden />}
              <span className="sr-only">{folded ? t("shell.unfold") : t("shell.fold")}</span>
            </button>
          )}
        </div>
      </nav>
    );
  };

  const shellButton = "inline-flex h-9 shrink-0 items-center gap-1.5 rounded-md px-2.5 text-[0.9rem] text-muted hover:bg-surface-2 hover:text-text";

  return (
    <div className="min-h-dvh bg-bg text-text">
      <header className="sticky top-0 z-30 flex h-14 items-center gap-2 border-b border-border bg-surface/95 px-3 shadow-raised backdrop-blur-xl sm:gap-3 sm:px-4 print:hidden">
        <button onClick={() => setDrawer(true)} className="rounded-md p-1.5 text-muted hover:bg-surface-2 lg:hidden" aria-label={t("shell.menu")}>
          <Menu className="size-5" />
        </button>
        <Link href="/dashboard" className="flex shrink-0 items-center gap-2.5 pr-1">
          <span aria-hidden className="grid size-8 place-items-center rounded-lg bg-primary text-[1rem] font-bold text-on-primary shadow-raised">V</span>
          <span className="hidden leading-tight sm:block">
            <span className="block text-[0.9286rem] font-bold text-text">{t("brand.full")}</span>
          </span>
        </Link>
        <div className="hidden h-7 w-px bg-border md:block" />
        <div className="min-w-0 max-w-[9.5rem] flex-1 md:w-44 md:max-w-none md:flex-none lg:w-56"><BusinessSwitcher current={tenantId} tenants={tenants} /></div>
        {today ? <span className="hidden shrink-0 rounded-md bg-surface-2 px-2.5 py-1.5 text-[0.82rem] font-semibold text-muted xl:inline">{t("shell.fy", { years: fiscalYear(today) })}</span> : null}
        <button type="button" onClick={() => setGoTo(true)}
          className="ml-auto flex h-10 w-10 shrink-0 items-center justify-center gap-2 rounded-lg border border-border-input bg-surface text-[0.9rem] text-muted shadow-inset hover:border-primary/45 sm:h-9 sm:min-w-0 sm:flex-1 sm:max-w-80 sm:justify-start sm:px-2.5 lg:ml-2 lg:w-[26rem] lg:max-w-none lg:flex-none">
          <Search className="size-4 shrink-0" aria-hidden />
          <span className="sr-only truncate sm:not-sr-only sm:flex-1 sm:text-left">{t("shell.goTo")}</span>
          <span className="hidden shrink-0 gap-1 sm:flex"><kbd>Ctrl K</kbd><kbd>F2</kbd></span>
        </button>
        <div className="flex-1 max-lg:hidden" />
        {creatable.length ? (
          <div ref={createRef} className="relative shrink-0">
            <button type="button" onClick={() => setCreating((c) => !c)} aria-expanded={creating} aria-haspopup="menu"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-primary px-3 text-[0.9rem] font-semibold text-on-primary shadow-raised hover:bg-primary-hover">
              <Plus className="size-4" aria-hidden /><span>{t("shell.create")}</span>
            </button>
            {creating ? (
              <ul role="menu" className="absolute right-0 top-full z-40 mt-1.5 w-72 rounded-lg border border-border-strong bg-surface p-1 text-text shadow-card motion-safe:animate-[rise_120ms_ease-out]">
                {creatable.map((c) => (
                  <li key={c.href} role="none">
                    <Link role="menuitem" href={c.href} onClick={() => setCreating(false)} className="flex items-center gap-3 rounded-md px-2.5 py-2 text-[0.9286rem] hover:bg-surface-2">
                      <c.icon className="size-4 text-muted" aria-hidden />
                      <span className="flex-1">{c.label(t)}</span>
                      {c.key ? <kbd>{c.key}</kbd> : null}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        ) : null}
        <Link href="/assistant" className={clsx(shellButton, "max-sm:hidden")} title={t("nav.assistant")}>
          <Sparkles className="size-4" aria-hidden /><span className="hidden xl:inline">{t("nav.assistant")}</span>
        </Link>
        <Link href="/account" title={t("account.title")} className={clsx(shellButton, "pl-1.5")}>
          <span className="grid size-7 place-items-center rounded-full bg-primary-soft text-[0.8571rem] font-bold text-primary">{userName.charAt(0).toUpperCase()}</span>
          <span className="hidden max-w-36 truncate lg:inline">{userName}</span>
        </Link>
        <StepUpDialog />
        <WorkingDateControl className={clsx(shellButton, "px-2 max-lg:hidden")} />
        <LockScreen className={clsx(shellButton, "px-2 max-lg:hidden")} onSignOut={logout} />
        <button onClick={logout} title={t("auth.logout")} className={clsx(shellButton, "px-2 max-md:hidden")}>
          <LogOut className="size-4" aria-hidden /><span className="sr-only">{t("auth.logout")}</span>
        </button>
      </header>

      <div className="flex min-h-[calc(100dvh-3.5rem)]">

        {drawer ? (
          <div className="fixed inset-0 z-40 lg:hidden">
            <div className="absolute inset-0 bg-[rgb(11_22_38/0.5)]" onClick={() => setDrawer(false)} />
            <aside className="absolute inset-y-0 left-0 flex w-72 max-w-[85vw] flex-col bg-rail text-rail-text shadow-overlay">
              <div className="flex items-center gap-2 border-b border-white/10 p-3">
                <div className="min-w-0 flex-1"><BusinessSwitcher current={tenantId} tenants={tenants} tone="shell" /></div>
                <button onClick={() => setDrawer(false)} className="rounded-md p-1.5 text-rail-muted hover:bg-rail-hover" aria-label={t("common.close")}>
                  <X className="size-5" />
                </button>
              </div>
              <div className="min-h-0 flex-1">{sidebar(true)}</div>
            </aside>
          </div>
        ) : null}

        <aside className={clsx("sticky top-14 hidden h-[calc(100dvh-3.5rem)] shrink-0 self-start flex-col bg-rail text-rail-text print:hidden lg:flex", folded ? "w-[4.25rem]" : "w-[17rem]")}>
          <div className="min-h-0 flex-1 overflow-y-auto">{sidebar(false)}</div>
        </aside>
        <div className="min-w-0 flex-1">
          <div className="sticky top-14 z-20 w-full max-w-full overflow-x-clip border-b border-border bg-surface/90 backdrop-blur-xl lg:hidden print:hidden">
            <Suspense fallback={null}><TabStrip scope={tenantId ?? "default"} /></Suspense>
          </div>
          <div className="sticky top-14 z-20 hidden w-full max-w-full overflow-x-clip border-b border-border bg-surface/90 backdrop-blur-xl print:hidden lg:block">
            <Suspense fallback={null}><TabStrip scope={tenantId ?? "default"} /></Suspense>
          </div>
          <main className="mx-auto w-full max-w-[1680px] min-w-0 px-3 py-4 max-lg:pb-[calc(5rem+env(safe-area-inset-bottom))] sm:px-5 lg:px-6 lg:py-5">{children}</main>
        </div>
        <PhoneTables />
        <MobileNav permissions={permissions} onExit={logout} userName={userName} />
      </div>
      <GoTo items={goToItems} open={goTo} onOpenChange={setGoTo} />
    </div>
  );
}

