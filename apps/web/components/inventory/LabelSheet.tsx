"use client";

import { ean13Modules } from "@/lib/barcode";

/** Label stock the shop prints on; sizes in millimetres. */
export const TEMPLATES = {
  roll50x25: { w: 50, h: 25, cols: 1, pageW: 50, pageH: 25 },
  roll38x25x2: { w: 38, h: 25, cols: 2, pageW: 80, pageH: 25, gapX: 2, marginX: 1 },
  a4x65: { w: 38.1, h: 21.2, cols: 5, rows: 13, pageW: 210, pageH: 297, gapX: 2.5, marginX: 4.7, marginY: 10.7 },
  tag50x75: { w: 50, h: 75, cols: 1, pageW: 50, pageH: 75 },
} as const;
export type TemplateKey = keyof typeof TEMPLATES;

export interface LabelItem { itemId: string; name: string; design: string | null; color: string | null; size: string | null; barcode: string | null; sku: string | null; mrp: string | null; price: string; qty: number }
export interface LabelFields { business: boolean; name: boolean; design: boolean; colourSize: boolean; mrp: boolean; extra: boolean }
export interface LabelJob {
  template: TemplateKey; fields: LabelFields; extraText: string; business: string; items: LabelItem[];
  /** Labels already used on the first sheet (a part sheet): that many places are left blank. */
  skip?: number;
  /** Copies printed of every label. */
  copies?: number;
}

const money = (v: string | null) => (v === null ? "" : `₹${Number(v).toLocaleString("en-IN", { maximumFractionDigits: 2 })}`);

/** Bars drawn as one SVG path; quiet zones on both sides; digits printed under the bars. */
function Bars({ code, height }: { code: string; height: number }) {
  const m = ean13Modules(code);
  if (!m) return <div className="font-mono" style={{ fontSize: "2.4mm" }}>{code}</div>;
  const quiet = 7;
  const width = m.length + quiet * 2;
  let d = "";
  m.forEach((b, i) => { if (b) d += `M${i + quiet} 0h1v${height}h-1z`; });
  return (
    <div className="flex flex-col items-center" style={{ lineHeight: 1 }}>
      <svg viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" style={{ width: "100%", height: `${height / 10}mm` }} aria-label={code} role="img">
        <path d={d} fill="#000" />
      </svg>
      <span className="font-mono tracking-wider" style={{ fontSize: "2.2mm" }}>{code}</span>
    </div>
  );
}

/** One label. Sizes in mm so the screen preview and the printout match. */
export function Label({ item, job }: { item: LabelItem; job: Pick<LabelJob, "template" | "fields" | "extraText" | "business"> }) {
  const t = TEMPLATES[job.template];
  const f = job.fields;
  const tag = job.template === "tag50x75";
  const small = t.h < 22;
  const barH = tag ? 120 : small ? 60 : 75; // tenths of a mm
  const cs = [item.color, item.size].filter(Boolean).join(" · ");
  return (
    <div className="flex flex-col justify-between overflow-hidden bg-white text-black" style={{ width: `${t.w}mm`, height: `${t.h}mm`, padding: small ? "0.8mm 1.5mm" : "1.2mm 2mm", fontFamily: "Arial, sans-serif" }}>
      <div style={{ lineHeight: 1.15 }}>
        {f.business ? <div className="truncate font-bold" style={{ fontSize: tag ? "3.4mm" : "2.4mm" }}>{job.business}</div> : null}
        {f.name ? <div className="truncate" style={{ fontSize: tag ? "3mm" : "2.3mm" }}>{item.name}</div> : null}
        <div className="flex justify-between gap-1" style={{ fontSize: tag ? "3mm" : "2.2mm" }}>
          {f.design && item.design ? <span className="truncate">{item.design}</span> : <span />}
          {f.colourSize && cs ? <span className={tag ? "font-bold" : ""} style={tag ? { fontSize: "5mm" } : undefined}>{cs}</span> : null}
        </div>
      </div>
      {item.barcode ? <Bars code={item.barcode} height={barH} /> : <div className="font-mono" style={{ fontSize: "2.4mm" }}>{item.sku ?? ""}</div>}
      <div style={{ lineHeight: 1.1 }}>
        {f.mrp && item.mrp ? <div className="flex items-baseline justify-between"><span style={{ fontSize: tag ? "2.6mm" : "2mm" }}>MRP (incl. of all taxes)</span><b style={{ fontSize: tag ? "4.2mm" : "3mm" }}>{money(item.mrp)}</b></div> : null}
        {f.extra && job.extraText ? <div className="truncate" style={{ fontSize: "1.9mm" }}>{job.extraText}</div> : null}
      </div>
    </div>
  );
}

/** Every label of a job laid out for its stock: one page per row on a roll, sheets of 65 on A4. */
export function LabelPages({ job }: { job: LabelJob }) {
  const t = TEMPLATES[job.template];
  const copies = Math.max(1, Math.min(20, Math.floor(job.copies ?? 1)));
  const real: (LabelItem | null)[] = job.items.flatMap((i) => Array.from({ length: Math.max(0, Math.min(500, Math.floor(i.qty))) * copies }, () => i));
  const perPage = "rows" in t ? t.cols * t.rows : t.cols;
  // Places already used on a part sheet stay blank so the labels line up with the ones left on the sheet.
  const labels: (LabelItem | null)[] = [...Array.from({ length: perPage > 1 ? Math.max(0, Math.min(perPage - 1, Math.floor(job.skip ?? 0))) : 0 }, () => null), ...real];
  const pages: (LabelItem | null)[][] = [];
  for (let i = 0; i < labels.length; i += perPage) pages.push(labels.slice(i, i + perPage));
  const gapX = "gapX" in t ? t.gapX : 0;
  return (
    <>
      <style>{`@page { size: ${t.pageW}mm ${t.pageH}mm; margin: 0 } @media print { body { margin: 0 } .label-page { break-after: page } }`}</style>
      {pages.map((p, i) => (
        <div key={i} className="label-page bg-white" style={{
          width: `${t.pageW}mm`, height: `${t.pageH}mm`, boxSizing: "border-box",
          padding: `${"marginY" in t ? t.marginY : 0}mm ${"marginX" in t ? t.marginX : 0}mm`,
          display: "grid", gridTemplateColumns: `repeat(${t.cols}, ${t.w}mm)`, columnGap: `${gapX}mm`, alignContent: "start",
        }}>
          {p.map((item, k) => (item ? <Label key={k} item={item} job={job} /> : <div key={k} style={{ width: `${t.w}mm`, height: `${t.h}mm` }} />))}
        </div>
      ))}
    </>
  );
}
