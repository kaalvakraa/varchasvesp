import { getTranslations } from "next-intl/server";
import { PostProvision, ValuationForm } from "@/components/hr/Benefits";
import { Button, Card, Input, PageHeader } from "@/components/ui";
import { rupees, todayIso } from "@/lib/format";
import { serverApi, type Me } from "@/lib/server-api";

export async function generateMetadata() {
  return { title: (await getTranslations("benefits"))("title") };
}

interface TrueUp { basis: "formula" | "actuarial"; required: string; held: string; change: string }
interface Working {
  asOf: string; fy: string; gratuityCap: string; noStructure: string[];
  lines: { employeeId: string; code: string; name: string; joinedOn: string; fixedTerm: boolean; wages: string; serviceYears: number; eligible: boolean; gratuity: string; leaveDays: string; leaveEncashment: string }[];
  formula: { gratuity: string; leaveEncashment: string };
  actuarial: { gratuity: string | null; leaveEncashment: string | null; note: string } | null;
  gratuity: TrueUp; leaveEncashment: TrueUp;
}
interface Valuation { id: string; fy: string; gratuity: string | null; leaveEncashment: string | null; note: string }

/** The last 31 March on or before today: the balance-sheet date the provision is usually worked to. */
const lastYearEnd = (iso: string) => (iso.slice(5) >= "03-31" ? `${iso.slice(0, 4)}-03-31` : `${Number(iso.slice(0, 4)) - 1}-03-31`);

/** Gratuity and leave encashment provision (CA-005): the formula working per employee, the true-up journal and the actuary's figures. */
export default async function BenefitsPage({ searchParams }: { searchParams: Promise<{ asOf?: string }> }) {
  const t = await getTranslations();
  const q = (await searchParams).asOf;
  const asOf = q && /^\d{4}-\d{2}-\d{2}$/.test(q) ? q : lastYearEnd(todayIso());
  const [w, valuations, me] = await Promise.all([
    serverApi<Working>(`/employee-benefits/provision?asOf=${asOf}`), serverApi<Valuation[]>("/employee-benefits/valuations"), serverApi<Me>("/auth/me"),
  ]);
  const canPost = me.permissions.includes("accounts.create");
  const canValue = me.permissions.includes("accounts.edit");
  const row = "border-b border-rule last:border-0 [&>td]:border-r [&>td]:border-rule [&>td:last-child]:border-r-0";
  const head = "border-b border-border bg-surface-2 text-left text-xs font-semibold text-muted [&>th]:border-r [&>th]:border-rule [&>th:last-child]:border-r-0";
  const trueUp = (label: string, x: TrueUp) => (
    <tr className={row}>
      <td className="px-2 py-1.5">{label}</td><td className="px-2 py-1.5">{t(`benefits.basis.${x.basis}`)}</td>
      <td className="num px-2 py-1.5 text-right">{rupees(x.required)}</td><td className="num px-2 py-1.5 text-right">{rupees(x.held)}</td>
      <td className="num px-2 py-1.5 text-right font-semibold">{rupees(x.change)}</td>
    </tr>
  );
  return (
    <>
      <PageHeader title={t("benefits.title")} subtitle={t("benefits.subtitle")}
        actions={(
          <form className="flex items-end gap-3">
            <Input type="date" name="asOf" defaultValue={asOf} aria-label={t("benefits.asOf")} className="w-40" />
            <Button type="submit" variant="outline">{t("common.apply")}</Button>
          </form>
        )} />
      <div className="flex flex-col gap-6">
        <Card className="flex flex-col gap-3">
          <h2 className="font-semibold">{t("benefits.trueUp", { date: asOf })}</h2>
          <div className="overflow-x-auto rounded-md border border-border">
            <table className="w-full text-[0.9286rem]">
              <thead><tr className={head}>
                <th className="px-2 py-1.5">{t("benefits.benefit")}</th><th className="w-40 px-2 py-1.5">{t("benefits.basisLabel")}</th>
                <th className="w-36 px-2 py-1.5 text-right">{t("benefits.required")}</th><th className="w-36 px-2 py-1.5 text-right">{t("benefits.held")}</th>
                <th className="w-36 px-2 py-1.5 text-right">{t("benefits.change")}</th>
              </tr></thead>
              <tbody>{trueUp(t("benefits.gratuity"), w.gratuity)}{trueUp(t("benefits.leave"), w.leaveEncashment)}</tbody>
            </table>
          </div>
          {w.noStructure.length ? <p className="text-sm text-accent">{t("benefits.noStructure", { codes: w.noStructure.join(", ") })}</p> : null}
          {canPost ? <PostProvision asOf={asOf} change={w.gratuity.change !== "0.00" || w.leaveEncashment.change !== "0.00"} /> : null}
        </Card>
        <Card className="p-0">
          <div className="border-b border-border px-5 py-3">
            <h2 className="font-semibold">{t("benefits.working")}</h2>
            <p className="text-sm text-muted">{t("benefits.workingHint", { cap: rupees(w.gratuityCap) })}</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-[0.9286rem]">
              <thead><tr className={head}>
                <th className="w-20 px-2 py-1.5">{t("benefits.code")}</th><th className="px-2 py-1.5">{t("benefits.employee")}</th>
                <th className="w-28 px-2 py-1.5">{t("benefits.joined")}</th><th className="w-32 px-2 py-1.5 text-right">{t("benefits.wages")}</th>
                <th className="w-20 px-2 py-1.5 text-right">{t("benefits.years")}</th><th className="w-36 px-2 py-1.5 text-right">{t("benefits.gratuity")}</th>
                <th className="w-24 px-2 py-1.5 text-right">{t("benefits.leaveDays")}</th><th className="w-36 px-2 py-1.5 text-right">{t("benefits.leave")}</th>
              </tr></thead>
              <tbody>
                {w.lines.map((l) => (
                  <tr key={l.employeeId} className={row}>
                    <td className="px-2 py-1.5 font-mono text-xs">{l.code}</td><td className="px-2 py-1.5">{l.name}{l.fixedTerm ? <span className="ml-2 text-xs text-muted">{t("benefits.fixedTerm")}</span> : null}</td>
                    <td className="num px-2 py-1.5">{l.joinedOn}</td><td className="num px-2 py-1.5 text-right">{rupees(l.wages)}</td>
                    <td className="num px-2 py-1.5 text-right">{l.serviceYears}</td>
                    <td className="num px-2 py-1.5 text-right">{l.eligible ? rupees(l.gratuity) : <span className="text-muted" title={t("benefits.notEligible")}>{rupees(l.gratuity)}</span>}</td>
                    <td className="num px-2 py-1.5 text-right">{l.leaveDays}</td><td className="num px-2 py-1.5 text-right">{rupees(l.leaveEncashment)}</td>
                  </tr>
                ))}
                {!w.lines.length ? <tr><td colSpan={8} className="px-5 py-6 text-center text-sm text-muted">{t("benefits.empty")}</td></tr> : null}
              </tbody>
              {w.lines.length ? (
                <tfoot><tr className="border-t border-border font-semibold [&>td]:border-r [&>td]:border-rule [&>td:last-child]:border-r-0">
                  <td colSpan={5} className="px-2 py-1.5">{t("benefits.formulaTotal")}</td>
                  <td className="num px-2 py-1.5 text-right">{rupees(w.formula.gratuity)}</td><td />
                  <td className="num px-2 py-1.5 text-right">{rupees(w.formula.leaveEncashment)}</td>
                </tr></tfoot>
              ) : null}
            </table>
          </div>
        </Card>
        {valuations.length ? (
          <Card className="p-0">
            <div className="border-b border-border px-5 py-3"><h2 className="font-semibold">{t("benefits.valuation.list")}</h2></div>
            <table className="w-full text-[0.9286rem]">
              <thead><tr className={head}>
                <th className="w-24 px-2 py-1.5">{t("benefits.valuation.fy")}</th><th className="w-36 px-2 py-1.5 text-right">{t("benefits.gratuity")}</th>
                <th className="w-36 px-2 py-1.5 text-right">{t("benefits.leave")}</th><th className="px-2 py-1.5">{t("benefits.valuation.note")}</th>
              </tr></thead>
              <tbody>{valuations.map((v) => (
                <tr key={v.id} className={row}>
                  <td className="num px-2 py-1.5">{v.fy}</td>
                  <td className="num px-2 py-1.5 text-right">{v.gratuity ? rupees(v.gratuity) : t("benefits.basis.formula")}</td>
                  <td className="num px-2 py-1.5 text-right">{v.leaveEncashment ? rupees(v.leaveEncashment) : t("benefits.basis.formula")}</td>
                  <td className="px-2 py-1.5">{v.note}</td>
                </tr>
              ))}</tbody>
            </table>
          </Card>
        ) : null}
        {canValue ? <ValuationForm fy={w.fy} /> : null}
      </div>
    </>
  );
}
