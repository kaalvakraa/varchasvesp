import { describe, expect, it } from "vitest";
import { availabilityReply, confidentMatch, parseInbound, rankItems, type CatalogueItem } from "../src/inbound.js";

describe("what a message asks for", () => {
  it("reads a stock question with a quantity", () => {
    const p = parseInbound("Is cotton shirt blue available? need 10 pcs");
    expect(p.intent).toBe("availability");
    expect(p.lines).toEqual([expect.objectContaining({ text: "cotton shirt blue", qty: "10" })]);
  });

  it("reads an order with several lines split by commas, new lines, and and plus signs", () => {
    const p = parseInbound("Please send 10 pcs cotton shirt blue,\n5 kurta red + linen trouser x 3 and 2 dozen belt");
    expect(p.intent).toBe("order");
    expect(p.lines.map((l) => [l.text, l.qty])).toEqual([["cotton shirt blue", "10"], ["kurta red", "5"], ["linen trouser", "3"], ["belt", "24"]]);
    expect(p.lines[3]).toMatchObject({ fromDozen: true, unit: "pcs" });
  });

  it("takes a quantity before or after the name, as 10x or x10, and keeps a number inside a name", () => {
    expect(parseInbound("need kurta 5").lines[0]).toMatchObject({ text: "kurta", qty: "5" });
    expect(parseInbound("need 10x shirt").lines[0]).toMatchObject({ text: "shirt", qty: "10" });
    expect(parseInbound("shirt x10").lines[0]).toMatchObject({ text: "shirt", qty: "10" });
    expect(parseInbound("send shirt size 42 3 pcs").lines[0]).toMatchObject({ text: "shirt size 42", qty: "3" });
  });

  it("knows a balance question, a greeting, and what it cannot read", () => {
    expect(parseInbound("What is my balance?").intent).toBe("balance");
    expect(parseInbound("Hi").intent).toBe("greeting");
    expect(parseInbound("Good morning sir").intent).toBe("greeting");
    expect(parseInbound("thanks, received").intent).toBe("other");
    expect(parseInbound("").intent).toBe("greeting");
  });

  it("treats a bare list of items with quantities as an order", () => {
    const p = parseInbound("10 shirt\n5 trouser");
    expect(p.intent).toBe("order");
    expect(p.lines).toHaveLength(2);
  });
});

const items: CatalogueItem[] = [
  { id: "a", name: "Cotton Shirt", color: "Blue", size: "M", sku: "CS-BLU-M" },
  { id: "b", name: "Cotton Shirt", color: "Red", size: "M", sku: "CS-RED-M" },
  { id: "c", name: "Cotton Shirt Full Sleeve", color: "Blue", size: "L", sku: "CSF-BLU-L" },
  { id: "d", name: "Linen Trouser", color: "Grey", size: "32", barcode: "8901234567890" },
];

describe("matching a name to items", () => {
  it("offers only items that hold every word, fewest extras first", () => {
    const r = rankItems("cotton shirt blue", items);
    expect(r.map((x) => x.id)).toEqual(["a", "c"]);
    expect(rankItems("shirt red", items).map((x) => x.id)).toEqual(["b"]);
    expect(rankItems("kurta", items)).toEqual([]);
  });
  it("accepts a word typed as the start of a word and a code typed as it is", () => {
    expect(rankItems("trous grey", items).map((x) => x.id)).toEqual(["d"]);
    expect(rankItems("CS-RED-M", items).map((x) => x.id)).toEqual(["b"]);
    expect(rankItems("8901234567890", items)[0]).toMatchObject({ id: "d", score: 100 });
  });
  it("is confident only about a single fit or an exact code", () => {
    expect(confidentMatch(rankItems("shirt red", items))?.id).toBe("b");
    expect(confidentMatch(rankItems("cotton shirt blue", items))).toBeNull();
    expect(confidentMatch(rankItems("CS-RED-M", items))?.id).toBe("b");
    expect(confidentMatch([])).toBeNull();
  });
});

describe("the availability reply", () => {
  const stock = (available: string, incoming = "0", nextArrival: string | null = null) => ({ available, incoming, nextArrival });
  it("says what can be promised, and what is coming when there is not enough", () => {
    const text = availabilityReply([
      { kind: "found", query: "a", qty: "10", name: "Cotton Shirt Blue M", stock: stock("24.0000") },
      { kind: "found", query: "b", qty: "30", name: "Cotton Shirt Red M", stock: stock("8.0000", "50.0000", "2026-11-28") },
      { kind: "found", query: "c", qty: null, name: "Linen Trouser Grey 32", stock: stock("0.0000", "20.0000", null) },
      { kind: "found", query: "d", qty: "2", name: "Belt", stock: stock("0.0000") },
    ]);
    expect(text.split("\n")).toEqual([
      "Cotton Shirt Blue M: 10 available now.",
      "Cotton Shirt Red M: 8 available now, 30 asked. 50 more expected by 28 Nov.",
      "Linen Trouser Grey 32: not in stock now. 20 more are on order.",
      "Belt: not in stock now.",
    ]);
  });
  it("asks which one when several fit, says when nothing does, and asks for an item when none was named", () => {
    expect(availabilityReply([{ kind: "choose", query: "cotton shirt", qty: null, options: ["Cotton Shirt Blue M", "Cotton Shirt Red M"] }])).toBe('Which one do you mean for "cotton shirt"? Cotton Shirt Blue M; Cotton Shirt Red M.');
    expect(availabilityReply([{ kind: "none", query: "kurta", qty: null }])).toContain('We could not find "kurta"');
    expect(availabilityReply([])).toContain("tell us the item");
  });
  it("uses no dash characters in what it sends", () => {
    const t = availabilityReply([{ kind: "found", query: "a", qty: "1", name: "X", stock: stock("0", "5", "2026-11-28") }, { kind: "none", query: "q", qty: null }]);
    expect(t).not.toMatch(/[–—]/);
  });
});
