"use client";

import { AlertTriangle } from "lucide-react";
import { useTranslations } from "next-intl";
import type { SavedWarning } from "@/lib/saved-warnings";

/** Points to check that came back when a purchase document was saved (a rate that differs from the receipt, stock below zero). */
export function PurchaseWarnings({ warnings }: { warnings: SavedWarning[] }) {
  const t = useTranslations("purchase.warnings");
  const shown = [...new Map(warnings.filter((w) => t.has(w.code)).map((w) => [`${w.code}${w.lineNo ?? ""}`, w])).values()];
  if (!shown.length) return null;
  return (
    <ul className="mt-4 flex flex-col gap-2" aria-label={t("title")}>
      {shown.map((w) => (
        <li key={`${w.code}${w.lineNo ?? ""}`} role="status" className="flex items-start gap-2 rounded-lg bg-accent-soft px-3 py-2 text-sm">
          <AlertTriangle className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
          {t(w.code, { lineNo: w.lineNo ?? "" })}
        </li>
      ))}
    </ul>
  );
}
