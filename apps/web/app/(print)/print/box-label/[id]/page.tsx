import { getTranslations } from "next-intl/server";
import { PrintButton } from "@/components/sales/PrintButton";
import { serverApi } from "@/lib/server-api";
import { PrintSetup } from "@/components/print/PrintSetup";

interface Data {
  invoice: { number: string; date: string; customerName: string; cartons?: number | null; lines: { id: string; itemName: string; qty: string; kind: string }[] };
  company: { name: string; legalName: string | null };
}

export async function generateMetadata() {
  return { title: { absolute: "Box label" } };
}

/** What is in the consignment, on a label to stick on the box and to reprint if it is lost: items and pieces, the party, and the box number to write in. */
export default async function BoxLabelPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ box?: string }> }) {
  const d = await serverApi<Data>(`/sales-invoices/${(await params).id}/print`);
  const q = await searchParams;
  const t = await getTranslations("boxLabel");
  const goods = d.invoice.lines.filter((l) => l.kind === "goods");
  const pieces = goods.reduce((s, l) => s + Number(l.qty), 0);
  const n = Math.max(1, d.invoice.cartons ?? 1);
  const only = Number(q.box);
  const boxes = only >= 1 && only <= n ? [only] : Array.from({ length: n }, (_, i) => i + 1);
  return (
    <main className="mx-auto max-w-[210mm] bg-white p-6 text-black print:max-w-none print:p-0"><PrintSetup size="A4" />
      <div className="mb-4 print:hidden"><PrintButton /><p className="mt-2 text-sm text-gray-600">{t("help", { n })}</p></div>
      {boxes.map((b) => (
        <section key={b} className="mb-4 break-inside-avoid border-2 border-black p-4 text-[13px]" style={{ breakAfter: "page" }}>
          <div className="flex items-start justify-between border-b border-black pb-2">
            <div><p className="text-lg font-bold">{d.invoice.customerName}</p><p className="font-mono text-xs">{d.invoice.number}</p></div>
            <p className="text-4xl font-bold">{t("box", { i: b, n })}</p>
          </div>
          <table className="mt-2 w-full"><tbody>{goods.map((l) => <tr key={l.id} className="border-b border-gray-300"><td className="py-1">{l.itemName}</td><td className="py-1 text-right tabular-nums">{Number(l.qty)}</td></tr>)}</tbody>
            <tfoot><tr className="font-semibold"><td className="pt-2">{t("pieces")}</td><td className="pt-2 text-right tabular-nums">{pieces}</td></tr></tfoot></table>
          <p className="mt-3 text-xs">{t("from")}: {d.company.legalName ?? d.company.name} · {t("packedBy")}: ____________</p>
        </section>
      ))}
    </main>
  );
}
