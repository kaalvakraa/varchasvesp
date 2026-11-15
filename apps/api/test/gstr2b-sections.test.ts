import { describe, expect, it } from "vitest";
import { parse2B } from "../src/services/gstwork.js";
const supplier = "29AAGCB7383J1Z4";
describe("2B section coverage and validation", () => {
  it("normalizes import IMS actions so rejected and pending bills cannot enter automatic ITC", () => {
    const parsed = parse2B({ docdata: { impg: ["A", "R", "P", "N"].map((imsaction, i) => ({ boenum: String(i + 1), boedt: "02-11-2026", iamt: 10, imsaction })) } });
    expect(parsed.metadata.importDocuments.map((d) => d.imsAction)).toEqual(["accepted", "rejected", "pending", "no_action"]);
    expect(() => parse2B({ docdata: { impg: [{ boenum: "5", boedt: "02-11-2026", iamt: 10, imsaction: "unknown" }] } })).toThrow();
  });
  it("retains normalized ISD IMS action for separate accepted-credit review", () => {
    const parsed = parse2B({ docdata: { isd: [{ ctin: supplier, doclist: [{ docnum: "ISD1", docdt: "02-11-2026", igst: 10, imsaction: "R" }] }] } });
    expect(parsed.docs[0]?.metadata?.imsAction).toBe("rejected");
  });
  it("retains ISD amendments, SEZ imports and their amendments for separate review", () => {
    const p = parse2B({ data: { docdata: { isda: [{ ctin: supplier, doclist: [{ docnum: "A1", docdt: "01-11-2026", doctyp: "INV", igst: 20 }] }], impgsez: [{ boenum: "123", boedt: "02-11-2026", iamt: 30 }], impga: [{ boenum: "124", boedt: "02-11-2026", iamt: 5 }] } } });
    expect(p.docs[0]).toMatchObject({ metadata: { section: "isda" } });
    expect(p.imports).toMatchObject({ count: 2, igst: "35.00" });
    expect(p.metadata.importDocuments).toHaveLength(2);
  });
  it("rejects malformed documents instead of silently dropping them", () => {
    expect(() => parse2B({ docdata: { b2b: [{ ctin: supplier, inv: [{ inum: "X", dt: "31-02-2026", igst: 3 }] }] } })).toThrow();
    expect(() => parse2B({ docdata: { b2b: [{ ctin: supplier, inv: [{ inum: "X", dt: "01-11-2026", igst: "bad" }] }] } })).toThrow();
  });
  it("reports unimplemented populated sections explicitly", () => {
    const p = parse2B({ docdata: { b2b: [], eco: [{ docnum: "E" }] } });
    expect(p.metadata.unsupportedSections).toEqual(["eco"]);
  });
});
