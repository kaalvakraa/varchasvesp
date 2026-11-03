import { TaxDocument, printTitle, type PrintData } from "@/components/print/TaxDocument";
import { serverApi } from "@/lib/server-api";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  return printTitle(await serverApi<PrintData>(`/sales-invoices/${(await params).id}/print`));
}

export default async function PrintInvoicePage({ params }: { params: Promise<{ id: string }> }) {
  const d = await serverApi<PrintData>(`/sales-invoices/${(await params).id}/print?count=1`);
  return <TaxDocument d={d} kind="invoice" />;
}
