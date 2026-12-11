import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { EmptyState } from "@/components/data/states";

/**
 * A record that is not there. serverApi calls notFound() when the API answers 404, so the reader gets this
 * page and the browser gets the 404 the API already said. Throwing instead, as it used to, turned the API's
 * own "not_found" into an HTTP 500: a stale link read as a broken server.
 *
 * It sits in the (app) group so it keeps the shell, and it uses no copy of its own.
 */
export default async function AppNotFound() {
  const t = await getTranslations();
  return (
    <EmptyState
      title={t("common.nothingFound")}
      action={
        <Link href="/dashboard" className="inline-flex h-8 items-center rounded-md border border-border-input px-3 text-[0.8571rem] font-medium text-primary hover:bg-primary-soft">
          {t("nav.dashboard")}
        </Link>
      }
    />
  );
}
