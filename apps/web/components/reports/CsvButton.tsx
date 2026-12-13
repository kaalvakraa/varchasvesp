"use client";

import { useTranslations } from "next-intl";
import { downloadCsv } from "@/lib/csv";
import { Button } from "../ui";

/** A report's rows as a spreadsheet. The page builds the rows on the server, so the file holds exactly the figures on screen. */
export function CsvButton({ name, rows }: { name: string; rows: (string | number | null)[][] }) {
  const t = useTranslations();
  return <Button type="button" variant="outline" size="sm" disabled={rows.length < 2} onClick={() => downloadCsv(name, rows)}>{t("reports.exportCsv")}</Button>;
}
