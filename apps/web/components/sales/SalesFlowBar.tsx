import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { ChevronRight } from "lucide-react";
import clsx from "clsx";
import { rupees } from "@/lib/format";
import { receivePaymentHref, stepStates, type Flow, type FlowKind } from "@/lib/sales-flow";
import { SavedBanner, type SavedAction } from "./SavedBanner";
import { serverApi } from "@/lib/server-api";

/** The trail for one document. A failure here must never stop the document itself from opening, so it returns null. */
export async function loadFlow(kind: FlowKind, id: string): Promise<Flow | null> {
  try { return await serverApi<Flow>(`/sales/flow?kind=${kind}&id=${id}`); } catch (e) {
    if (typeof (e as { digest?: unknown })?.digest === "string" && (e as { digest: string }).digest.startsWith("NEXT_")) throw e;
    return null;
  }
}

/**
 * Where this document sits in the sale: Quotation, Sales order, Delivery order, Delivery challan, Sales invoice, Payment.
 * Every document in the trail is a link, steps that were left out say so, and one line says what this document does.
 */
export async function SalesFlowBar({ flow, kind, docId, permissions }: { flow: Flow | null; kind: FlowKind; docId: string; permissions?: string[] }) {
  if (!flow) return null;
  const t = await getTranslations("salesFlow");
  const steps = stepStates(flow);
  const money = flow.money;
  const here = flow.current === "creditNote" ? flow.creditNotes.find((d) => d.id === docId) : flow.steps[flow.current].find((d) => d.id === docId);
  const can = (p: string) => !!permissions?.includes(p);
  // Just saved: what it did, and the few things people do next.
  const saved: SavedAction[] = [];
  if (here && permissions) {
    if (kind === "quotation") {
      if (can("sales.create")) saved.push({ href: `/sales/orders/new?quotationId=${docId}`, label: t("action.toOrder"), primary: true });
      saved.push({ href: `/print/quotation/${docId}`, label: t("action.printQuotation"), newTab: true });
    } else if (kind === "order") {
      if (can("sales.create")) saved.push({ href: `/sales/deliveries/new?orderId=${docId}`, label: t("action.challan"), primary: true });
      if (can("sales.create")) saved.push({ href: "/sales/orders/new", label: t("action.createAnother") });
    } else if (kind === "invoice") {
      const pay = receivePaymentHref(flow);
      if (pay && can("accounts.create")) saved.push({ href: pay, label: t("action.receivePayment"), primary: true });
      saved.push({ href: `/print/invoice/${docId}`, label: t("action.printInvoice"), newTab: true });
      if (can("sales.create")) saved.push({ href: "/sales/invoices/new", label: t("action.createAnother") });
    }
  }
  return (
    <>
      {here && permissions && (kind === "quotation" || kind === "order" || kind === "invoice") ? (
        <SavedBanner title={t(`saved.${kind}`, { number: here.number })} effect={t(`savedEffect.${kind}`, { total: rupees(here.amount ?? "0") })} nextLabel={t("whatNext")} actions={saved} dismissLabel={t("dismiss")} />
      ) : null}
    <section aria-label={t("trail")} className="mb-4 rounded-lg border border-border bg-surface">
      <ol className="flex items-stretch overflow-x-auto p-1.5">
        {steps.map(({ step, docs, state }, i) => (
          <li key={step} className="flex min-w-0 shrink-0 items-center">
            {i > 0 ? <ChevronRight className="mx-0.5 size-4 shrink-0 text-faint" aria-hidden /> : null}
            <div aria-current={state === "current" ? "step" : undefined}
              className={clsx("min-w-[7.5rem] rounded-md px-3 py-2 text-[0.9286rem] leading-tight", state === "current" ? "bg-primary-soft" : "")}>
              <div className={clsx("text-[0.8571rem]", state === "current" ? "font-semibold text-primary" : "text-muted")}>{t(`step.${step}`)}</div>
              <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5">
                {docs.length ? docs.slice(0, 2).map((d) => (
                  state === "current" && d.id === docId
                    ?<span key={d.id} className="font-mono font-medium">{d.number}</span>
                    : <Link key={d.id} href={d.href} className="font-mono text-primary hover:underline focus-visible:outline-2 focus-visible:outline-primary">{d.number}</Link>
                )) : <span className="text-faint">{state === "skipped" ? t("skipped") : t("notYet")}</span>}
                {docs.length > 2 ? <span className="text-muted">{t("andMore", { count: docs.length - 2 })}</span> : null}
              </div>
            </div>
          </li>
        ))}
      </ol>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-border px-4 py-2 text-[0.8571rem] text-muted">
        <p className="min-w-0 flex-1">{t(`does.${kind}`)}</p>
        {flow.creditNotes.length ? (
          <p>{t("creditNotes")}{" "}{flow.creditNotes.map((c, i) => <span key={c.id}>{i ? ", " : ""}<Link href={c.href} className="font-mono text-primary hover:underline">{c.number}</Link></span>)}</p>
        ) : null}
        {money.status !== "none" ? (
          <p className={clsx("font-medium", money.status === "paid" ? "text-success" : "text-text")}>
            {money.status === "paid" ? t("money.paid") : t(`money.${money.status}`, { due: rupees(money.outstanding), billed: rupees(money.billed) })}
          </p>
        ) : null}
      </div>
    </section>
    </>
  );
}
