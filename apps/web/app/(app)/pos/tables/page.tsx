import { getTranslations } from "next-intl/server";
import { Tables, type PosTable } from "@/components/pos/Tables";
import { PageHeader } from "@/components/ui";
import { posData } from "@/lib/pos";
import { serverApi } from "@/lib/server-api";

export async function generateMetadata() {
  return { title: (await getTranslations("pos.tables"))("title") };
}

export default async function TablesPage() {
  const t = await getTranslations();
  const [d, tables] = await Promise.all([posData(), serverApi<PosTable[]>("/pos/tables")]);
  return (
    <>
      <PageHeader title={t("pos.tables.title")} />
      <Tables tables={tables} terminals={d.terminals} items={d.items} settings={d.settings} customers={d.customers} />
    </>
  );
}
