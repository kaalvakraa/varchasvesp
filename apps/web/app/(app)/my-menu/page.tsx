import { AlertTriangle, CheckCircle2, Info } from "lucide-react";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { MyMenu } from "@/components/launcher/MyMenu";
import { Card, PageHeader } from "@/components/ui";
import { rupees, todayIso } from "@/lib/format";
import { serverApi, type Me } from "@/lib/server-api";

interface Dashboard {
  sales?: { today: string };
  money?: { receivables: { total: string; overdue: string }; payables: { total: string; dueIn7Days: string } };
  alerts: { key: string; level: "info" | "warning" | "danger"; params: Record<string, string | number>; href: string }[];
}

export async function generateMetadata() {
  return { title: (await getTranslations("launcher"))("myMenu") };
}

/** Home: the user's own tiles, and a rail of today's numbers and what is waiting. */
export default async function MyMenuPage() {
  const t = await getTranslations();
  const [me, menu, d] = await Promise.all([
    serverApi<Me>("/auth/me"), serverApi<{ items: string[] | null }>("/me/menu"), serverApi<Dashboard>(`/analytics/dashboard?date=${todayIso()}`),
  ]);
  const order = { danger: 0, warning: 1, info: 2 };
  const alerts = [...d.alerts].sort((a, b) => order[a.level] - order[b.level]).slice(0, 6);
  const icon = { danger: <AlertTriangle className="mt-0.5 size-4 shrink-0 text-danger" aria-hidden />, warning: <AlertTriangle className="mt-0.5 size-4 shrink-0 text-amber-500" aria-hidden />, info: <Info className="mt-0.5 size-4 shrink-0 text-muted" aria-hidden /> };
  const figure = (label: string, value: string, href: string, note?: string) => (
    <Link href={href} className="flex items-baseline justify-between gap-3 border-b border-rule py-2 last:border-0 hover:text-primary">
      <span className="text-sm text-muted">{label}</span>
      <span className="text-right"><span className="num font-semibold">{rupees(value)}</span>{note ? <span className="block text-xs text-muted">{note}</span> : null}</span>
    </Link>
  );
  return (
    <>
      <PageHeader title={t("launcher.myMenu")} subtitle={t("launcher.myMenuSubtitle", { name: me.user.name.split(" ")[0] ?? "" })} />
      <div className="grid gap-6 xl:grid-cols-[1fr_300px]">
        <MyMenu permissions={me.permissions} menu={menu.items} />
        <aside className="flex flex-col gap-4" aria-label={t("launcher.waiting")}>
          {d.sales || d.money ? (
            <Card className="flex flex-col py-2">
              {d.sales ? figure(t("launcher.salesToday"), d.sales.today, "/reports/sales-register") : null}
              {d.money ? figure(t("launcher.toCollect"), d.money.receivables.total, "/reports/receivables", Number(d.money.receivables.overdue) ? t("launcher.overdue", { amount: rupees(d.money.receivables.overdue) }) : undefined) : null}
              {d.money ? figure(t("launcher.toPay"), d.money.payables.total, "/reports/payables") : null}
            </Card>
          ) : null}
          <Card>
            <h2 className="mb-2 text-sm font-semibold">{t("launcher.waiting")}</h2>
            {alerts.length ? (
              <ul className="flex flex-col text-sm">
                {alerts.map((a, i) => (
                  <li key={`${a.key}-${i}`} className="border-b border-rule last:border-0">
                    <Link href={a.href} className="-mx-2 flex items-start gap-2.5 rounded-md px-2 py-2 hover:bg-surface-2">
                      {icon[a.level]}
                      <span>{t(`alerts.${a.key}`, Object.fromEntries(Object.entries(a.params).map(([k, v]) => [k, k === "amount" ? rupees(String(v)) : v])))}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : <p className="flex items-center gap-2 text-sm text-success"><CheckCircle2 className="size-4" aria-hidden />{t("dashboard.k.noAlerts")}</p>}
            <Link href="/dashboard" className="mt-2 inline-block text-sm text-primary hover:underline">{t("launcher.fullDashboard")}</Link>
          </Card>
        </aside>
      </div>
    </>
  );
}
