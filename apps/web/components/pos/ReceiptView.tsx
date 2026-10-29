import { getTranslations } from "next-intl/server";
import { formatIndian } from "@varchasv/domain";
import { PrintButton } from "@/components/sales/PrintButton";

export interface Receipt {
  id: string; number: string; date: string; createdAt: string; status: string; customerPhone: string | null; customerName: string | null;
  taxable: string; cgst: string; sgst: string; cess: string; discount: string; roundOff: string; total: string; change: string;
  payments: { mode: string; amount: string; reference?: string }[];
  taxByRate: { rate: string; taxable: string; cgst: string; sgst: string; cess: string }[];
  loyaltyEarned: number; loyaltyRedeemed: number; loyaltyBalance: number | null;
  lines: { id: string; name: string; hsn: string | null; qty: string; price: string; total: string }[];
  terminal: { code: string; name: string } | null; footer: string | null;
  promos?: { vouchers?: { code: string; amount: string }[] };
  exchange?: { number: string; against: string | null; total: string; lines: { name: string; qty: string; total: string }[]; creditCode: string | null; creditLeft: string } | null;
  company: { name: string }; branch: { gstin: string | null; address: { line1?: string; line2?: string; city?: string; pincode?: string } | null; stateCode: string } | null;
}

/** 80 mm thermal receipt: a B2C tax invoice (or cash memo without a GSTIN) with tax by rate. */
export async function ReceiptView({ r }: { r: Receipt }) {
  const t = await getTranslations();
  const m = (v: string) => formatIndian(v);
  const addr = r.branch?.address;
  const time = new Date(r.createdAt).toLocaleString("en-IN", { dateStyle: "short", timeStyle: "short", timeZone: "Asia/Kolkata" });
  const line = <div className="my-1.5 border-t border-dashed border-black" />;
  const row = (label: string, v: string, bold = false) => <div className={`flex justify-between ${bold ? "text-[14px] font-bold" : ""}`}><span>{label}</span><span className="tabular-nums">{v}</span></div>;
  return (
    <main className="mx-auto w-[72mm] p-[2mm] font-mono text-[11px] leading-tight print:p-0">
      <style>{`@page { size: 80mm auto; margin: 4mm } @media print { .no-print { display: none } }`}</style>
      <div className="no-print mb-3 flex justify-end"><PrintButton /></div>
      {r.status === "void" ? <p className="mb-1 border-2 border-black text-center font-bold">VOID</p> : null}
      <header className="text-center">
        <p className="text-[14px] font-bold">{r.company.name}</p>
        {addr ? <p>{[addr.line1, addr.line2, addr.city, addr.pincode].filter(Boolean).join(", ")}</p> : null}
        {r.branch?.gstin ? <p>GSTIN {r.branch.gstin}</p> : null}
        <p className="mt-1 font-bold">{r.branch?.gstin ? t("pos.receipt.taxInvoice") : t("pos.receipt.billOfSupply")}</p>
      </header>
      {line}
      <div className="flex justify-between"><span>{r.number}</span><span>{time}</span></div>
      {r.terminal ? <div>{r.terminal.name}</div> : null}
      {r.customerName || r.customerPhone ? <div>{[r.customerName, r.customerPhone ? `XXXXXX${r.customerPhone.slice(6)}` : null].filter(Boolean).join(" · ")}</div> : null}
      {line}
      {r.lines.map((l) => (
        <div key={l.id} className="mb-0.5">
          <div>{l.name}</div>
          <div className="flex justify-between pl-2"><span>{Number(l.qty)} × {m(l.price)}</span><span className="tabular-nums">{m(l.total)}</span></div>
        </div>
      ))}
      {r.exchange ? (
        <>
          {line}
          <div className="font-bold">{t("exchange.receiptReturned", { number: r.exchange.against ?? "" })}</div>
          {r.exchange.lines.map((l, i) => (
            <div key={i} className="flex justify-between pl-2"><span>{l.name} × {Number(l.qty)}</span><span className="tabular-nums">-{m(l.total)}</span></div>
          ))}
        </>
      ) : null}
      {line}
      {Number(r.discount) ? row(t("pos.billing.discount"), `-${m(r.discount)}`) : null}
      {Number(r.roundOff) ? row(t("pos.billing.roundOff"), r.roundOff) : null}
      {row(t("pos.billing.total"), `₹ ${m(r.total)}`, true)}
      {r.promos?.vouchers?.map((v) => <div key={v.code}>{row(t("pos.promo.voucher", { code: v.code }), m(v.amount))}</div>)}
      {r.payments.map((p, i) => <div key={i}>{row(`${t(`pos.billing.modes.${p.mode}`)}${p.reference ? ` ${p.reference}` : ""}`, m(p.amount))}</div>)}
      {Number(r.change) ? row(t("pos.billing.change"), m(r.change)) : null}
      {r.exchange?.creditCode ? <div className="mt-1">{t("exchange.receiptCredit", { amount: m(r.exchange.creditLeft), code: r.exchange.creditCode })}</div> : null}
      {r.branch?.gstin && r.taxByRate.length ? (
        <>
          {line}
          <table className="w-full">
            <thead><tr><th className="text-left">GST%</th><th className="text-right">{t("pos.billing.taxable")}</th><th className="text-right">CGST</th><th className="text-right">SGST</th></tr></thead>
            <tbody>
              {r.taxByRate.map((x) => (
                <tr key={x.rate}><td>{Number(x.rate)}</td><td className="text-right tabular-nums">{m(x.taxable)}</td><td className="text-right tabular-nums">{m(x.cgst)}</td><td className="text-right tabular-nums">{m(x.sgst)}</td></tr>
              ))}
            </tbody>
          </table>
          {Number(r.cess) ? row("Cess", m(r.cess)) : null}
        </>
      ) : null}
      {r.loyaltyEarned || r.loyaltyRedeemed ? (
        <>{line}<p>{t("pos.receipt.pointsEarned", { points: r.loyaltyEarned, balance: r.loyaltyBalance ?? 0 })}</p></>
      ) : null}
      {line}
      {r.footer ? <p className="text-center whitespace-pre-line">{r.footer}</p> : null}
      <p className="text-center">{t("pos.receipt.thanks")}</p>
    </main>
  );
}
