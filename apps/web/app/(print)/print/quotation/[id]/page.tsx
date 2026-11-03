import { TaxDocument, printTitle, type PrintData } from "@/components/print/TaxDocument";
import { serverApi } from "@/lib/server-api";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  return printTitle(await serverApi<PrintData>(`/quotations/${(await params).id}/print`));
}

export default async function PrintQuotationPage({ params }: { params: Promise<{ id: string }> }) {
  const d = await serverApi<PrintData>(`/quotations/${(await params).id}/print?count=1`);
  return <TaxDocument d={d} kind={d.invoice.kind === "proforma" ? "proforma" : "quotation"} />;
}
