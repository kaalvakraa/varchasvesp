import { ReceiptView, type Receipt } from "@/components/pos/ReceiptView";
import { serverApi } from "@/lib/server-api";

const loadPrefs = () => serverApi<Record<string, boolean | string>>("/settings/preferences").catch(() => undefined);

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const r = await serverApi<Receipt>(`/pos/bills/${(await params).id}`);
  return { title: { absolute: `Receipt ${r.number}` } };
}

export default async function ReceiptPrint({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ w?: string }> }) {
  const w = (await searchParams).w;
  const prefs = await loadPrefs();
  // The roll chosen in Settings is the starting point; the picker on the receipt can still change it.
  const paper = w === "58" || w === "a4" || w === "80" ? w : prefs?.["thermal.paper"] === "58" ? "58" : "80";
  return <ReceiptView paper={paper} prefs={prefs} r={await serverApi<Receipt>(`/pos/bills/${(await params).id}`)} />;
}
