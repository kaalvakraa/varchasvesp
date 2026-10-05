import { AlertTriangle, CheckCircle2, Circle, Info, Sparkles } from "lucide-react";
import Link from "next/link";
import { getFormatter, getTranslations } from "next-intl/server";
import { GstCalculator } from "@/components/GstCalculator";
import { Card, PageHeader } from "@/components/ui";
import { rupees, todayIso } from "@/lib/format";
import { serverApi, type Me } from "@/lib/server-api";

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

/** Bars for the last 30 days of sales; today is the last bar. */
function SalesChart({ days, label }: { days: { date: string; amount: string }[]; label: string }) {
  const max = Math.max(1, ...days.map((d) => Number(d.amount)));
  return (
    <svg viewBox={`0 0 ${days.length * 10} 60`} className="h-28 w-full" role="img" aria-label={label} preserveAspectRatio="none">
      {days.map((d, i) => {
        const h = (Number(d.amount) / max) * 56;
        return <rect key={d.date} x={i * 10 + 1} y={60 - h} width={8} height={Math.max(h, 0.5)} rx={1.5} className={i === days.length - 1 ? "fill-primary" : "fill-primary/40"}><title>{`${d.date}: ₹${d.amount}`}</title></rect>;
      })}
    </svg>
  );
}

export default async function Dashboard() {
  const t = await getTranslations();
  const format = await getFormatter();
  const [me, companies, d] = await Promise.all([serverApi<Me>("/auth/me"), serverApi<Company[]>("/companies"), serverApi<Dashboard>(`/analytics/dashboard?date=${todayIso()}`)]);
  const business = me.tenants.find((x) => x.tenantId === me.tenantId)?.name ?? "";
  const company = companies[0];
  const setup = [
    { done: !!company?.pan && !!company?.legalName, label: t("dashboard.setupCompany"), href: "/settings/company" },
    { done: !!company && company.branches.every((b) => b.gstin), label: t("dashboard.setupBranch"), href: "/settings/company" },
  ];
  const kpi = (label: string, value: string, sub?: string | null, href?: string) => {
    const body = (
      <Card className="h-full">
        <div className="text-sm text-muted">{label}</div>
        <div className="num text-2xl font-semibold">{value}</div>
        {sub ? <div className="text-xs text-muted">{sub}</div> : null}
      </Card>
    );
    return href ? <Link href={href} className="block hover:opacity-90">{body}</Link> : body;
  };
  const waiting = [
    ...(d.approvals.claims !== undefined ? [{ label: t("dashboard.k.claims"), n: d.approvals.claims, href: "/expenses?status=submitted" }] : []),
    ...(d.approvals.timesheets !== undefined ? [{ label: t("dashboard.k.timesheets"), n: d.approvals.timesheets, href: "/projects/timesheets?status=submitted" }] : []),
    ...(d.approvals.leave !== undefined ? [{ label: t("dashboard.k.leave"), n: d.approvals.leave, href: "/hr/leave" }] : []),
  ];
  const icon = { danger: <AlertTriangle className="size-4 shrink-0 text-danger" aria-hidden />, warning: <AlertTriangle className="size-4 shrink-0 text-accent" aria-hidden />, info: <Info className="size-4 shrink-0 text-primary" aria-hidden /> };

  return (
    <>
      <PageHeader title={t("dashboard.greeting", { name: me.user.name.split(" ")[0] ?? "" })} subtitle={t("dashboard.subtitle", { business })}
        actions={<Link href="/assistant" className="inline-flex h-10 items-center gap-2 rounded-lg border border-border px-4 text-sm font-medium hover:bg-surface-2"><Sparkles className="size-4 text-primary" aria-hidden />{t("dashboard.k.ask")}</Link>} />
      <div className="flex flex-col gap-6">
        {setup.some((s) => !s.done) ? (
          <Card>
            <h2 className="font-semibold">{t("dashboard.setupTitle")}</h2>
            <ul className="mt-2 flex flex-col">
              {setup.map((s) => (
                <li key={s.label}>
                  <Link href={s.href} className="flex items-center gap-3 rounded-lg px-2 py-1.5 text-sm hover:bg-surface-2">
                    {s.done ? <CheckCircle2 className="size-5 text-success" aria-hidden /> : <Circle className="size-5 text-muted" aria-hidden />}
                    <span className={s.done ? "text-muted line-through" : ""}>{s.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </Card>
        ) : null}
        <Card>
          <h2 className="mb-2 font-semibold">{t("dashboard.k.alerts")}</h2>
          {d.alerts.length ? (
            <ul className="flex flex-col gap-1.5 text-sm">
              {d.alerts.map((a, i) => (
                <li key={`${a.key}-${i}`}><Link href={a.href} className="flex items-start gap-2 hover:underline">{icon[a.level]}<span>{t(`alerts.${a.key}`, Object.fromEntries(Object.entries(a.params).map(([k, v]) => [k, k === "amount" ? rupees(String(v)) : v])))}</span></Link></li>
              ))}
            </ul>
          ) : <p className="flex items-center gap-2 text-sm text-success"><CheckCircle2 className="size-4" aria-hidden />{t("dashboard.k.noAlerts")}</p>}
        </Card>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {d.sales ? kpi(t("dashboard.k.salesToday"), rupees(d.sales.today), t("dashboard.k.vsYesterday", { amount: rupees(d.sales.yesterday) }), "/sales/invoices") : null}
          {d.sales ? kpi(t("dashboard.k.salesMonth"), rupees(d.sales.mtd), t("dashboard.k.vsLastMonth", { amount: rupees(d.sales.lastMonthToDate) })) : null}
          {d.money ? kpi(t("dashboard.k.receivables"), rupees(d.money.receivables.total), t("dashboard.k.overdue", { amount: rupees(d.money.receivables.overdue) }), "/reports/receivables") : null}
          {d.money ? kpi(t("dashboard.k.payables"), rupees(d.money.payables.total), t("dashboard.k.dueSoon", { amount: rupees(d.money.payables.dueIn7Days) }), "/reports/payables") : null}
          {d.profit ? kpi(t("dashboard.k.profit"), rupees(d.profit.netProfit), t("dashboard.k.grossProfit", { amount: rupees(d.profit.grossProfit) }), "/reports/profit-loss") : null}
          {d.stock ? kpi(t("dashboard.k.stockValue"), rupees(d.stock.value), d.stock.belowReorder ? t("dashboard.k.lowStock", { count: d.stock.belowReorder }) : null, "/inventory/stock") : null}
          {d.crm ? kpi(t("dashboard.k.pipeline"), rupees(d.crm.pipeline), t("dashboard.k.weighted", { amount: rupees(d.crm.weighted), count: d.crm.openLeads }), "/crm/leads") : null}
          {waiting.length ? (
            <Card className="h-full">
              <div className="text-sm text-muted">{t("dashboard.k.approvals")}</div>
              {waiting.some((w) => w.n) ? (
                <ul className="mt-1 flex flex-col gap-0.5 text-sm">{waiting.filter((w) => w.n).map((w) => <li key={w.href}><Link href={w.href} className="hover:underline"><span className="num font-semibold">{w.n}</span> {w.label}</Link></li>)}</ul>
              ) : <div className="mt-1 text-sm text-success">{t("dashboard.k.nothingWaiting")}</div>}
            </Card>
          ) : null}
        </div>
        <div className="grid gap-6 xl:grid-cols-2">
          {d.sales ? (
            <Card className="flex flex-col gap-3">
              <h2 className="font-semibold">{t("dashboard.k.salesTrend")}</h2>
              <SalesChart days={d.sales.daily} label={t("dashboard.k.salesTrend")} />
              <div className="flex justify-between text-xs text-muted">
                <span>{format.dateTime(new Date(`${d.sales.daily[0]!.date}T00:00:00`), { day: "numeric", month: "short" })}</span>
                <span>{format.dateTime(new Date(`${d.sales.daily[d.sales.daily.length - 1]!.date}T00:00:00`), { day: "numeric", month: "short" })}</span>
              </div>
            </Card>
          ) : null}
          {d.money ? (
            <Card className="flex flex-col gap-2">
              <h2 className="font-semibold">{t("dashboard.k.cashBank")}</h2>
              <ul className="divide-y divide-border text-sm">
                {d.money.cashBank.map((c) => <li key={c.id} className="flex justify-between py-1.5"><Link href={`/reports/ledger/${c.id}`} className="hover:underline">{c.name}</Link><span className={`num ${Number(c.balance) < 0 ? "text-danger" : ""}`}>{rupees(c.balance)}</span></li>)}
              </ul>
            </Card>
          ) : null}
          {d.sales?.topCustomers.length ? (
            <Card className="flex flex-col gap-2">
              <h2 className="font-semibold">{t("dashboard.k.topCustomers")}</h2>
              <ul className="divide-y divide-border text-sm">{d.sales.topCustomers.map((c) => <li key={c.id} className="flex justify-between py-1.5"><Link href={`/crm/customers/${c.id}`} className="hover:underline">{c.name}</Link><span className="num">{rupees(c.amount)}</span></li>)}</ul>
            </Card>
          ) : null}
          {d.sales?.topItems.length ? (
            <Card className="flex flex-col gap-2">
              <h2 className="font-semibold">{t("dashboard.k.topItems")}</h2>
              <ul className="divide-y divide-border text-sm">{d.sales.topItems.map((c) => <li key={c.id} className="flex justify-between py-1.5"><span>{c.name} <span className="num text-muted">× {Number(c.qty)}</span></span><span className="num">{rupees(c.amount)}</span></li>)}</ul>
            </Card>
          ) : null}
          {d.money?.topDebtors.length ? (
            <Card className="flex flex-col gap-2">
              <h2 className="font-semibold">{t("dashboard.k.topDebtors")}</h2>
              <ul className="divide-y divide-border text-sm">{d.money.topDebtors.map((c) => <li key={c.id} className="flex justify-between py-1.5"><Link href={`/crm/customers/${c.id}`} className="hover:underline">{c.name}</Link><span className="num">{rupees(c.balance)}</span></li>)}</ul>
            </Card>
          ) : null}
        </div>
        <GstCalculator defaultState={company?.branches[0]?.stateCode ?? "27"} />
      </div>
    </>
  );
}
