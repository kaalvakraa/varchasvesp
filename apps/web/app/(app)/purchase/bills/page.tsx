import { getTranslations } from "next-intl/server";
import { DocList } from "@/components/purchase/DocList";

export async function generateMetadata() {
  return { title: (await getTranslations("purchase.bills"))("title") };
}

export default async function Page({ searchParams }: { searchParams: Promise<{ from?: string; to?: string; supplierId?: string; creditNote?: string; creditNoteAmount?: string }> }) {
  const { from, to, supplierId, creditNote, creditNoteAmount } = await searchParams;
  const note = creditNote ? { ref: creditNote.slice(0, 60), ...(creditNoteAmount && /^\d+(\.\d{1,2})?$/.test(creditNoteAmount) ? { amount: creditNoteAmount } : {}) } : undefined;
  return <DocList kind="bills" from={from} to={to} {...(supplierId ? { supplierId } : {})} {...(note ? { creditNote: note } : {})} />;
}
