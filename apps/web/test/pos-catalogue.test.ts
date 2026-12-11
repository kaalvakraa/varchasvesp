import { describe, expect, it } from "vitest";
import { detailRequests, findByCode, missingIds, type PosIndexItem } from "../lib/pos-catalogue";

// QA-A-003: the counter matches scans against a light index kept in the browser and fetches details and stock a page at a time.

const row = (id: string, extra: Partial<PosIndexItem> = {}): PosIndexItem => ({ id, name: id, nameHi: null, barcode: null, sku: null, shortCode: null, aliases: [], saleRate: "100.0000", defaultQty: null, ...extra });
const index = [row("a", { barcode: "8900000000011", sku: "ALP-1" }), row("b", { aliases: ["SUPP-777"] }), row("c", { shortCode: "K9" })];

describe("findByCode", () => {
  it("matches a barcode or another code exactly, and a SKU or short code in any case", () => {
    expect(findByCode(index, "8900000000011")?.id).toBe("a");
    expect(findByCode(index, " SUPP-777 ")?.id).toBe("b");
    expect(findByCode(index, "alp-1")?.id).toBe("a");
    expect(findByCode(index, "k9")?.id).toBe("c");
  });
  it("finds nothing for a blank or unknown code, or a part of a barcode", () => {
    expect(findByCode(index, "  ")).toBeUndefined();
    expect(findByCode(index, "890000")).toBeUndefined();
  });
});

describe("missingIds", () => {
  it("lists each id not loaded yet, once, in order", () => {
    expect(missingIds(["b", "a", "b", "c"], { a: {} })).toEqual(["b", "c"]);
    expect(missingIds([], {})).toEqual([]);
  });
});

describe("detailRequests", () => {
  it("asks for at most 50 ids a page, with the counter's store", () => {
    const ids = Array.from({ length: 51 }, (_, i) => `id${i}`);
    const urls = detailRequests(ids, "wh-1");
    expect(urls).toHaveLength(2);
    const first = new URL(urls[0]!, "http://x").searchParams;
    expect(first.get("ids")!.split(",")).toHaveLength(50);
    expect(first.get("limit")).toBe("50");
    expect(first.get("warehouseId")).toBe("wh-1");
    expect(new URL(urls[1]!, "http://x").searchParams.get("ids")).toBe("id50");
  });
  it("leaves the store out when there is none, and asks for nothing when nothing is missing", () => {
    expect(new URL(detailRequests(["a"])[0]!, "http://x").searchParams.has("warehouseId")).toBe(false);
    expect(detailRequests([])).toEqual([]);
  });
});
