"use client";

import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { api } from "@/lib/client-api";
import { errorText } from "@/lib/error-text";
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
      setError(errorText(t, err, ["sales.errors"]));
      setPending(false);
    }
  }

  return <div className="mt-4 space-y-2">
    {error ? <Alert>{error}</Alert> : null}
    <Button disabled={pending} onClick={approve}>{t("sales.orders.approve")}</Button>
  </div>;
}
