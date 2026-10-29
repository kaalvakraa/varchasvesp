import { ReceiptView, type Receipt } from "@/components/pos/ReceiptView";
import { serverApi } from "@/lib/server-api";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const r = await serverApi<Receipt>(`/pos/bills/${(await params).id}`);
  return { title: { absolute: `Receipt ${r.number}` } };
}

export default async function ReceiptPrint({ params }: { params: Promise<{ id: string }> }) {
  return <ReceiptView r={await serverApi<Receipt>(`/pos/bills/${(await params).id}`)} />;
}
