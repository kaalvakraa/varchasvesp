import { ChevronRight, ListChecks } from "lucide-react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { Badge, Card } from "@/components/ui";
import { rupees } from "@/lib/format";

export interface WorkQueueItem { key: string; count: number; amount: string | null; severity: "info" | "warn" | "error"; href: string }
export interface WorkQueueData { profile: string; asOf: string; items: WorkQueueItem[] }

const TONE = { error: "danger", warn: "warning", info: "info" } as const;

/** What is waiting for the signed-in person's role. Every line is a screen that already exists; the list only gathers them. */
export function WorkQueue({ queue }: { queue: WorkQueueData | null }) {
  const t = useTranslations("workQueue");
  if (!queue) return null;
  return (
    <Card className="p-0">
      <div className="flex items-start gap-3 border-b border-border px-5 py-3.5">
        <ListChecks className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
        <div className="min-w-0">
          <h2 className="font-semibold">{t("title")}</h2>
          <p className="text-sm text-muted">{t("subtitle")}</p>
        </div>
      </div>
      {queue.items.length ? (
        <ul className="divide-y divide-border">
          {queue.items.map((i) => (
            <li key={i.key}>
              <Link href={i.href} className="flex items-center gap-3 px-5 py-3 text-sm transition-colors hover:bg-surface-2">
                <Badge tone={TONE[i.severity]} className="w-[4.5rem] shrink-0 justify-center">{t(`urgency.${i.severity}`)}</Badge>
                <span className="min-w-0 flex-1">{t(`items.${i.key}`, { count: i.count })}</span>
                {i.amount ? <span className="num shrink-0 font-medium">{rupees(i.amount)}</span> : null}
                <ChevronRight className="size-4 shrink-0 text-muted" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      ) : <p className="px-5 py-6 text-center text-sm text-muted">{t("empty")}</p>}
    </Card>
  );
}
