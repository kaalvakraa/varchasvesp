"use client";

import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { ApiError, api } from "@/lib/client-api";
import { Alert, Button } from "@/components/ui";

export function ApproveSalesOrder({ id }: { id: string }) {
  const router = useRouter();
  const t = useTranslations();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function approve() {
    setPending(true);
    setError(null);
    try {
      await api(`/sales-orders/${id}/approve`, { body: {} });
      router.refresh();
    } catch (err) {
      const key = err instanceof ApiError ? `sales.errors.${err.code}` : "";
      setError(key && t.has(key) ? t(key) : t("auth.errors.generic"));
      setPending(false);
    }
  }

  return <div className="mt-4 space-y-2">
    {error ? <Alert>{error}</Alert> : null}
    <Button disabled={pending} onClick={approve}>{t("sales.orders.approve")}</Button>
  </div>;
}
