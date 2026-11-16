"use client";

import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { Alert, Button } from "@/components/ui";
import { api } from "@/lib/client-api";
import { errorText } from "@/lib/error-text";

/** Runs every record check now and keeps the result in the history below. */
export function RunChecksButton() {
  const t = useTranslations();
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  return (
    <div className="flex flex-col items-end gap-2">
      <Button variant="outline" loading={busy} onClick={async () => {
        setBusy(true); setError(null);
        try { await api("/reports/checks/run", { body: {} }); router.refresh(); } catch (err) { setError(errorText(t, err, [])); } finally { setBusy(false); }
      }}>{busy ? t("checks.record.running") : t("checks.record.runNow")}</Button>
      {error ? <Alert>{error}</Alert> : null}
    </div>
  );
}
