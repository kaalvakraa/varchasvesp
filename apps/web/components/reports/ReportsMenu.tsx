"use client";

import clsx from "clsx";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { activeEntry, REPORTS_MENU } from "@/lib/reports-menu";

/** The report list on the left of every Reports screen: grey group headings, the open report marked with a bar. */
export function ReportsMenu({ allowed }: { allowed: string[] }) {
  const t = useTranslations("reportsMenu");
  const path = usePathname();
  const params = useSearchParams();
  const open = activeEntry(path, params);
  const ok = new Set(allowed);
  const [expanded, setExpanded] = useState(false);

  return (
    <nav aria-label={t("title")} className="print:hidden lg:sticky lg:top-16 lg:max-h-[calc(100dvh-5rem)] lg:overflow-y-auto">
      <button type="button" className="reports-menu-toggle" aria-expanded={expanded} aria-controls="reports-menu-links" onClick={() => setExpanded(!expanded)}>
        <span>{open ? t(`i.${open.key}`) : t("title")}</span><span>{expanded ? "Hide reports" : "Browse reports"}</span>
      </button>
      <div id="reports-menu-links" className="reports-menu-links" data-expanded={expanded} onClick={(event) => { if ((event.target as HTMLElement).closest("a")) setExpanded(false); }}>
      {REPORTS_MENU.map((g) => {
        const items = g.items.filter((e) => ok.has(e.href));
        if (!items.length) return null;
        return (
          <section key={g.key} className="mb-1">
            <h2 className="bg-surface-2 px-3 py-2 text-[0.8125rem] text-muted">{t(`g.${g.key}`)}</h2>
            <ul>
              {items.map((e) => {
                const current = open === e;
                return (
                  <li key={e.href}>
                    <Link href={e.href} aria-current={current ? "page" : undefined}
                      className={clsx("block border-l-[3px] px-3 py-2 text-sm hover:bg-surface-2 focus-visible:outline-2 focus-visible:outline-primary", current ? "border-primary bg-surface-2 font-medium text-text" : "border-transparent text-text/90")}>
                      {t(`i.${e.key}`)}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
      </div>
    </nav>
  );
}
