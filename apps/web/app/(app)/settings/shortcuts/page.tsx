import { getTranslations } from "next-intl/server";
import { ShortcutSettings } from "@/components/shortcuts/ShortcutSettings";
import { PageHeader } from "@/components/ui";

export async function generateMetadata() {
  return { title: (await getTranslations("shortcuts.settings"))("title") };
}

/** Every keyboard shortcut in the app, with a way to change the ones that can be changed. Personal: kept in this browser. */
export default async function ShortcutsPage() {
  const t = await getTranslations("shortcuts.settings");
  return (
    <>
      <PageHeader title={t("title")} subtitle={t("subtitle")} />
      <ShortcutSettings />
    </>
  );
}
