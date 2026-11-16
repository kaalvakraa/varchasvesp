import {
  AlertTriangle, ArrowDownLeft, ArrowUpRight, CalendarRange, CheckCircle2, Circle, Info, Landmark, Package, PiggyBank, Sparkles, Target, TrendingUp,
} from "lucide-react";
import Link from "next/link";
import { getFormatter, getTranslations } from "next-intl/server";
import { HomeShortcuts } from "@/components/launcher/HomeShortcuts";
import { WorkQueue, type WorkQueueData } from "@/components/WorkQueue";
import { GstCalculator } from "@/components/GstCalculator";
import { rupees, todayIso } from "@/lib/format";
import { CREATE } from "@/lib/nav";
import { serverApi, type Me } from "@/lib/server-api";
import { KbdFor } from "@/components/shortcuts/ShortcutProvider";

interface Company { id: string; pan: string | null; legalName: string | null; branches: { gstin: string | null; stateCode: string }[] }
interface Dashboard {
  sales?: { today: string; yesterday: string; mtd: string; lastMonthToDate: string; daily: { date: string; amount: string }[]; topCustomers: { id: string; name: string; amount: string }[]; topItems: { id: string; name: string; qty: string; amount: string }[] };
  money?: { cashBank: { id: string; name: string; balance: string }[]; receivables: { total: string; overdue: string }; payables: { total: string; dueIn7Days: string }; topDebtors: { id: string; name: string; balance: string }[] };
  profit?: { income: string; expenses: string; grossProfit: string; netProfit: string };
  stock?: { value: string; belowReorder: number };
  approvals: { claims?: number; timesheets?: number; leave?: number };
  crm?: { openLeads: number; followUpsDue: number; pipeline: string; weighted: string };
  alerts: { key: string; level: "info" | "warning" | "danger"; params: Record<string, string | number>; href: string }[];
}

type Tone = "primary" | "teal" | "accent" | "danger" | "success";
const CHIP: Record<Tone, string> = {
  primary: "bg-primary-soft text-primary", teal: "bg-teal-soft text-teal", accent: "bg-accent-soft text-accent",
  danger: "bg-danger-soft text-danger", success: "bg-success-soft text-success",
};

/** ₹ in a lighter weight than the digits, so the eye lands on the amount. */
function Amount({ value, className = "" }: { value: string; className?: string }) {
  const negative = Number(value) < 0;
  const text = rupees(value.replace(/^-/, "")).replace(/^₹\s?/, "");
  return (
    <span className={`num whitespace-nowrap ${negative ? "text-danger" : ""} ${className}`}>
      {negative ? "−" : ""}<span className="mr-0.5 font-normal opacity-75">₹</span>{text}
    </span>
  );
}

/** Change against a comparison figure, as a pill with an arrow (never colour alone). */
function Delta({ now, before }: { now: string; before: string }) {
  const a = Number(now), b = Number(before);
  if (!b) return null;
  const pct = ((a - b) / Math.abs(b)) * 100;
  const up = pct >= 0;
  return (
    <span className={`num inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-xs font-semibold ${up ? "bg-success-soft text-success" : "bg-danger-soft text-danger"}`}>
      {up ? <ArrowUpRight className="size-3.5" aria-hidden /> : <ArrowDownLeft className="size-3.5" aria-hidden />}
      {`${up ? "+" : ""}${pct.toFixed(1)}%`}
    </span>
  );
}

/** The last 30 days of sales as gradient columns; today is the brand column. */
function SalesChart({ days, label, formatDay }: { days: { date: string; amount: string }[]; label: string; formatDay: (d: string) => string }) {
  const max = Math.max(1, ...days.map((d) => Number(d.amount)));
  const w = days.length * 12;
  return (
    <figure className="flex flex-col gap-2">
      <svg viewBox={`0 0 ${w} 100`} className="h-48 w-full" role="img" aria-label={label} preserveAspectRatio="none">
        <defs>
          <linearGradient id="sales-col" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.85" />
            <stop offset="100%" stopColor="var(--primary)" stopOpacity="0.25" />
          </linearGradient>
          <linearGradient id="sales-today" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0ea5a4" />
            <stop offset="100%" stopColor="var(--primary)" />
          </linearGradient>
        </defs>
        {[25, 50, 75].map((y) => <line key={y} x1={0} x2={w} y1={y} y2={y} className="stroke-rule" strokeWidth={0.6} strokeDasharray="3 4" vectorEffect="non-scaling-stroke" />)}
        {days.map((d, i) => {
          const h = (Number(d.amount) / max) * 92;
          const today = i === days.length - 1;
          return (
            <rect key={d.date} x={i * 12 + 2} y={100 - Math.max(h, 0.8)} width={8} height={Math.max(h, 0.8)} rx={2.5}
              fill={today ? "url(#sales-today)" : Number(d.amount) > 0 ? "url(#sales-col)" : "var(--border)"}>
              <title>{`${formatDay(d.date)}: ${rupees(d.amount)}`}</title>
            </rect>
          );
        })}
      </svg>
      <figcaption className="flex justify-between text-xs text-muted">
        <span>{formatDay(days[0]!.date)}</span>
        <span>{formatDay(days[Math.floor(days.length / 2)]!.date)}</span>
        <span>{formatDay(days[days.length - 1]!.date)}</span>
      </figcaption>
    </figure>
  );
}

export async function generateMetadata() {
  return { title: (await getTranslations("nav"))("dashboard") };
}

export default async function Dashboard() {
  const t = await getTranslations();
  const format = await getFormatter();
  const [me, companies, d, pins] = await Promise.all([serverApi<Me>("/auth/me"), serverApi<Company[]>("/companies"), serverApi<Dashboard>(`/analytics/dashboard?date=${todayIso()}`), serverApi<{ items: string[] | null }>("/me/menu")]);
  const queue = await serverApi<WorkQueueData>("/work-queues/mine").catch(() => null);
  const business = me.tenants.find((x) => x.tenantId === me.tenantId)?.name ?? "";
  const company = companies[0];
  const setup = [
    { done: !!company?.pan && !!company?.legalName, label: t("dashboard.setupCompany"), href: "/settings/company" },
    { done: !!company && company.branches.every((b) => b.gstin), label: t("dashboard.setupBranch"), href: "/settings/company" },
  ];
  const formatDay = (iso: string) => format.dateTime(new Date(`${iso}T00:00:00`), { day: "numeric", month: "short" });
  const longToday = format.dateTime(new Date(`${todayIso()}T00:00:00`), { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  const cashTotal = d.money ? d.money.cashBank.reduce((s, c) => s + Number(c.balance), 0).toFixed(2) : "0";
  const quick = CREATE.filter((c) => me.permissions.includes(c.permission)).slice(0, 3);

  // Where the money is, in the order an owner reads it.
  const tiles: { label: string; value: string; note: string | null; href: string; alarm?: boolean; icon: typeof Landmark; tone: Tone }[] = [
    ...(d.money ? [
      { label: t("dashboard.k.cashBank"), value: cashTotal, note: t("dashboard.accounts", { count: d.money.cashBank.length }), href: d.money.cashBank.length === 1 ? `/reports/ledger/${d.money.cashBank[0]!.id}` : "/banking", icon: Landmark, tone: "teal" as Tone },
      { label: t("dashboard.k.receivables"), value: d.money.receivables.total, note: Number(d.money.receivables.overdue) ? t("dashboard.k.overdue", { amount: rupees(d.money.receivables.overdue) }) : null, alarm: Number(d.money.receivables.overdue) > 0, href: "/reports/receivables", icon: ArrowDownLeft, tone: "success" as Tone },
      { label: t("dashboard.k.payables"), value: d.money.payables.total, note: Number(d.money.payables.dueIn7Days) ? t("dashboard.k.dueSoon", { amount: rupees(d.money.payables.dueIn7Days) }) : null, href: "/reports/payables", icon: ArrowUpRight, tone: "accent" as Tone },
    ] : []),
    ...(d.profit ? [{ label: t("dashboard.k.profit"), value: d.profit.netProfit, note: t("dashboard.k.grossProfit", { amount: rupees(d.profit.grossProfit) }), href: "/reports/profit-loss", icon: PiggyBank, tone: "primary" as Tone }] : []),
    ...(d.stock ? [{ label: t("dashboard.k.stockValue"), value: d.stock.value, note: d.stock.belowReorder ? t("dashboard.k.lowStock", { count: d.stock.belowReorder }) : null, alarm: d.stock.belowReorder > 0, href: "/inventory/stock", icon: Package, tone: "teal" as Tone }] : []),
    ...(d.crm ? [{ label: t("dashboard.k.pipeline"), value: d.crm.pipeline, note: t("dashboard.k.weighted", { amount: rupees(d.crm.weighted), count: d.crm.openLeads }), href: "/crm/leads", icon: Target, tone: "primary" as Tone }] : []),
  ];
  const waiting = [
    ...(d.approvals.claims ? [{ label: t("dashboard.k.claims"), n: d.approvals.claims, href: "/expenses?status=submitted" }] : []),
    ...(d.approvals.timesheets ? [{ label: t("dashboard.k.timesheets"), n: d.approvals.timesheets, href: "/projects/timesheets?status=submitted" }] : []),
    ...(d.approvals.leave ? [{ label: t("dashboard.k.leave"), n: d.approvals.leave, href: "/hr/leave" }] : []),
  ];
  const icon = {
    danger: <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-danger-soft"><AlertTriangle className="size-4 text-danger" aria-hidden /></span>,
    warning: <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-accent-soft"><AlertTriangle className="size-4 text-accent" aria-hidden /></span>,
    info: <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-primary-soft"><Info className="size-4 text-primary" aria-hidden /></span>,
  };
  const order = { danger: 0, warning: 1, info: 2 };
  const alerts = [...d.alerts].sort((a, b) => order[a.level] - order[b.level]);

  const list = (title: string, rows: { key: string; name: string; href?: string; extra?: string; amount: string }[]) => {
    const top = Math.max(1, ...rows.map((r) => Math.abs(Number(r.amount))));
    return (
      <section key={title} className="neu flex min-w-0 flex-col rounded-2xl p-5">
        <h2 className="mb-3 text-[0.9375rem] font-semibold">{title}</h2>
        <ol className="flex flex-col gap-2.5 text-sm">
          {rows.map((r, i) => (
            <li key={r.key} className="flex min-w-0 flex-col gap-1">
              <div className="flex items-baseline gap-3">
                <span className="num grid size-5 shrink-0 place-items-center rounded-md bg-surface-2 text-[0.7rem] font-bold text-muted">{i + 1}</span>
                <span className="min-w-0 flex-1 truncate">
                  {r.href ? <Link href={r.href} className="hover:text-primary hover:underline">{r.name}</Link> : r.name}
                  {r.extra ? <span className="num ml-1.5 text-muted">{r.extra}</span> : null}
                </span>
                <Amount value={r.amount} className="font-semibold" />
              </div>
              <span aria-hidden className="ml-8 h-1 overflow-hidden rounded-full bg-surface-2">
                <span className="block h-full rounded-full bg-grad-primary" style={{ width: `${(Math.abs(Number(r.amount)) / top) * 100}%` }} />
              </span>
            </li>
          ))}
        </ol>
      </section>
    );
  };

  const lists = [
    d.sales?.topCustomers.length ? list(t("dashboard.k.topCustomers"), d.sales.topCustomers.map((c) => ({ key: c.id, name: c.name, href: `/crm/customers/${c.id}`, amount: c.amount }))) : null,
    d.sales?.topItems.length ? list(t("dashboard.k.topItems"), d.sales.topItems.map((c) => ({ key: c.id, name: c.name, extra: `× ${Number(c.qty)}`, amount: c.amount }))) : null,
    d.money?.topDebtors.length ? list(t("dashboard.k.topDebtors"), d.money.topDebtors.map((c) => ({ key: c.id, name: c.name, href: `/crm/customers/${c.id}`, amount: c.balance }))) : null,
  ].filter(Boolean);

  return (
    <div className="flex flex-col gap-5">
      {/* Hero: a frosted panel over the brand aurora, with the day's headline numbers and the next things to do. */}
      <section className="relative overflow-hidden rounded-3xl bg-grad-brand p-6 text-white shadow-[0_24px_60px_-24px_rgb(59_85_230/0.7)] sm:p-8">
        <span aria-hidden className="pointer-events-none absolute -top-24 -right-16 size-72 rounded-full bg-white/15 blur-3xl" />
        <span aria-hidden className="pointer-events-none absolute -bottom-28 left-1/3 size-80 rounded-full bg-[#f59e0b]/25 blur-3xl" />
        <div className="relative flex flex-wrap items-end justify-between gap-6">
          <div className="min-w-0">
            <p className="text-sm font-medium text-white/80">{longToday}</p>
            <h1 className="mt-1 text-[2rem] leading-tight font-bold tracking-tight">{t("dashboard.greeting", { name: me.user.name.split(" ")[0] ?? "" })}</h1>
            <p className="mt-1 max-w-[60ch] text-[0.9375rem] text-white/85">{t("dashboard.subtitle", { business })}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {quick.map((c) => (
                <Link key={c.href} href={c.href} className="inline-flex h-9 items-center gap-2 rounded-full border border-white/25 bg-white/15 px-3.5 text-sm font-semibold backdrop-blur-md transition hover:bg-white/25">
                  <c.icon className="size-4" aria-hidden />{c.label(t as never)}{c.key ? <KbdFor combo={c.key} className="!border-white/25 !bg-white/10 !text-white/90 !shadow-none" /> : null}
                </Link>
              ))}
              <Link href="/assistant" className="inline-flex h-9 items-center gap-2 rounded-full bg-white px-3.5 text-sm font-semibold text-[#3347d6] shadow-[0_8px_20px_-8px_rgb(0_0_0/0.4)] transition hover:bg-white/90">
                <Sparkles className="size-4" aria-hidden />{t("dashboard.k.ask")}
              </Link>
            </div>
          </div>
          {d.sales ? (
            <dl className="grid w-full grid-cols-2 gap-3 sm:w-auto">
              <Link href="/reports/sales-register" className="rounded-2xl border border-white/25 bg-white/12 px-4 py-3 backdrop-blur-xl transition hover:bg-white/20">
                <dt className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-white/80 uppercase"><TrendingUp className="size-3.5" aria-hidden />{t("dashboard.k.salesToday")}</dt>
                <dd className="mt-1"><Amount value={d.sales.today} className="text-[1.6rem] leading-tight font-bold" /></dd>
                <dd className="mt-1 text-xs text-white/80">{t("dashboard.k.yesterday", { amount: rupees(d.sales.yesterday) })}</dd>
              </Link>
              <Link href="/reports/sales-register" className="rounded-2xl border border-white/25 bg-white/12 px-4 py-3 backdrop-blur-xl transition hover:bg-white/20">
                <dt className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-white/80 uppercase"><CalendarRange className="size-3.5" aria-hidden />{t("dashboard.k.salesMonth")}</dt>
                <dd className="mt-1"><Amount value={d.sales.mtd} className="text-[1.6rem] leading-tight font-bold" /></dd>
                <dd className="mt-1 text-xs text-white/80">{t("dashboard.k.vsLastMonth", { amount: rupees(d.sales.lastMonthToDate) })}</dd>
              </Link>
            </dl>
          ) : null}
        </div>
      </section>

      <HomeShortcuts permissions={me.permissions} menu={pins.items} />
      <WorkQueue queue={queue} />
      {setup.some((s) => !s.done) ? (
        <section className="glass flex flex-wrap items-center gap-x-6 gap-y-2 rounded-2xl border px-5 py-3.5">
          <h2 className="font-semibold">{t("dashboard.setupTitle")}</h2>
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            {setup.map((s) => (
              <li key={s.label}>
                <Link href={s.href} className="flex items-center gap-2 text-sm hover:underline">
                  {s.done ? <CheckCircle2 className="size-4 text-success" aria-hidden /> : <Circle className="size-4 text-accent" aria-hidden />}
                  <span className={s.done ? "text-muted line-through" : ""}>{s.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {tiles.length ? (
        <section aria-label={t("dashboard.position")} className="grid grid-cols-[repeat(auto-fill,minmax(14rem,1fr))] gap-4">
          {tiles.map((s) => (
            <Link key={s.label} href={s.href}
              className="neu group flex flex-col gap-2 rounded-2xl p-4 transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[var(--neu-raised),0_0_0_1.5px_color-mix(in_oklab,var(--primary)_40%,transparent)] active:translate-y-0 active:neu-pressed">
              <span className="flex items-center gap-2.5">
                <span className={`grid size-9 shrink-0 place-items-center rounded-xl ${CHIP[s.tone]}`}><s.icon className="size-[1.1rem]" aria-hidden /></span>
                <span className="truncate text-[0.8125rem] font-semibold tracking-wide text-muted uppercase group-hover:text-text">{s.label}</span>
              </span>
              <Amount value={s.value} className="text-[1.55rem] leading-tight font-bold tracking-tight" />
              <span className={`truncate text-[0.8571rem] ${s.alarm ? "font-semibold text-danger" : "text-muted"}`}>{s.note ?? " "}</span>
            </Link>
          ))}
        </section>
      ) : null}

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        {d.sales ? (
          <section className="neu rounded-2xl p-5">
            <div className="mb-4 flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
              <div>
                <h2 className="text-[0.9375rem] font-semibold">{t("dashboard.k.salesTrend")}</h2>
                <p className="text-sm text-muted">{t("dashboard.k.vsLastMonth", { amount: rupees(d.sales.lastMonthToDate) })}</p>
              </div>
              <dl className="flex gap-6 text-right">
                <div><dt className="text-xs text-muted">{t("dashboard.k.salesMonth")}</dt><dd className="flex items-center justify-end gap-2"><Amount value={d.sales.mtd} className="text-lg font-semibold" /><Delta now={d.sales.mtd} before={d.sales.lastMonthToDate} /></dd></div>
                <div><dt className="text-xs text-muted">{t("dashboard.k.salesToday")}</dt><dd className="flex items-center justify-end gap-2"><Amount value={d.sales.today} className="text-lg font-semibold" /><Delta now={d.sales.today} before={d.sales.yesterday} /></dd></div>
              </dl>
            </div>
            <div className="neu-inset rounded-xl p-3">
              <SalesChart days={d.sales.daily} label={t("dashboard.k.salesTrend")} formatDay={formatDay} />
            </div>
          </section>
        ) : null}

        <section className="neu flex flex-col rounded-2xl p-5">
          <h2 className="mb-3 flex items-center gap-2 text-[0.9375rem] font-semibold">
            {t("dashboard.k.alerts")}
            {alerts.length ? <span className="num grid h-5 min-w-5 place-items-center rounded-full bg-danger px-1.5 text-[0.75rem] font-bold text-on-danger">{alerts.length}</span> : null}
          </h2>
          {alerts.length ? (
            <ul className="flex flex-col gap-1.5 text-sm">
              {alerts.map((a, i) => (
                <li key={`${a.key}-${i}`}>
                  <Link href={a.href} className="flex items-start gap-3 rounded-xl px-2.5 py-2 transition hover:bg-surface-2">
                    {icon[a.level]}
                    <span className="pt-0.5">{t(`alerts.${a.key}`, Object.fromEntries(Object.entries(a.params).map(([k, v]) => [k, k === "amount" ? rupees(String(v)) : v])))}</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : <p className="flex items-center gap-2 text-sm text-success"><CheckCircle2 className="size-4" aria-hidden />{t("dashboard.k.noAlerts")}</p>}
          {waiting.length ? (
            <div className="mt-auto pt-4">
              <h3 className="mb-2 text-sm font-medium text-muted">{t("dashboard.k.approvals")}</h3>
              <ul className="flex flex-wrap gap-2">
                {waiting.map((w) => (
                  <li key={w.href}>
                    <Link href={w.href} className="neu-sm inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm transition hover:text-primary active:neu-pressed">
                      <span className="num font-bold text-primary">{w.n}</span>{w.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </section>
      </div>

      {lists.length ? <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">{lists}</div> : null}

      <GstCalculator defaultState={company?.branches[0]?.stateCode ?? "27"} />
    </div>
  );
}
