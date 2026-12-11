import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { EmptyState } from "@/components/data/states";

export async function generateMetadata() {
  return { title: (await getTranslations("noAccess"))("title") };
}

/**
 * Where a page sends someone whose role lacks the right it needs. serverApi redirects here on a 403 from the
 * API, the way it has always redirected to the sign-in page on a 401. Before this, a denial threw and the
 * reader got a blank "couldn't load", which does not say whether the record is missing or the door is shut.
 *
 * The menu can legitimately link to a screen a role cannot open, and a bookmark outlives the permission that
 * made it work, so this is an ordinary thing to meet rather than a failure: it says what happened, who can
 * change it, and leaves a way out.
 */
export default async function NoAccessPage() {
  const t = await getTranslations();
  return (
    <EmptyState
      title={t("noAccess.title")}
      hint={t("noAccess.body")}
      action={
        <Link href="/dashboard" className="inline-flex h-8 items-center rounded-md border border-border-input px-3 text-[0.8571rem] font-medium text-primary hover:bg-primary-soft">
          {t("nav.dashboard")}
        </Link>
      }
    />
  );
}
