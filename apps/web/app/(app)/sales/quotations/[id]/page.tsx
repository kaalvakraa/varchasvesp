import { QuotationDetail } from "@/components/sales/QuotationDetail";
import { documentTitle } from "@/lib/server-api";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  return documentTitle(`/quotations/${encodeURIComponent((await params).id)}`);
}

export default async function QuotationPage({ params }: { params: Promise<{ id: string }> }) {
  return <QuotationDetail id={(await params).id} kind="quotations" />;
}
