import { getFormatter, getTranslations } from "next-intl/server";
import { Badge, Card } from "../ui";

export interface TimelineData {
  orderId: string; number: string; status: string; creditHold: boolean; deliverBy: string | null;
  entries: { at: string; kind: string; code: string; qty?: string | null; reason?: string | null; ref?: string | null; amount?: string | null; by: string | null; previousPromisedOn?: string | null; promisedOn?: string | null; invoiceRef?: string | null; lineRef?: string }[];
}

/** What happened to an order, oldest first: created, credit decisions, stock set aside or released, picking, challans and invoices. */
export async function OrderTimeline({ data }: { data: TimelineData }) {
  const t = await getTranslations();
  const f = await getFormatter();
  return (
    <Card className="mt-6">
      <div className="flex flex-wrap items-center gap-3">
        <h2 className="font-semibold">{t("orderTimeline.title")}</h2>
        {data.creditHold ? <Badge tone="warning">{t("orderTimeline.onHold")}</Badge> : null}
      </div>
      <ol className="mt-3 space-y-2.5 border-l border-border pl-4">
        {data.entries.map((e, i) => (
          <li key={`${e.at}-${e.code}-${i}`} className="relative text-sm">
            <span aria-hidden className="absolute -left-[1.3125rem] top-1.5 size-2 rounded-full bg-primary" />
            <div className="flex flex-wrap items-baseline gap-x-3">
              <span className="font-medium">{t(`orderTimeline.codes.${e.code}`)}</span>
              {e.ref ? <span className="font-mono text-xs text-muted">{e.ref}</span> : null}
              {e.invoiceRef ? <span className="font-mono text-xs text-muted">{e.invoiceRef}</span> : null}
              {e.lineRef ? <span className="text-xs text-muted">{e.lineRef}</span> : null}
              {e.promisedOn || e.previousPromisedOn ? <span className="text-xs text-muted">{e.previousPromisedOn ?? t("orderTimeline.noPreviousDate")} → {e.promisedOn ?? t("orderTimeline.noPreviousDate")}</span> : null}
              {e.qty ? <span className="num text-muted">{t("orderTimeline.pieces", { n: Number(e.qty) })}</span> : null}
              {e.amount ? <span className="num text-muted">{f.number(Number(e.amount), { style: "currency", currency: "INR" })}</span> : null}
              <span className="text-xs text-muted">{f.dateTime(new Date(e.at), { dateStyle: "medium", timeStyle: "short" })}{e.by ? ` · ${e.by}` : ""}</span>
            </div>
            {e.reason ? <p className="text-xs text-muted">{e.reason}</p> : null}
          </li>
        ))}
      </ol>
    </Card>
  );
}
