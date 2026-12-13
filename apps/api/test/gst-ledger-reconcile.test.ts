import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { gstinCheckChar } from "@varchasv/domain";
import { testApp } from "./helpers.js";

/**
 * Module 8 audit: GSTR-1 and GSTR-3B tie to the GST ledgers to the rupee for an Assam business, across every kind of supply the books make
 * (intra-state B2B, inter-state B2B, inter-state B2C large (B2CL), small B2C (B2CS), a credit note, an odd-paisa line) and both kinds of
 * purchase. Worked example, all at 5% (HSN 6105, garments of sale value up to Rs 2,500, Notification 9/2025-CT(Rate)):
 *   Inv 1  Assam, registered      10 x 1,000   = 10,000.00   CGST 250.00  SGST 250.00
 *   Inv 2  Maharashtra, registered 20 x 1,000  = 20,000.00   IGST 1,000.00
 *   Inv 3  West Bengal, unregistered 120 x 1,000 = 1,20,000.00 IGST 6,000.00 (B2CL: inter-state to an unregistered buyer above Rs 1 lakh)
 *   Inv 4  Assam, unregistered    3 x 1,000 + 3 x 333.33 = 3,999.99   CGST 100.00 SGST 100.00 (B2CS; 2.5% of 999.99 = 24.99975, rounds to 25.00)
 *   CN     on Inv 1, 2 returned   -2,000.00   CGST -50.00  SGST -50.00
 *   Outward: taxable 1,51,999.99; IGST 7,000.00; CGST 300.00; SGST 300.00.
 *   Bills: Assam 200 x 400 = 80,000 (CGST 2,000, SGST 2,000); Maharashtra 100 x 300 = 30,000 (IGST 1,500). ITC 4(A)(5): IGST 1,500, CGST 2,000, SGST 2,000.
 */
const gstin = (s14: string) => s14 + gstinCheckChar(s14);
let t: Awaited<ReturnType<typeof testApp>>;
let c: string;
const id: Record<string, string> = {};
const get = async (url: string) => (await t.call(c, "GET", url)).body;
const post = (url: string, body: unknown) => t.call(c, "POST", url, body);
const n = (v: unknown) => Number(v ?? 0);
const AT = "2026-10-31";
const ledger = async (key: string) => {
  const r = (await get(`/reports/trial-balance?asOf=${AT}`)).rows.find((x: { accountId: string }) => x.accountId === id[key]);
  return r ? Math.round((n(r.dr) - n(r.cr)) * 100) / 100 : 0;
};

beforeAll(async () => {
  t = await testApp();
  c = (await t.signup("gstrecon", { gstin: "18AAPFU0939F1ZU", stateCode: "18" })).cookie as string;
  const accounts: { id: string; key: string | null }[] = await get("/accounts");
  for (const a of accounts) if (a.key) id[a.key] = a.id;
  const groups = (await get("/accounts/groups")) as { id: string; key: string }[];
  const debtors = groups.find((g) => g.key === "sundry_debtors")!.id, creditors = groups.find((g) => g.key === "sundry_creditors")!.id;
  const party = async (name: string, groupId: string, stateCode: string, g?: string) => (await post("/accounts", { name, groupId, stateCode, ...(g ? { gstin: gstin(g) } : {}) })).body.id as string;
  id.asm = await party("Assam buyer", debtors, "18", "18AAACX1234A1Z");
  id.mh = await party("Mumbai buyer", debtors, "27", "27AAACX2345A1Z");
  id.wb = await party("Kolkata walk-in", debtors, "19");
  id.local = await party("Guwahati walk-in", debtors, "18");
  id.supAsm = await party("Assam mill", creditors, "18", "18AAACX5678A1Z");
  id.supMh = await party("Bhiwandi mill", creditors, "27", "27AAACX6789A1Z");
  const setup = await get("/inventory/setup");
  id.main = setup.warehouses[0].id;
  id.item = (await post("/items", { name: "Cotton shirt", hsn: "6105", gstRate: "5", uomId: setup.uoms.find((u: { code: string }) => u.code === "PCS").id, saleRate: "1000", purchaseRate: "400" })).body.id;
  const bill = (supplierId: string, no: string, qty: string, rate: string) => post("/purchase-bills", { supplierId, date: "2026-10-02", supplierInvoiceNo: no, supplierInvoiceDate: "2026-10-02", lines: [{ itemId: id.item, qty, rate, warehouseId: id.main }] });
  for (const r of [await bill(id.supAsm, "AM-1", "200", "400"), await bill(id.supMh, "BM-1", "100", "300")]) expect(r.status, JSON.stringify(r.body)).toBe(201);
  const sell = (customerId: string, lines: { qty: string; rate: string }[]) => post("/sales-invoices", { customerId, date: "2026-10-10", lines: lines.map((l) => ({ itemId: id.item, ...l })) });
  const inv1 = await sell(id.asm, [{ qty: "10", rate: "1000" }]);
  for (const r of [inv1, await sell(id.mh, [{ qty: "20", rate: "1000" }]), await sell(id.wb, [{ qty: "120", rate: "1000" }]), await sell(id.local, [{ qty: "3", rate: "1000" }, { qty: "3", rate: "333.33" }])]) expect(r.status, JSON.stringify(r.body)).toBe(201);
  const line = (await get(`/sales-invoices/${inv1.body.id}`)).lines[0];
  const cn = await post("/credit-notes", { invoiceId: inv1.body.id, date: "2026-10-12", reason: "Returned", lines: [{ invoiceLineId: line.id, qty: "2" }] });
  expect(cn.status, JSON.stringify(cn.body)).toBe(201);
});
afterAll(() => t.close());

describe("GST returns tie to the ledger to the rupee (Assam)", () => {
  it("GSTR-3B 3.1(a) equals the worked example and the output-tax ledgers", async () => {
    const a = (await get("/gst/gstr3b?period=102026"))["3.1"].a_taxable as Record<string, string>;
    expect([a.taxable, a.igst, a.cgst, a.sgst]).toEqual(["151999.99", "7000.00", "300.00", "300.00"]);
    expect([-(await ledger("output_igst")), -(await ledger("output_cgst")), -(await ledger("output_sgst"))]).toEqual([n(a.igst), n(a.cgst), n(a.sgst)]);
  });

  it("GSTR-3B 3.2 lists the inter-state supply to an unregistered buyer by place of supply", async () => {
    const b = (await get("/gst/gstr3b?period=102026"))["3.2"];
    const rows = (b.unregistered ?? b) as { pos: string; taxable: string; igst: string }[];
    expect(rows.find((r) => r.pos === "19")).toMatchObject({ taxable: "120000.00", igst: "6000.00" });
  });

  it("GSTR-1 net of the credit note equals GSTR-3B 3.1(a), with each invoice in its table", async () => {
    const s = (await get("/gst/gstr1?period=102026")).summary as Record<string, { taxable: string; tax: string; count?: number }>;
    expect([s.B2B?.taxable, s.B2CL?.taxable, s.B2CS?.taxable, s.creditNotes?.taxable]).toEqual(["30000.00", "120000.00", "3999.99", "2000.00"]);
    const keys = ["B2B", "B2CL", "B2CS", "EXP", "POS", "assetDisposals"];
    const taxable = keys.reduce((x, k) => x + n(s[k]?.taxable), 0) - n(s.creditNotes?.taxable) - n(s.posReturns?.taxable);
    const tax = keys.reduce((x, k) => x + n(s[k]?.tax), 0) - n(s.creditNotes?.tax) - n(s.posReturns?.tax);
    expect(Math.round(taxable * 100) / 100).toBe(151999.99);
    expect(Math.round(tax * 100) / 100).toBe(7600);
  });

  it("GSTR-3B 4(A)(5) equals the input-tax ledgers and net ITC needs no reversal", async () => {
    const four = (await get("/gst/gstr3b?period=102026"))["4"];
    expect(four.a5_allOther).toMatchObject({ igst: "1500.00", cgst: "2000.00", sgst: "2000.00" });
    expect([await ledger("input_igst"), await ledger("input_cgst"), await ledger("input_sgst")]).toEqual([1500, 2000, 2000]);
    expect(four.netItc).toMatchObject({ igst: "1500.00", cgst: "2000.00", sgst: "2000.00" });
  });

  // CA-14: GTA freight under reverse charge. Notification 13/2017-CT(Rate) entry 1 (as amended): a goods transport agency that has not opted to
  // pay tax itself supplies road transport of goods (SAC 996511) to a registered business under reverse charge at 5% (2.5% + 2.5%), and the
  // recipient pays it and takes the credit. Worked example: freight Rs 10,000 from an Assam GTA -> RCM CGST 250 + SGST 250, the GTA is paid
  // Rs 10,000 only; 3B 3.1(d) and 4(A)(3) both show 250 + 250, so net cash on it is nil once the credit is used.
  it("records a GTA freight bill under reverse charge in 3.1(d) and 4(A)(3), tied to the ledger", async () => {
    const before = { out: await ledger("output_cgst"), inp: await ledger("input_cgst") };
    const setup = await get("/inventory/setup");
    const freight = (await post("/items", { name: "Freight (GTA)", kind: "service", hsn: "996511", gstRate: "5", uomId: setup.uoms.find((u: { code: string }) => u.code === "PCS").id })).body.id;
    const groups = (await get("/accounts/groups")) as { id: string; key: string }[];
    const gta = (await post("/accounts", { name: "Brahmaputra Roadways", groupId: groups.find((g) => g.key === "sundry_creditors")!.id, stateCode: "18", gstin: gstin("18AAACX7890A1Z") })).body.id;
    const r = await post("/purchase-bills", { supplierId: gta, date: "2026-10-20", supplierInvoiceNo: "LR-77", supplierInvoiceDate: "2026-10-20", reverseCharge: true, lines: [{ itemId: freight, qty: "1", rate: "10000", warehouseId: id.main }] });
    expect(r.status, JSON.stringify(r.body)).toBe(201);
    expect(n(r.body.total), "the GTA is paid the freight only").toBe(10000);
    const b3 = await get("/gst/gstr3b?period=102026");
    expect(b3["3.1"].d_inwardReverseCharge).toMatchObject({ taxable: "10000.00", cgst: "250.00", sgst: "250.00" });
    expect(b3["4"].a3_reverseCharge).toMatchObject({ cgst: "250.00", sgst: "250.00" });
    expect([(await ledger("output_cgst")) - before.out, (await ledger("input_cgst")) - before.inp]).toEqual([-250, 250]);
  });
});
