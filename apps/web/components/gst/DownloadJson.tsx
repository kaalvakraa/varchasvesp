"use client";

import { gstExportIssues, type Gstr1Json } from "@varchasv/domain";
import { Download } from "lucide-react";
import { Button } from "../ui";

export function DownloadJson({ data, filename, label, period }: { data: unknown; filename: string; label: string; period: string }) {
  const issues = gstExportIssues((data ?? {}) as Gstr1Json, period);
  if (issues.length) return <span role="status" className="max-w-sm text-sm text-danger">JSON needs review. {issues.join(" ")}</span>;
  return (
    <Button variant="outline" onClick={() => {
      const url = URL.createObjectURL(new Blob([JSON.stringify(data)], { type: "application/json" }));
      const a = Object.assign(document.createElement("a"), { href: url, download: filename });
      a.click();
      URL.revokeObjectURL(url);
    }}>
      <Download className="size-4" aria-hidden />{label}
    </Button>
  );
}
