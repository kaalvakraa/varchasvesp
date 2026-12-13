"use client";

import { Plus, Trash2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { WAGE_CLAUSES, type WageClause } from "@varchasv/domain";
import { rupees } from "@/lib/format";
import { Button, Input, Select, cn, gridCellClass } from "../ui";

export interface ComponentRow {
  key: number; code: string; name: string; monthly: string; pfWage?: boolean; hra?: boolean; esiExcluded?: boolean;
  /** Its clause in the Code on Wages s.2(y) wage definition; empty for untagged (QA-D-017). */
  wageClause?: WageClause | null;
}
let nextKey = 1;
export const newRow = (r: Omit<ComponentRow, "key">): ComponentRow => ({ ...r, key: nextKey++ });
export const blankRow = () => newRow({ code: "", name: "", monthly: "" });

/** Basic 50%, HRA 20%, special allowance for the rest: a structure that meets the 50% wage rule. */
export const defaultRows = (t: (k: string) => string) => [
  newRow({ code: "BASIC", name: t("hr.salary.defaults.basic"), monthly: "", pfWage: true }),
  newRow({ code: "HRA", name: t("hr.salary.defaults.hra"), monthly: "", hra: true }),
  newRow({ code: "SPECIAL", name: t("hr.salary.defaults.special"), monthly: "" }),
];

export const toPayload = (rows: ComponentRow[]) => rows.filter((r) => r.code.trim() && r.monthly !== "").map(({ key: _k, ...r }) => ({
  code: r.code.trim().toUpperCase(), name: r.name.trim() || r.code, monthly: r.monthly, pfWage: !!r.pfWage, hra: !!r.hra, esiExcluded: !!r.esiExcluded,
  wageClause: r.pfWage ? null : r.wageClause ?? null,
}));

/**
 * Rows of salary components with the flags that decide PF, HRA exemption and ESI, and each head's clause in the s.2(y)
 * wage definition. Flat ruled rows, one line per head (the app's line-item style); F3 in the form adds a row.
 */
export function SalaryEditor({ rows, onChange }: { rows: ComponentRow[]; onChange: (rows: ComponentRow[]) => void }) {
  const t = useTranslations();
  const set = (key: number, patch: Partial<ComponentRow>) => onChange(rows.map((r) => (r.key === key ? { ...r, ...patch } : r)));
  const gross = rows.reduce((s, r) => s + (Number(r.monthly) || 0), 0);
  const flag = (r: ComponentRow, k: "pfWage" | "hra" | "esiExcluded", n: number) => (
    <td className="text-center"><input type="checkbox" checked={!!r[k]} onChange={(e) => set(r.key, { [k]: e.target.checked })} className="size-4 accent-[var(--primary)]" aria-label={`${t(`hr.salary.${k}`)} ${n}`} /></td>
  );
  return (
    <div className="flex flex-col gap-2">
      <div className="overflow-x-auto rounded-md border border-border">
        <table className="w-full min-w-[860px] text-[0.9286rem]">
          <thead>
            <tr className="border-b border-border bg-surface-2 text-left text-xs font-semibold text-muted [&>th]:border-r [&>th]:border-rule [&>th:last-child]:border-r-0">
              <th className="w-10 px-2 py-1.5 text-right">#</th>
              <th className="w-28 px-2 py-1.5">{t("hr.salary.code")}</th>
              <th className="px-2 py-1.5">{t("hr.salary.component")}</th>
              <th className="w-32 px-2 py-1.5 text-right">{t("hr.salary.monthly")}</th>
              <th className="w-24 px-2 py-1.5 text-center">{t("hr.salary.pfWage")}</th>
              <th className="w-16 px-2 py-1.5 text-center">{t("hr.salary.hra")}</th>
              <th className="w-24 px-2 py-1.5 text-center">{t("hr.salary.esiExcluded")}</th>
              <th className="w-56 px-2 py-1.5" title={t("hr.salary.wageClauseHint")}>{t("hr.salary.wageClause")}</th>
              <th className="w-10" aria-hidden />
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={r.key} data-key={r.key} className="border-b border-rule last:border-0 [&>td]:border-r [&>td]:border-rule [&>td:last-child]:border-r-0">
                <td className="px-2 text-right text-xs text-muted">{i + 1}</td>
                <td className="p-0"><Input value={r.code} onChange={(e) => set(r.key, { code: e.target.value.toUpperCase() })} maxLength={12} className={cn(gridCellClass, "font-mono uppercase")} aria-label={`${t("hr.salary.code")} ${i + 1}`} /></td>
                <td className="p-0"><Input value={r.name} onChange={(e) => set(r.key, { name: e.target.value })} maxLength={40} className={gridCellClass} aria-label={`${t("hr.salary.component")} ${i + 1}`} /></td>
                <td className="p-0"><Input value={r.monthly} onChange={(e) => set(r.key, { monthly: e.target.value })} inputMode="decimal" pattern="\d+(\.\d{1,2})?" className={cn(gridCellClass, "num text-right")} aria-label={`${t("hr.salary.monthly")} ${i + 1}`} /></td>
                {flag(r, "pfWage", i + 1)}{flag(r, "hra", i + 1)}{flag(r, "esiExcluded", i + 1)}
                <td className="p-0">
                  {/* Basic/DA is wages proper, so it takes no clause. */}
                  <Select value={r.pfWage ? "wages" : r.wageClause ?? ""} disabled={!!r.pfWage} onChange={(e) => set(r.key, { wageClause: (e.target.value || null) as WageClause | null })}
                    className={gridCellClass} aria-label={`${t("hr.salary.wageClause")} ${i + 1}`}>
                    <option value="">{t(r.hra ? "hr.salary.clauses.untaggedHra" : "hr.salary.clauses.untagged")}</option>
                    {WAGE_CLAUSES.map((c) => <option key={c} value={c}>{t(`hr.salary.clauses.${c}`)}</option>)}
                  </Select>
                </td>
                <td className="text-center">
                  {rows.length > 1 ? (
                    <button type="button" onClick={() => onChange(rows.filter((x) => x.key !== r.key))} className="p-1.5 text-muted hover:text-danger" title={t("common.remove")}>
                      <Trash2 className="size-4" aria-hidden /><span className="sr-only">{t("common.remove")}</span>
                    </button>
                  ) : null}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Button type="button" variant="ghost" className="-ml-3" onClick={() => onChange([...rows, blankRow()])} title="F3"><Plus className="size-4" aria-hidden />{t("hr.salary.add")}</Button>
        <p className="text-sm"><span className="text-muted">{t("hr.salary.gross")}:</span> <span className="num font-semibold">{rupees(gross.toFixed(2))}</span>
          <span className="ml-3 text-muted">{t("hr.salary.annual")}:</span> <span className="num">{rupees((gross * 12).toFixed(2))}</span></p>
      </div>
    </div>
  );
}
