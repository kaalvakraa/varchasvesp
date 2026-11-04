import { ReceiptView, type Receipt } from "@/components/pos/ReceiptView";
import { serverApi } from "@/lib/server-api";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const r = await serverApi<Receipt>(`/pos/bills/${(await params).id}`);
  return { title: { absolute: `Receipt ${r.number}` } };
}

export default async function ReceiptPrint({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ w?: string }> }) {
  const w = (await searchParams).w;
  const paper = w === "58" || w === "a4" ? w : "80";
  return <ReceiptView paper={paper} r={await serverApi<Receipt>(`/pos/bills/${(await params).id}`)} />;
}
