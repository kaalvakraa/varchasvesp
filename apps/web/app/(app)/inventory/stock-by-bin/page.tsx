import { Grid3x3 } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { PageHeader } from "@/components/ui";
import { serverApi } from "@/lib/server-api";

interface Row { warehouse: string; bin: string; item: string; color: string | null; size: string | null; qty: string; lastMovedAt: string | null }

export async function generateMetadata() {
  return { title: (await getTranslations("bins"))("byBinTitle") };
}

/** Every bin in every godown with what it holds and when it last moved. */
export default async function StockByBinPage() {
  const t = await getTranslations("bins");
  const rows = await serverApi<Row[]>("/reports/stock-by-bin");
  return (
    <>
      <PageHeader icon={Grid3x3} title={t("byBinTitle")} subtitle={t("byBinSubtitle")} print />
      <div className="overflow-x-auto rounded-md border border-border bg-surface">
        {rows.length ? (
          <table className="w-full min-w-[640px] text-sm">
            <thead className="text-left text-xs font-semibold text-muted">
              <tr className="border-b border-border bg-surface-2"><th className="px-3 py-1.5">{t("godown")}</th><th className="px-3 py-1.5">{t("bin")}</th><th className="px-3 py-1.5">{t("item")}</th><th className="px-3 py-1.5 text-right">{t("qty")}</th><th className="px-3 py-1.5">{t("lastMoved")}</th></tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i} className="border-b border-rule last:border-0">
                  <td className="px-3 py-2">{r.warehouse}</td><td className="px-3 py-2 font-mono font-semibold">{r.bin}</td>
                  <td className="px-3 py-2">{[r.item, r.color, r.size].filter(Boolean).join(" ")}</td>
                  <td className="num px-3 py-2 text-right">{Number(r.qty).toLocaleString("en-IN", { maximumFractionDigits: 3 })}</td>
                  <td className="px-3 py-2 text-muted">{r.lastMovedAt ? new Date(r.lastMovedAt).toLocaleDateString("en-IN", { dateStyle: "medium" }) : "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : <p className="px-4 py-8 text-center text-muted">{t("byBinEmpty")}</p>}
      </div>
    </>
  );
}
