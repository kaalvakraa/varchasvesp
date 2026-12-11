"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { Alert, Button } from "@/components/ui";
import { ApiError, api } from "@/lib/client-api";

/**
 * DEV-019: the last step of signing up, from the link mailed to the address. The business is created only when the
 * person presses the button (not on page load), so a mail scanner that opens the link does not use it up.
 */
export function ConfirmSignup({ token }: { token: string }) {
  const t = useTranslations("auth");
  const router = useRouter();
  const [error, setError] = useState<{ code: string; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  async function onConfirm() {
    setBusy(true);
    setError(null);
    try {
      await api("/auth/signup/confirm", { body: { token } });
      router.replace("/dashboard");
      router.refresh();
    } catch (err) {
      const code = err instanceof ApiError ? err.code : "generic";
      setError({ code, text: t.has(`errors.${code}`) ? t(`errors.${code}`) : t("errors.generic") });
      setBusy(false);
    }
  }

  return (
    <div className="mt-8 flex flex-col gap-4">
      {error ? <Alert>{error.text}</Alert> : null}
      {error?.code === "invalid_or_expired_link" ? (
        <Link href="/signup" className="text-sm font-medium text-primary hover:underline">{t("signup")}</Link>
      ) : null}
      {error?.code === "email_taken" ? (
        <Link href="/login" className="text-sm font-medium text-primary hover:underline">{t("login")}</Link>
      ) : null}
      <p className="text-sm text-muted">{t("signupConfirmBody")}</p>
      <Button type="button" onClick={onConfirm} disabled={busy}>{t("signupConfirmButton")}</Button>
    </div>
  );
}
