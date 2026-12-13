import { getFormatter, getLocale, getTranslations } from "next-intl/server";
import { DisposeForm } from "@/components/assets/Assets";
import { StatusBadge } from "@/components/StatusBadge";
import { Alert, Card, PageHeader } from "@/components/ui";
import { localName, rupees } from "@/lib/format";
import { ledgers } from "@/lib/ledgers";
import { homeState } from "@/lib/masters";
import { serverApi, type Me } from "@/lib/server-api";

export async function generateMetadata() {
  return { title: (await getTranslations("assets.register"))("title") };
}

interface Asset {
  purchaseTaxReviewRequired: boolean; purchaseTaxReviewReason: string | null; statementPeriods: string[];
  purchaseTax: { itcTreatment: "eligible" | "capitalise" | "not_applicable"; itcReason: string | null; itcEvidence: string | null; taxable: string; total: string; gstRate: string } | null;
  disposalTax: { s186?: { quarters: number; reductionPct: number; reducedItc: string; taxOnValue: string; additional: string } | null } | null;
  id: string; code: string; name: string; status: string; purchaseDate: string; putToUseOn: string; cost: string; openingAccumulated: string; accumulated: string; bookValue: string;
  location: string | null; serialNo: string | null; invoiceRef: string | null; notes: string | null; disposedOn: string | null; saleValue: string | null;
  class: { name: string; nameHi: string | null; method: string; lifeYears: string; residualPct: string };
  history: { from: string; to: string; amount: string; days: number; voucher: string | null }[]; purchaseVoucher: string | null; disposalVoucher: string | null;
}

export default async function AssetPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const t = await getTranslations();
  const locale = await getLocale();
  const format = await getFormatter();
  const [a, me, l, home] = await Promise.all([serverApi<Asset>(`/assets/${id}`), serverApi<Me>("/auth/me"), ledgers(), homeState()]);
  const day = (iso: string) => format.dateTime(new Date(`${iso}T00:00:00`), { dateStyle: "medium" });
  const info: [string, string | null][] = [
    [t("assets.register.class"), `${localName(a.class, locale)} · ${t(`assets.classes.methods.${a.class.method}`)} · ${t("assets.classes.life")}: ${Number(a.class.lifeYears)}`],
    [t("assets.register.purchased"), day(a.purchaseDate)], [t("assets.register.putToUse"), day(a.putToUseOn)],
    [t("assets.register.location"), a.location], [t("assets.register.serialNo"), a.serialNo], [t("assets.form.invoiceRef"), a.invoiceRef],
    [t("assets.detail.purchase"), a.purchaseVoucher], [t("assets.form.notes"), a.notes],
  ];
  return (
    <>
      <PageHeader title={a.name} subtitle={<span className="font-mono">{a.code}</span>}
        actions={<StatusBadge status={a.status === "active" ? "open" : "closed"} label={t(`assets.register.statuses.${a.status}`)} />} />
      <div className="flex flex-col gap-6">
        <div className="grid gap-4 sm:grid-cols-3">
          <Card><div className="text-sm text-muted">{t("assets.register.cost")}</div><div className="num text-2xl font-semibold">{rupees(a.cost)}</div></Card>
          <Card><div className="text-sm text-muted">{t("assets.register.accumulated")}</div><div className="num text-2xl font-semibold">{rupees(a.accumulated)}</div></Card>
          <Card><div className="text-sm text-muted">{t("assets.register.bookValue")}</div><div className="num text-2xl font-semibold">{rupees(a.bookValue)}</div></Card>
        </div>
        {a.purchaseTaxReviewRequired ? <Alert>{t(a.purchaseTaxReviewReason === "statement_reconciliation_pending" ? "assets.gst.pending" : "assets.gst.legacy")}</Alert> : null}
        {a.purchaseTax ? (
          <Card>
            <h2 className="mb-2 font-semibold">{t("assets.gst.title")}</h2>
            <dl className="grid gap-3 text-sm sm:grid-cols-2 xl:grid-cols-4">
              <div><dt className="text-muted">{t("assets.gst.treatment")}</dt><dd>{t(`assets.gst.treatments.${a.purchaseTax.itcTreatment}`)}</dd></div>
              <div><dt className="text-muted">{t("assets.gst.values")}</dt><dd className="num">{rupees(a.purchaseTax.taxable)} / {rupees(a.purchaseTax.total)}</dd></div>
              {a.purchaseTax.itcTreatment === "eligible" ? <div><dt className="text-muted">{t("assets.gst.statement")}</dt><dd className="num">{a.statementPeriods.length ? a.statementPeriods.map((p) => `${p.slice(0, 2)}/${p.slice(2)}`).join(", ") : t("assets.gst.notYet")}</dd></div> : null}
              {a.purchaseTax.itcReason ? <div><dt className="text-muted">{t("assets.gst.reason")}</dt><dd>{a.purchaseTax.itcReason}</dd></div> : null}
              {a.purchaseTax.itcEvidence ? <div><dt className="text-muted">{t("assets.gst.evidence")}</dt><dd>{a.purchaseTax.itcEvidence}</dd></div> : null}
            </dl>
          </Card>
        ) : a.purchaseTaxReviewReason === "opening_balance_no_current_itc_claim" ? <p className="text-sm text-muted">{t("assets.gst.opening")}</p> : null}
        {a.disposalTax?.s186 && Number(a.disposalTax.s186.additional) > 0 ? <p className="text-sm">{t("assets.detail.s186", { pct: a.disposalTax.s186.reductionPct, quarters: a.disposalTax.s186.quarters, reduced: rupees(a.disposalTax.s186.reducedItc), onValue: rupees(a.disposalTax.s186.taxOnValue), extra: rupees(a.disposalTax.s186.additional) })}</p> : null}
        {a.status === "disposed" && a.disposedOn ? <p className="text-sm">{t("assets.detail.disposed", { date: day(a.disposedOn), value: rupees(a.saleValue ?? 0) })} {a.disposalVoucher ? <span className="font-mono text-muted">({a.disposalVoucher})</span> : null}</p> : null}
        <Card>
          <dl className="grid gap-3 text-sm sm:grid-cols-2 xl:grid-cols-4">
            {info.filter(([, v]) => v).map(([k, v]) => <div key={k}><dt className="text-muted">{k}</dt><dd>{v}</dd></div>)}
          </dl>
        </Card>
        <Card className="p-0">
          <div className="border-b border-border px-5 py-3 font-semibold">{t("assets.detail.history")}</div>
          <table className="w-full text-sm">
            <thead><tr className="border-b border-border bg-surface-2 text-left text-xs font-semibold text-muted [&>th]:border-r [&>th]:border-rule [&>th:last-child]:border-r-0">
              <th className="px-5 py-2 font-medium">{t("assets.detail.period")}</th><th className="px-5 py-2 text-right font-medium">{t("assets.detail.days")}</th>
              <th className="px-5 py-2 font-medium">{t("assets.detail.voucher")}</th><th className="px-5 py-2 text-right font-medium">{t("assets.depreciation.total")}</th>
            </tr></thead>
            <tbody>
              {Number(a.openingAccumulated) ? <tr className="border-b border-rule [&>td]:border-r [&>td]:border-rule [&>td:last-child]:border-r-0"><td className="px-5 py-2" colSpan={3}>{t("assets.form.openingAccumulated")}</td><td className="num px-5 py-2 text-right">{rupees(a.openingAccumulated)}</td></tr> : null}
              {a.history.map((h) => (
                <tr key={`${h.from}-${h.to}`} data-key={`${h.from}-${h.to}`} className="border-b border-rule last:border-0 [&>td]:border-r [&>td]:border-rule [&>td:last-child]:border-r-0">
                  <td className="px-5 py-2">{day(h.from)} – {day(h.to)}</td><td className="num px-5 py-2 text-right">{h.days}</td>
                  <td className="px-5 py-2 font-mono text-xs">{h.voucher}</td><td className="num px-5 py-2 text-right">{rupees(h.amount)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
        {a.status === "active" && me.permissions.includes("assets.submit") ? <DisposeForm id={a.id} receivers={[...l.under("cash_in_hand", "bank_accounts", "bank_od"), ...l.under("sundry_debtors")]} homeState={home} gstRate={a.purchaseTax?.itcTreatment === "eligible" ? Number(a.purchaseTax.gstRate).toString() : "0"} /> : null}
      </div>
    </>
  );
}
