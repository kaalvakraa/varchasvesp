import { getTranslations } from "next-intl/server";
import QRCode from "qrcode";
import { ACCENT_COLOURS, amountInWords, dec, devanagari, findState, formatIndian, resolvePreferences, wordsLang } from "@varchasv/domain";
import { PrintButton } from "@/components/sales/PrintButton";

interface Line {
  id: string; itemName: string; itemNameHi: string | null; hsn: string | null; uom: string; qty: string; rate: string; discount: string; headerDiscount?: string; gstRate: string;
  taxable: string; cgst: string; sgst: string; utgst: string; igst: string; cess: string; total: string;
}
export interface PrintData {
  invoice: {
    number: string; date: string; dueOn?: string | null; validUntil?: string; customerName: string; customerGstin: string | null; placeOfSupply: string; supplyKind: string;
    lut: boolean; cartons?: number | null; headerDiscounts?: { kind: "special" | "cash"; pct: string; amount: string }[]; earlyPayPct?: string | null; earlyPayDays?: number | null; reverseCharge?: boolean; terms?: string | null; kind?: string; advanceDue?: string | null;
    billingAddress: { line1?: string; city?: string; pincode?: string; stateCode?: string }; shippingAddress?: { line1?: string; city?: string; pincode?: string } | null;
    taxable: string; cgst: string; sgst: string; utgst: string; igst: string; cess: string; roundOff?: string; total: string; status: string;
    irn?: string | null; ackNo?: string | null; ackDate?: string | null; signedQr?: string | null; ewbNo?: string | null; ewbStatus?: string; lines: Line[];
  };
  company: { name: string; legalName: string | null; pan: string | null };
  branch: { gstin: string | null; stateCode: string; address: { line1?: string; line2?: string; city?: string; pincode?: string } };
  settings: { bilingualPrint: boolean; printLanguage?: string; invoiceTerms: string | null; bankDetails: string | null };
}

/** The tab title becomes the file name when the document is saved as a PDF. */
export const printTitle = (d: PrintData) => ({ title: { absolute: `${d.invoice.number.replaceAll("/", "-")} ${d.invoice.customerName}` } });

/**
 * A4 tax invoice (Rule 46), quotation or proforma invoice: supplier and buyer GSTIN, place of supply, HSN, taxable
 * value and tax by rate, amount in words, and for an e-invoice the IRN with its signed QR code.
 * Labels in English with the second print language (Hindi by default) alongside when bilingual printing is on.
 */
export async function TaxDocument({ d, kind, prefs }: { d: PrintData; kind: "invoice" | "quotation" | "proforma"; prefs?: Record<string, boolean | string> | undefined }) {
  // What the business chose on the Settings screen: what to show, the paper and the colour. A page without a signed-in reader (the shared link) prints the defaults.
  const pf = resolvePreferences(prefs);
  const accent = ACCENT_COLOURS[String(pf["print.accent"])] ?? null;
  const paper = String(pf["print.paper"]), landscape = pf["print.orientation"] === "landscape";
  const widthMm = paper === "A5" ? (landscape ? 210 : 148) : landscape ? 297 : 210;
  const en = await getTranslations({ locale: "en" });
  const second = d.settings.printLanguage ?? "hi";
  const hi = await getTranslations({ locale: second });
  const inv = d.invoice;
  const quote = kind !== "invoice";
  const proforma = kind === "proforma";
  const bi = d.settings.bilingualPrint;
  const L = (key: string, values?: Record<string, string>) => (bi ? `${en(key, values)} / ${hi(key, values)}` : en(key, values));
  const state = (code: string) => findState(code)?.name ?? code;
  // Indian date style (30 Sept 2026) whatever the reader's language.
  const dateFmt = new Intl.DateTimeFormat("en-IN", { day: "2-digit", month: "short", year: "numeric", timeZone: "Asia/Kolkata" });
  const date = (iso: string) => dateFmt.format(new Date(`${iso}T00:00:00+05:30`));
  const qr = inv.signedQr ? await QRCode.toString(inv.signedQr, { type: "svg", margin: 0, errorCorrectionLevel: "L" }) : null;
  const intra = inv.supplyKind === "intra";
  const utgst = dec(inv.utgst).gt(0);
  const terms = (quote ? inv.terms : null) ?? d.settings.invoiceTerms;

  // Tax summary by rate, as auditors expect on a GST invoice.
  const byRate = new Map<string, { taxable: ReturnType<typeof dec>; cgst: ReturnType<typeof dec>; sgst: ReturnType<typeof dec>; igst: ReturnType<typeof dec>; cess: ReturnType<typeof dec> }>();
  for (const l of inv.lines) {
    const k = String(Number(l.gstRate));
    const r = byRate.get(k) ?? { taxable: dec(0), cgst: dec(0), sgst: dec(0), igst: dec(0), cess: dec(0) };
    byRate.set(k, { taxable: r.taxable.plus(l.taxable), cgst: r.cgst.plus(l.cgst), sgst: r.sgst.plus(l.sgst).plus(l.utgst), igst: r.igst.plus(l.igst), cess: r.cess.plus(l.cess) });
  }
  const decimals = Number(pf["general.amountDecimals"]);
  const money = (v: string | ReturnType<typeof dec>) => formatIndian(v, decimals);
  const clean = pf["print.theme"] === "clean";
  const th = clean ? "border-b-2 border-black/70 px-2 py-1 text-left font-semibold" : "border border-black/60 px-2 py-1 text-left font-semibold";
  const thStyle = accent ? { backgroundColor: accent, color: "#fff", borderColor: accent } : undefined;
  const td = clean ? "border-b border-black/15 px-2 py-1 align-top" : "border border-black/60 px-2 py-1 align-top";
  const num = `${td} text-right tabular-nums`;

  return (
    <main className="mx-auto p-[10mm] text-[11px] leading-snug print:p-0" style={{ maxWidth: `${widthMm}mm` }}>
      <style>{`@page { size: ${paper} ${landscape ? "landscape" : "portrait"}; margin: 10mm } @media print { .no-print { display: none } }`}</style>
      <div className="no-print mb-4 flex justify-end"><PrintButton /></div>
      {inv.status === "cancelled" ? <p className="mb-2 border-2 border-red-700 p-1 text-center text-base font-bold text-red-700">CANCELLED</p> : null}

      <header className={`flex items-start justify-between gap-6 pb-3 ${clean ? "border-b" : "border-b-2"}`} style={{ borderColor: accent ?? "#000" }}>
        <div>
          {pf["print.showCompany"] ? <h1 className="text-xl font-bold" style={accent ? { color: accent } : undefined}>{d.company.legalName ?? d.company.name}</h1> : null}
          {pf["print.showAddress"] ? <>
            <p>{[d.branch.address.line1, d.branch.address.line2, d.branch.address.city, d.branch.address.pincode].filter(Boolean).join(", ")}</p>
            <p>{state(d.branch.stateCode)} ({d.branch.stateCode})</p>
          </> : null}
          {pf["print.showGstin"] && d.branch.gstin ? <p className="font-semibold">GSTIN: {d.branch.gstin}</p> : null}
          {pf["print.showPan"] && d.company.pan ? <p>PAN: {d.company.pan}</p> : null}
        </div>
        <div className="text-right">
          <p className={`font-bold ${clean ? "text-2xl tracking-wide" : "text-lg"}`} style={clean && accent ? { color: accent } : undefined}>{L(proforma ? "print.proforma" : quote ? "print.quotation" : "print.taxInvoice")}</p>
          {quote ? null : <p className="italic">{en("print.original")}</p>}
          {qr ? <div className="mt-2 ml-auto size-28" dangerouslySetInnerHTML={{ __html: qr }} /> : null}
        </div>
      </header>

      {inv.irn ? (
        <section className="border-b border-black/60 py-1 font-mono text-[9px]">
          IRN: {inv.irn} · Ack No: {inv.ackNo} · Ack Date: {inv.ackDate ? new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" }).format(new Date(inv.ackDate)) : ""}
          {inv.ewbNo && inv.ewbStatus === "active" ? ` · EWB: ${inv.ewbNo}` : ""}
        </section>
      ) : null}

      <section className="grid grid-cols-2 gap-4 py-3">
        <div>
          <p className="font-semibold">{L(quote && !proforma ? "print.quotedTo" : "print.billTo")}</p>
          <p className="text-sm font-bold">{inv.customerName}</p>
          <p>{[inv.billingAddress.line1, inv.billingAddress.city, inv.billingAddress.pincode].filter(Boolean).join(", ")}</p>
          {inv.customerGstin ? <p className="font-semibold">GSTIN: {inv.customerGstin}</p> : null}
          {inv.shippingAddress?.line1 ? (
            <>
              <p className="mt-2 font-semibold">{L("print.shipTo")}</p>
              <p>{[inv.shippingAddress.line1, inv.shippingAddress.city, inv.shippingAddress.pincode].filter(Boolean).join(", ")}</p>
            </>
          ) : null}
        </div>
        <table className="self-start">
          <tbody>
            <tr><td className="pr-3 font-semibold">{L(proforma ? "print.proformaNo" : quote ? "print.quotationNo" : "print.invoiceNo")}</td><td className="font-mono">{inv.number}</td></tr>
            <tr><td className="pr-3 font-semibold">{L(proforma ? "print.proformaDate" : quote ? "print.quotationDate" : "print.invoiceDate")}</td><td>{date(inv.date)}</td></tr>
            {inv.validUntil ? <tr><td className="pr-3 font-semibold">{L("sales.quotations.validUntil")}</td><td>{date(inv.validUntil)}</td></tr> : null}
            {inv.dueOn ? <tr><td className="pr-3 font-semibold">{L("sales.invoices.dueOn")}</td><td>{date(inv.dueOn)}</td></tr> : null}
            <tr><td className="pr-3 font-semibold">{L("sales.placeOfSupply")}</td><td>{state(inv.placeOfSupply)} ({inv.placeOfSupply})</td></tr>
            {quote ? null : <tr><td className="pr-3 font-semibold">{en("print.reverseCharge")}</td><td>{inv.reverseCharge ? "Yes" : "No"}</td></tr>}
          </tbody>
        </table>
      </section>

      <table className="w-full border-collapse">
        <thead>
          <tr>
            <th className={th} style={thStyle}>{en("print.sno")}</th>
            <th className={th} style={thStyle}>{L("purchase.item")}</th>
            <th className={th} style={thStyle}>{en("print.hsn")}</th>
            <th className={`${th} text-right`} style={thStyle}>{L("purchase.qty")}</th>
            <th className={`${th} text-right`} style={thStyle}>{L("purchase.rate")}</th>
            <th className={`${th} text-right`} style={thStyle}>{en("purchase.discount")}</th>
            <th className={`${th} text-right`} style={thStyle}>{en("purchase.taxable")}</th>
            <th className={`${th} text-right`} style={thStyle}>GST</th>
            <th className={`${th} text-right`} style={thStyle}>{L("purchase.amount")}</th>
          </tr>
        </thead>
        <tbody>
          {inv.lines.map((l, i) => (
            <tr key={l.id}>
              <td className={td}>{i + 1}</td>
              <td className={td}>{l.itemName}{bi && l.itemNameHi && devanagari(second) ? <span className="block">{l.itemNameHi}</span> : null}</td>
              <td className={`${td} font-mono`}>{l.hsn}</td>
              <td className={num}>{Number(l.qty).toLocaleString("en-IN", { maximumFractionDigits: 3 })} {l.uom}</td>
              <td className={num}>{money(l.rate)}</td>
              <td className={num}>{Number(l.discount) - Number(l.headerDiscount ?? 0) > 0 ? money(String(Number(l.discount) - Number(l.headerDiscount ?? 0))) : ""}</td>
              <td className={num}>{money(l.taxable)}</td>
              <td className={num}>{Number(l.gstRate)}%</td>
              <td className={num}>{money(l.total)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {(inv.headerDiscounts ?? []).length ? (
        <div className="mt-2 text-xs">
          {(inv.headerDiscounts ?? []).map((h) => <p key={h.kind} className="flex justify-between gap-6"><span>{en(`print.billDiscount.${h.kind}`, { pct: String(Number(h.pct)) })}</span><span className="num">{money(h.amount)}</span></p>)}
        </div>
      ) : null}
      {inv.earlyPayPct && inv.earlyPayDays ? <p className="mt-2 text-xs">{en("print.earlyPay", { pct: String(Number(inv.earlyPayPct)), days: String(inv.earlyPayDays) })}</p> : null}

      <section className="mt-3 grid grid-cols-[1fr_auto] gap-6">
        <div>
          {pf["print.showTaxSummary"] ? <>
          <p className="font-semibold">{L("print.taxSummary")}</p>
          <table className="mt-1 border-collapse">
            <thead>
              <tr>
                <th className={th}>{en("print.rate")}</th>
                <th className={`${th} text-right`}>{en("purchase.taxable")}</th>
                {intra ? <><th className={`${th} text-right`}>CGST</th><th className={`${th} text-right`}>{utgst ? "UTGST" : "SGST"}</th></> : <th className={`${th} text-right`}>IGST</th>}
                {dec(inv.cess).gt(0) ? <th className={`${th} text-right`}>Cess</th> : null}
              </tr>
            </thead>
            <tbody>
              {[...byRate.entries()].sort((a, b) => Number(a[0]) - Number(b[0])).map(([rate, r]) => (
                <tr key={rate}>
                  <td className={td}>{rate}%</td>
                  <td className={num}>{money(r.taxable)}</td>
                  {intra ? <><td className={num}>{money(r.cgst)}</td><td className={num}>{money(r.sgst)}</td></> : <td className={num}>{money(r.igst)}</td>}
                  {dec(inv.cess).gt(0) ? <td className={num}>{money(r.cess)}</td> : null}
                </tr>
              ))}
            </tbody>
          </table>
          </> : null}
          {inv.cartons ? <p className="mt-3"><span className="font-semibold">{L("print.cartons")}:</span> {inv.cartons}</p> : null}
          {pf["print.showWords"] ? <>
            <p className="mt-3 font-semibold">{L("print.amountInWords")}</p>
            <p>{amountInWords(inv.total, "en")}</p>
            {bi && wordsLang(second) !== "en" ? <p>{amountInWords(inv.total, wordsLang(second))}</p> : null}
          </> : null}
          {inv.supplyKind === "export" && inv.lut ? <p className="mt-2 font-semibold">{en("print.exportLut")}</p> : null}
        </div>
        <table className="self-start border-collapse">
          <tbody>
            <tr><td className={td}>{en("purchase.taxable")}</td><td className={num}>{money(inv.taxable)}</td></tr>
            {dec(inv.cgst).gt(0) ? <tr><td className={td}>CGST</td><td className={num}>{money(inv.cgst)}</td></tr> : null}
            {dec(inv.sgst).gt(0) ? <tr><td className={td}>SGST</td><td className={num}>{money(inv.sgst)}</td></tr> : null}
            {utgst ? <tr><td className={td}>UTGST</td><td className={num}>{money(inv.utgst)}</td></tr> : null}
            {dec(inv.igst).gt(0) ? <tr><td className={td}>IGST</td><td className={num}>{money(inv.igst)}</td></tr> : null}
            {dec(inv.cess).gt(0) ? <tr><td className={td}>Cess</td><td className={num}>{money(inv.cess)}</td></tr> : null}
            {inv.roundOff && !dec(inv.roundOff).isZero() ? <tr><td className={td}>{en("calc.roundOff")}</td><td className={num}>{money(inv.roundOff)}</td></tr> : null}
            <tr className="text-sm font-bold"><td className={td}>{L("purchase.total")}</td><td className={num}>₹ {money(inv.total)}</td></tr>
            {proforma && inv.advanceDue ? <tr className="font-semibold"><td className={td}>{L("sales.proformas.advanceDue")}</td><td className={num}>₹ {money(inv.advanceDue)}</td></tr> : null}
          </tbody>
        </table>
      </section>

      <footer className="mt-6 grid grid-cols-2 gap-6 border-t border-black/60 pt-3">
        <div className="whitespace-pre-line">
          {pf["print.showBank"] && d.settings.bankDetails ? <><p className="font-semibold">{L("print.bank")}</p><p>{d.settings.bankDetails}</p></> : null}
          {pf["print.showTerms"] && terms ? <><p className="mt-2 font-semibold">{L("print.terms")}</p><p>{terms}</p></> : null}
        </div>
        {pf["print.showSignatory"] ? (
          <div className="text-right">
            <p className="font-semibold">{en("print.forCompany", { company: d.company.legalName ?? d.company.name })}</p>
            <p className="mt-12">{L("print.signatory")}</p>
          </div>
        ) : <div />}
      </footer>
      <p className="mt-4 text-center text-[9px] text-black/60">{en(proforma ? "print.computerGeneratedProforma" : quote ? "print.computerGeneratedQuote" : "print.computerGenerated")}</p>
    </main>
  );
}
