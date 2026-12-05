/**
 * Reading a message a customer sends on WhatsApp, with rules and no outside service. It finds what the person wants (stock, an order, their balance,
 * or something a person must look at), pulls out each item they name with the quantity, ranks the catalogue items that fit each name, and words the
 * reply for an availability question from stock figures that were worked out elsewhere. Nothing here decides anything about money or stock: a
 * reply and an order are for a person to confirm, and a number only appears in a reply if the caller passed it in.
 */
export type InboundIntent = "availability" | "order" | "balance" | "price" | "credit" | "greeting" | "other";

export interface InboundLine { text: string; qty: string | null; unit: string | null; /** The quantity was given in dozens and is shown in pieces. */ fromDozen: boolean }
export interface ParsedInbound { intent: InboundIntent; lines: InboundLine[] }

const FILLER = new Set([
  "please", "pls", "plz", "kindly", "send", "need", "want", "order", "book", "bhejo", "bhej", "chahiye", "chahie", "dena", "dedo", "de", "available", "availability", "avail", "stock",
  "is", "are", "the", "of", "do", "you", "have", "any", "for", "me", "i", "we", "hai", "hain", "kya", "in", "to", "a", "an", "can", "get", "give", "there", "u", "ur", "your", "our", "us",
  "hello", "hi", "hey", "namaste", "sir", "madam", "ji", "also", "and", "with", "some", "want", "required", "require", "rate", "price", "what", "whats", "pieces", "piece", "pcs", "pc", "nos", "no",
]);
const UNIT = /^(pcs|pc|pieces|piece|nos|no|dozen|doz|dzn|set|sets|box|boxes|pkt|packet|packets|kg|kgs|mtr|mtrs|meter|meters|m)$/;
// A firm request to be sent goods. "Need" and "want" alone are soft: with a stock question beside them the customer is asking first.
const ORDER_WORDS = /\b(send|order|book|bhejo|bhej|chahiye|chahie|dispatch|dena|dedo)\b/;
const SOFT_ORDER_WORDS = /\b(need|want|required|require)\b/;
const STOCK_WORDS = /\b(available|availability|avail|stock|have|hai|hain|there|any)\b|\?/;
const BALANCE_WORDS = /\b(balance|outstanding|statement|ledger|baki|baaki|kitna|dues?|pending)\b/;
const GREETING_ONLY = /^(hi+|hello+|hey+|namaste|good (morning|afternoon|evening)|gm)( sir| madam| ji)?[.! ]*$/;

const clean = (s: string) => s.toLowerCase().replace(/[‘’]/g, "'").replace(/[^a-z0-9.ऀ-ॿ\s/+&;,-]/g, " ").replace(/\s+/g, " ").trim();

/** One piece of the message: a quantity (leading, trailing, "x 10" or "10 x") and what is left as the item's name. */
function readSegment(raw: string): InboundLine | null {
  let words = clean(raw).split(" ").filter(Boolean);
  let qty: string | null = null;
  let unit: string | null = null;
  const isNum = (w: string) => /^\d+(\.\d+)?$/.test(w);
  for (let i = 0; i < words.length; i++) {
    const w = words[i]!;
    const mx = /^x(\d+)$/.exec(w) ?? /^(\d+)x$/.exec(w);
    if (mx) { qty = mx[1]!; words.splice(i, 1); break; }
    if ((w === "x" || w === "*") && i > 0 && isNum(words[i - 1]!)) { qty = words[i - 1]!; words.splice(i - 1, 2); break; }
    if ((w === "x" || w === "*") && isNum(words[i + 1] ?? "")) { qty = words[i + 1]!; words.splice(i, 2); break; }
  }
  if (qty === null) {
    // A number beside a unit word is a quantity; a bare number at either end of the segment is one too. A number in the middle ("size 42") is part of the name.
    for (let i = 0; i < words.length; i++) {
      if (isNum(words[i]!) && UNIT.test(words[i + 1] ?? "")) { qty = words[i]!; unit = words[i + 1]!; words.splice(i, 2); break; }
      const joined = /^(\d+(?:\.\d+)?)(pcs|pc|nos|dozen|doz|dzn|set|sets|box|boxes|pkt|kg|kgs|mtr|m)$/.exec(words[i]!);
      if (joined) { qty = joined[1]!; unit = joined[2]!; words.splice(i, 1); break; }
    }
  }
  if (qty === null) {
    const meaningful = words.filter((w) => !FILLER.has(w));
    const first = meaningful[0], last = meaningful[meaningful.length - 1];
    if (meaningful.length > 1 && first && isNum(first)) { qty = first; words.splice(words.indexOf(first), 1); }
    else if (meaningful.length > 1 && last && isNum(last)) { qty = last; words.splice(words.lastIndexOf(last), 1); }
  }
  const name = words.filter((w) => !FILLER.has(w) && (!UNIT.test(w) || w === "m") && w !== "x" && w !== "*").join(" ").replace(/[,;:.?!]+$/g, "").trim();
  if (name.length < 2 || /^\d+(\.\d+)?$/.test(name)) return null;
  const fromDozen = unit !== null && /^(dozen|doz|dzn)$/.test(unit);
  const pieces = qty !== null && fromDozen ? String(Number(qty) * 12) : qty;
  return { text: name, qty: pieces, unit: fromDozen ? "pcs" : unit, fromDozen };
}

/** What a message asks for and the items it names. Splits on lines, commas, "and", "+" and "&"; a segment with no usable name is dropped. */
export function parseInbound(text: string): ParsedInbound {
  const t = clean(text);
  if (!t || GREETING_ONLY.test(t)) return { intent: "greeting", lines: [] };
  const segments = text.split(/[\n\r,;+&]|\band\b/i).map((s) => s.trim()).filter(Boolean);
  const lines = segments.map(readSegment).filter((l): l is InboundLine => l !== null);
  const anyQty = lines.some((l) => l.qty !== null);
  let intent: InboundIntent;
  if (BALANCE_WORDS.test(t) && !anyQty) intent = "balance";
  else if (/\bcredit\s+(?:limit|hold|available|terms)\b/.test(t)) intent = "credit";
  else if (/\b(?:price|rate)\b/.test(t) && lines.length) intent = "price";
  else if (ORDER_WORDS.test(t) && lines.length) intent = "order";
  else if (STOCK_WORDS.test(t) && lines.length) intent = "availability";
  else if ((SOFT_ORDER_WORDS.test(t) && lines.length) || anyQty) intent = "order";
  else intent = "other";
  return { intent, lines: intent === "balance" || intent === "credit" || intent === "other" ? [] : lines };
}

// ---- Matching a name to catalogue items ------------------------------------------------------------------------------

export interface CatalogueItem { id: string; name: string; sku?: string | null | undefined; barcode?: string | null | undefined; shortCode?: string | null | undefined; color?: string | null | undefined; size?: string | null | undefined }
export interface ItemCandidate { id: string; label: string; score: number }

const words = (s: string) => clean(s).split(/[\s/-]+/).filter(Boolean);
const labelOf = (i: CatalogueItem) => [i.name, i.color, i.size].filter(Boolean).join(" ");

/**
 * The catalogue items that fit a name a customer typed, best first (at most five). A code or barcode typed as is wins outright. Otherwise each word
 * the customer used must be found at the start of a word of the item (name, colour, size or code), and the score is the share of their words found.
 * An item is only offered when it holds every word of the name, so "blue shirt" never offers a red one.
 */
export function rankItems(query: string, items: readonly CatalogueItem[]): ItemCandidate[] {
  const q = words(query);
  if (!q.length) return [];
  const exact = clean(query).replace(/\s+/g, "");
  const byCode = items.filter((i) => [i.sku, i.barcode, i.shortCode].some((c) => c && clean(c).replace(/\s+/g, "") === exact));
  if (byCode.length) return byCode.slice(0, 5).map((i) => ({ id: i.id, label: labelOf(i), score: 100 }));
  const scored = items.map((i) => {
    const iw = [...words(labelOf(i)), ...(i.sku ? words(i.sku) : [])];
    const hit = q.filter((w) => iw.some((x) => x === w || (w.length >= 3 && x.startsWith(w)) || (x.length >= 4 && w.startsWith(x))));
    const extra = Math.max(0, iw.length - hit.length);
    return { i, share: hit.length / q.length, extra };
  }).filter((s) => s.share === 1);
  return scored.sort((a, b) => a.extra - b.extra || labelOf(a.i).localeCompare(labelOf(b.i))).slice(0, 5)
    .map((s) => ({ id: s.i.id, label: labelOf(s.i), score: 1 - Math.min(0.9, s.extra * 0.05) }));
}

/** Whether the first candidate is the clear answer: the only one, or an exact code. Several close ones are for the customer or a person to choose. */
export function confidentMatch(c: readonly ItemCandidate[]): ItemCandidate | null {
  if (!c.length) return null;
  if (c[0]!.score >= 100) return c.length === 1 || c[1]!.score < 100 ? c[0]! : null;
  return c.length === 1 ? c[0]! : null;
}

// ---- Wording the reply --------------------------------------------------------------------------------------------------

export interface StockFigure { available: string; incoming: string; nextArrival: string | null }
export type AnsweredLine =
  | { query: string; qty: string | null; kind: "found"; name: string; stock: StockFigure }
  | { query: string; qty: string | null; kind: "choose"; options: string[] }
  | { query: string; qty: string | null; kind: "none" };

const num = (v: string) => String(Number(v));
const dayMonth = (iso: string) => { const [, m, d] = iso.split("-"); return `${Number(d)} ${["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][Number(m) - 1]}`; };

/** The reply to an availability question, one line per item. Only what can be promised is said (stock free to sell now and what is on order), never cost or the total on hand. */
export function availabilityReply(lines: readonly AnsweredLine[]): string {
  if (!lines.length) return "Please tell us the item you want, for example: 10 pcs cotton shirt blue.";
  return lines.map((l) => {
    if (l.kind === "none") return `We could not find "${l.query}". Please send the item name or code.`;
    if (l.kind === "choose") return `Which one do you mean for "${l.query}"? ${l.options.join("; ")}.`;
    const avail = Number(l.stock.available), incoming = Number(l.stock.incoming);
    const later = incoming > 0 ? (l.stock.nextArrival ? ` ${num(l.stock.incoming)} more expected by ${dayMonth(l.stock.nextArrival)}.` : ` ${num(l.stock.incoming)} more are on order.`) : "";
    if (l.qty !== null && avail >= Number(l.qty)) return `${l.name}: ${num(l.qty)} available now.`;
    if (avail > 0) return `${l.name}: ${num(l.stock.available)} available now${l.qty !== null ? `, ${num(l.qty)} asked` : ""}.${later}`;
    return `${l.name}: not in stock now.${later}`;
  }).join("\n");
}
