"use client";

import clsx from "clsx";
import {
  ArrowDownToLine, ArrowLeftRight, ArrowUpFromLine, Banknote, BarChart3, BookOpen, Boxes, Building2, CalendarCheck, CalendarClock, CalendarClock as Scheduled, CalendarRange, ChevronDown, ClipboardList, Contact, CreditCard, Factory, FileBadge, Handshake, FileCheck2, FileClock, FileText, Filter, FolderKanban, Gift, HandCoins, Hash, Hourglass, Images, IndianRupee, Landmark, Layers, LayoutDashboard, ListTree, LogOut, Menu, MessageSquareText, Monitor, NotebookPen, Package, PackageCheck, Percent, PhoneCall, Plane, Plus, Receipt, ReceiptText, Repeat, Ruler, Scale, Scissors, ScrollText, Search, Send, Settings2, ShieldAlert, Shirt, ShoppingCart, Sparkles, Store, Table2, Tags, Target, TicketPercent, Timer, TrendingDown, TrendingUp, Truck, Undo2, Upload, UserCog, Users, Wallet, Warehouse, X,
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

interface NavItem {
  href: string;
  key: string;
  icon: typeof LayoutDashboard;
  phase?: number; // not built yet: shown disabled with "coming in phase N"
  permission?: string;
}

const SECTIONS: { title?: string; items: NavItem[] }[] = [
  { items: [{ href: "/dashboard", key: "dashboard", icon: LayoutDashboard }, { href: "/insights", key: "insights", icon: BarChart3, permission: "reports.view" }, { href: "/assistant", key: "assistant", icon: Sparkles }] },
  {
    title: "crm",
    items: [
      { href: "/crm/leads", key: "leads", icon: Contact, permission: "crm.view" },
      { href: "/crm/activities", key: "followUps", icon: PhoneCall, permission: "crm.view" },
      { href: "/crm/messages", key: "messageLog", icon: Send, permission: "crm.view" },
    ],
  },
  {
    title: "sales",
    items: [
      { href: "/sales/invoices", key: "salesInvoices", icon: Receipt, permission: "sales.view" },
      { href: "/sales/quotations", key: "quotations", icon: FileText, permission: "sales.view" },
      { href: "/sales/proformas", key: "proformas", icon: FileBadge, permission: "sales.view" },
      { href: "/sales/orders", key: "salesOrders", icon: ClipboardList, permission: "sales.view" },
      { href: "/sales/deliveries", key: "deliveryNotes", icon: Truck, permission: "sales.view" },
      { href: "/sales/approvals", key: "approvals", icon: Hourglass, permission: "sales.view" },
      { href: "/sales/consignment", key: "consignment", icon: Store, permission: "sales.view" },
      { href: "/sales/credit-notes", key: "creditNotes", icon: Undo2, permission: "sales.view" },
      { href: "/sales/price-lists", key: "priceLists", icon: Tags, permission: "sales.view" },
      { href: "/sales/commission", key: "agents", icon: Handshake, permission: "sales.view" },
      { href: "/sales/targets", key: "targets", icon: Target, permission: "sales.view" },
    ],
  },
  {
    title: "purchase",
    items: [
      { href: "/purchase/orders", key: "purchaseOrders", icon: ClipboardList, permission: "purchase.view" },
      { href: "/purchase/receipts", key: "goodsReceipts", icon: PackageCheck, permission: "purchase.view" },
      { href: "/purchase/bills", key: "purchaseBills", icon: ShoppingCart, permission: "purchase.view" },
      { href: "/purchase/returns", key: "purchaseReturns", icon: Undo2, permission: "purchase.view" },
    ],
  },
  {
    title: "inventory",
    items: [
      { href: "/inventory/stock", key: "stock", icon: Warehouse, permission: "inventory.view" },
      { href: "/inventory/styles", key: "styles", icon: Shirt, permission: "inventory.view" },
      { href: "/inventory/catalogue", key: "catalogue", icon: Images, permission: "inventory.view" },
      { href: "/inventory/labels", key: "labels", icon: Tags, permission: "inventory.view" },
      { href: "/inventory/items", key: "items", icon: Package, permission: "inventory.view" },
      { href: "/inventory/journals", key: "stockJournals", icon: ArrowLeftRight, permission: "inventory.view" },
    ],
  },
  {
    title: "manufacturing",
    items: [
      { href: "/manufacturing/boms", key: "boms", icon: Layers, permission: "inventory.view" },
      { href: "/manufacturing/orders", key: "production", icon: Factory, permission: "inventory.view" },
      { href: "/manufacturing/mrp", key: "mrp", icon: CalendarClock, permission: "inventory.view" },
      { href: "/manufacturing/job-work", key: "jobWork", icon: Send, permission: "inventory.view" },
    ],
  },
  {
    title: "pos",
    items: [
      { href: "/pos/billing", key: "posBilling", icon: Store, permission: "sales.create" },
      { href: "/pos/bills", key: "posBills", icon: ScrollText, permission: "sales.view" },
      { href: "/pos/returns", key: "posReturns", icon: Undo2, permission: "sales.view" },
      { href: "/pos/alterations", key: "alterations", icon: Scissors, permission: "sales.view" },
      { href: "/pos/tailoring", key: "tailoring", icon: Ruler, permission: "sales.view" },
      { href: "/pos/schemes", key: "schemes", icon: TicketPercent, permission: "sales.view" },
      { href: "/pos/vouchers", key: "vouchers", icon: Gift, permission: "sales.view" },
    ],
  },
  {
    title: "banking",
    items: [
      { href: "/banking", key: "bankAccounts", icon: Banknote, permission: "banking.view" },
      { href: "/banking/settlements", key: "settlements", icon: CreditCard, permission: "banking.view" },
      { href: "/banking/rules", key: "bankRules", icon: Filter, permission: "banking.view" },
    ],
  },
  {
    title: "assets",
    items: [
      { href: "/assets", key: "assetRegister", icon: Monitor, permission: "assets.view" },
      { href: "/assets/depreciation", key: "depreciation", icon: TrendingDown, permission: "assets.view" },
      { href: "/assets/income-tax", key: "itDepreciation", icon: Percent, permission: "assets.view" },
    ],
  },
  {
    title: "expenses",
    items: [{ href: "/expenses", key: "expenseClaims", icon: ReceiptText, permission: "expenses.view" }],
  },
  {
    title: "projects",
    items: [
      { href: "/projects", key: "projectList", icon: FolderKanban, permission: "projects.view" },
      { href: "/projects/timesheets", key: "timesheets", icon: Timer, permission: "projects.view" },
    ],
  },
  {
    title: "accounts",
    items: [
      { href: "/accounts/vouchers", key: "vouchers", icon: BookOpen, permission: "accounts.view" },
      { href: "/accounts/chart", key: "chart", icon: ListTree, permission: "accounts.view" },
      { href: "/gst/returns", key: "gstReturns", icon: Landmark, permission: "gst.view" },
    ],
  },
  {
    title: "reports",
    items: [
      { href: "/reports/sales-register", key: "salesRegister", icon: ReceiptText, permission: "reports.view" },
      { href: "/reports/colour-size", key: "colourSize", icon: Shirt, permission: "reports.view" },
      { href: "/reports/stock-ageing", key: "stockAgeing", icon: Hourglass, permission: "reports.view" },
      { href: "/reports/receivables", key: "receivables", icon: HandCoins, permission: "reports.view" },
      { href: "/reports/interest", key: "interest", icon: Percent, permission: "reports.view" },
      { href: "/reports/payables", key: "payables", icon: Wallet, permission: "reports.view" },
      { href: "/reports/trial-balance", key: "trialBalance", icon: Scale, permission: "reports.view" },
      { href: "/reports/profit-loss", key: "profitLoss", icon: TrendingUp, permission: "reports.view" },
      { href: "/reports/balance-sheet", key: "balanceSheet", icon: BarChart3, permission: "reports.view" },
      { href: "/reports/builder", key: "reportBuilder", icon: Table2 },
      { href: "/reports/saved", key: "savedReports", icon: Scheduled, permission: "reports.view" },
      { href: "/reports/checks", key: "checks", icon: ShieldAlert, permission: "reports.view" },
    ],
  },
  {
    title: "hr",
    items: [
      { href: "/hr/employees", key: "employees", icon: Users, permission: "hr.view" },
      { href: "/hr/attendance", key: "attendance", icon: CalendarCheck, permission: "hr.view" },
      { href: "/hr/leave", key: "leave", icon: Plane, permission: "hr.view" },
      { href: "/hr/payroll", key: "payroll", icon: IndianRupee, permission: "payroll.view" },
      { href: "/hr/statutory", key: "statutory", icon: Landmark, permission: "payroll.view" },
    ],
  },
  {
    title: "settings",
    items: [
      { href: "/settings/company", key: "company", icon: Building2, permission: "company.view" },
      { href: "/settings/team", key: "team", icon: UserCog, permission: "users.view" },
      { href: "/settings/financial-years", key: "financialYears", icon: CalendarRange, permission: "company.view" },
      { href: "/settings/gst", key: "gstSettings", icon: FileCheck2, permission: "gst.view" },
      { href: "/settings/inventory", key: "inventory", icon: Boxes, permission: "inventory.view" },
      { href: "/settings/payroll", key: "payrollSettings", icon: IndianRupee, permission: "payroll.view" },
      { href: "/settings/pos", key: "posSettings", icon: Settings2, permission: "sales.view" },
      { href: "/settings/expenses", key: "expenseCategories", icon: Tags, permission: "expenses.view" },
      { href: "/crm/templates", key: "messageTemplates", icon: MessageSquareText, permission: "crm.view" },
      { href: "/settings/import", key: "import", icon: Upload, permission: "accounts.create" },
      { href: "/settings/number-series", key: "numberSeries", icon: Hash, permission: "settings.view" },
      { href: "/settings/audit-log", key: "auditLog", icon: FileClock, permission: "settings.view" },
    ],
  },
];

const ALL_HREFS = SECTIONS.flatMap((s) => s.items.map((i) => i.href));

/** Starting an entry, with Tally's function keys. */
const CREATE: { href: string; key: string; label: (t: ReturnType<typeof useTranslations>) => string; icon: typeof Plus; permission: string }[] = [
  { href: "/sales/invoices/new", key: "F8", label: (t) => t("sales.invoices.new"), icon: Receipt, permission: "sales.create" },
  { href: "/purchase/bills/new", key: "F9", label: (t) => t("purchase.bills.new"), icon: ShoppingCart, permission: "purchase.create" },
  { href: "/accounts/vouchers/new?type=receipt", key: "F6", label: (t) => t("shell.newVoucher", { type: t("vouchers.types.receipt") }), icon: ArrowDownToLine, permission: "accounts.create" },
  { href: "/accounts/vouchers/new?type=payment", key: "F5", label: (t) => t("shell.newVoucher", { type: t("vouchers.types.payment") }), icon: ArrowUpFromLine, permission: "accounts.create" },
  { href: "/accounts/vouchers/new?type=contra", key: "F4", label: (t) => t("shell.newVoucher", { type: t("vouchers.types.contra") }), icon: Repeat, permission: "accounts.create" },
  { href: "/accounts/vouchers/new?type=journal", key: "F7", label: (t) => t("shell.newVoucher", { type: t("vouchers.types.journal") }), icon: NotebookPen, permission: "accounts.create" },
];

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
                        <kbd className="rounded border border-border px-1.5 text-xs text-muted">{c.key}</kbd>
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
