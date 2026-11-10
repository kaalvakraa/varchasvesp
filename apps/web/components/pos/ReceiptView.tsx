import { getTranslations } from "next-intl/server";
import { formatIndian, resolvePreferences } from "@varchasv/domain";
import { PrintButton } from "@/components/sales/PrintButton";
import { ReceiptPaper, type Paper } from "./ReceiptPaper";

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

/**
 * The receipt for a counter bill: a B2C tax invoice (or cash memo without a GSTIN) with tax by rate, for a thermal roll (80 or 58 mm) or A4.
 * Browsers do not understand a page height of "auto", so on a roll the page height is worked out from what the bill holds (a little more
 * than needed, never less, so a bill is not cut across two sheets); the printer's cutter ends the roll.
 */
export async function ReceiptView({ r, paper = "80", picker = true, prefs }: { r: Receipt; paper?: Paper; picker?: boolean; prefs?: Record<string, boolean | string> | undefined }) {
  const pf = resolvePreferences(prefs);
  const theme = String(pf["thermal.theme"]);
  const compact = theme === "compact", detailed = theme === "detailed";
  const extraLines = Number(pf["thermal.extraLines"]);
  const t = await getTranslations();
  const m = (v: string) => formatIndian(v, Number(pf["general.amountDecimals"]));
  const addr = r.branch?.address;
  const time = new Date(r.createdAt).toLocaleString("en-IN", { dateStyle: "short", timeStyle: "short", timeZone: "Asia/Kolkata" });
  const line = <div className="my-1.5 border-t border-dashed border-black" />;
  const row = (label: string, v: string, bold = false) => <div className={`flex justify-between ${bold ? "text-[14px] font-bold" : ""}`}><span>{label}</span><span className="tabular-nums">{v}</span></div>;
  const roll = paper !== "a4";
  const width = paper === "58" ? 48 : paper === "80" ? 72 : 80;
  // Millimetres: header and footer, then a line each (names wrap), payments and tax rows, and any exchange or vouchers.
  const height = Math.min(900, Math.max(100, Math.ceil(70 + r.lines.length * 11 + (r.payments.length + (r.branch?.gstin ? r.taxByRate.length : 0)) * 5 + (r.exchange ? 12 + r.exchange.lines.length * 9 : 0) + (r.promos?.vouchers?.length ?? 0) * 5 + (r.footer ? r.footer.split("\n").length * 5 : 0))));
  const sheet = roll ? `${paper === "58" ? 58 : 80}mm ${height}mm` : "A4";
  return (
    <main className={`mx-auto p-[2mm] font-mono leading-tight print:p-0 ${paper === "58" ? "text-[10px]" : "text-[11px]"}`} style={{ width: `${width}mm` }}>
      <style>{`@page { size: ${sheet}; margin: ${roll ? "2mm 0" : "10mm"} } @media print { .no-print { display: none !important } html, body { background: #fff !important; margin: 0 } * { -webkit-print-color-adjust: exact; print-color-adjust: exact } }`}</style>
      <div className="no-print mb-3 flex items-center justify-between gap-2">{picker ? <ReceiptPaper current={paper} labels={{ "80": "80 mm", "58": "58 mm", a4: "A4" }} /> : <span />}<PrintButton /></div>
      {r.status === "void" ? <p className="mb-1 border-2 border-black text-center font-bold">VOID</p> : null}
      <header className="text-center">
        <p className="text-[14px] font-bold">{r.company.name}</p>
        {addr ? <p>{[addr.line1, addr.line2, addr.city, addr.pincode].filter(Boolean).join(", ")}</p> : null}
        {r.branch?.gstin && pf["thermal.showGstin"] ? <p>GSTIN {r.branch.gstin}</p> : null}
        <p className="mt-1 font-bold">{r.branch?.gstin ? t("pos.receipt.taxInvoice") : t("pos.receipt.billOfSupply")}</p>
      </header>
      {line}
      <div className="flex justify-between"><span>{r.number}</span><span>{time}</span></div>
      {r.terminal ? <div>{r.terminal.name}</div> : null}
      {pf["thermal.showCustomer"] && (r.customerName || r.customerPhone) ? <div>{[r.customerName, r.customerPhone ? `XXXXXX${r.customerPhone.slice(6)}` : null].filter(Boolean).join(" · ")}</div> : null}
      {line}
      {r.lines.map((l) => (
        compact ? (
          <div key={l.id} className="flex justify-between gap-2"><span className="min-w-0 truncate">{Number(l.qty)} × {l.name}</span><span className="tabular-nums">{m(l.total)}</span></div>
        ) : (
          <div key={l.id} className="mb-0.5">
            <div>{l.name}{detailed && l.hsn ? <span className="ml-1 text-[0.85em]">({l.hsn})</span> : null}</div>
            <div className="flex justify-between pl-2"><span>{Number(l.qty)} × {m(l.price)}</span><span className="tabular-nums">{m(l.total)}</span></div>
          </div>
        )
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
      {r.branch?.gstin && r.taxByRate.length && pf["thermal.showTaxTable"] && !(compact && false) ? (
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
      {Array.from({ length: extraLines }, (_, i) => <p key={i} aria-hidden>&nbsp;</p>)}
    </main>
  );
}
