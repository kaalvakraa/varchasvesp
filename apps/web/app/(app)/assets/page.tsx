import { Plus } from "lucide-react";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { AssetRegister, ClassesEditor, type AssetClass, type Preset, type RegisterRow } from "@/components/assets/Assets";
import { PageHeader } from "@/components/ui";
import { serverApi, type Me } from "@/lib/server-api";

export async function generateMetadata() {
  return { title: (await getTranslations("assets.register"))("title") };
}

type Asset = RegisterRow;

export default async function AssetsPage() {
  const t = await getTranslations();
  const [assets, classes, presets, me] = await Promise.all([
    serverApi<Asset[]>("/assets"), serverApi<AssetClass[]>("/assets/classes"), serverApi<Preset[]>("/assets/presets"), serverApi<Me>("/auth/me"),
  ]);
  return (
    <>
      <PageHeader title={t("assets.register.title")} subtitle={t("assets.register.subtitle")}
        actions={me.permissions.includes("assets.create") && classes.length ? (
          <Link href="/assets/new" className="inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-on-primary hover:bg-primary-hover"><Plus className="size-4" aria-hidden />{t("assets.register.new")}</Link>
        ) : null} />
      <div className="flex flex-col gap-6">
        <AssetRegister assets={assets} />
        <ClassesEditor classes={classes} presets={presets} canEdit={me.permissions.includes("assets.edit")} />
      </div>
    </>
  );
}
