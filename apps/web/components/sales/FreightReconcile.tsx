"use client";

import { useFormatter, useTranslations } from "next-intl";
import { rupees } from "@/lib/format";
import { Badge, Card } from "../ui";

export interface FreightRow {
  id: string; lrNumber: string; transporter: string; date: string; recorded: string; billed: string; expected: string; difference: string;
  transporterBill: string | null; transporterDifference: string | null; packages: number; boxCount: number | null; flags: string[]; ok: boolean;
}

/** Each consignment's freight three ways (cost on the LR, charged on, the transporter's bill) and cartons against packages, with the ones that disagree first. */
export function FreightReconcile({ rows }: { rows: FreightRow[] }) {
  const t = useTranslations("lr.reconcile");
  const format = useFormatter();
  const day = (iso: string) => format.dateTime(new Date(`${iso}T00:00:00`), { dateStyle: "medium" });
  if (!rows.length) return null;
  const bad = rows.filter((r) => !r.ok).length;
  return (
    <Card className="overflow-hidden p-0">
      <div className="border-b border-border px-4 py-3">
        <h2 className="font-semibold">{t("title")}</h2>
        <p className="mt-1 text-sm text-muted">{bad ? t("hint") : t("allClear")}</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[860px] text-sm">
          <thead className="text-left text-xs font-semibold text-muted">
            <tr className="border-b border-border bg-surface-2">
              <th className="px-3 py-1.5">LR</th><th className="px-3 py-1.5 text-right">{t("cost")}</th><th className="px-3 py-1.5 text-right">{t("expected")}</th><th className="px-3 py-1.5 text-right">{t("billed")}</th>
              <th className="px-3 py-1.5 text-right">{t("difference")}</th><th className="px-3 py-1.5 text-right">{t("bill")}</th><th className="px-3 py-1.5 text-right">{t("cartons")}</th><th className="px-3 py-1.5" />
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-b border-rule align-top last:border-0">
                <td className="px-3 py-2"><span className="font-mono text-xs">{r.lrNumber}</span><div className="text-xs text-muted">{r.transporter}, {day(r.date)}</div></td>
                <td className="num px-3 py-2 text-right">{rupees(r.recorded)}</td>
                <td className="num px-3 py-2 text-right">{rupees(r.expected)}</td>
                <td className="num px-3 py-2 text-right">{rupees(r.billed)}</td>
                <td className={`num px-3 py-2 text-right ${Number(r.difference) ? "font-medium text-danger" : ""}`}>{rupees(r.difference)}</td>
                <td className="num px-3 py-2 text-right">{r.transporterBill != null ? rupees(r.transporterBill) : "-"}</td>
                <td className="num px-3 py-2 text-right">{r.boxCount ?? "-"} / {r.packages}</td>
                <td className="px-3 py-2">
                  {r.ok ? <Badge tone="success">{t("ok")}</Badge> : <ul className="text-xs text-danger">{r.flags.map((f) => <li key={f}>{t(`flags.${f}`)}</li>)}</ul>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
