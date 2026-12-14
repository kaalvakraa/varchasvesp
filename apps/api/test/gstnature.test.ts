import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { businessDate, gstinCheckChar } from "@varchasv/domain";
import { testApp } from "./helpers.js";

// The nature of a supply is decided line by line: taxable, nil-rated, exempt, non-GST and zero-rated are reported each in their own place, once.
let t: Awaited<ReturnType<typeof testApp>>;
let c: string;
const id: Record<string, string> = {};
// The counter bill is dated today, so the return is for the current month, and every other document is dated the first of it.
const YM = businessDate().slice(0, 7);
const FP = `${YM.slice(5, 7)}${YM.slice(0, 4)}`;
const D1 = `${YM}-01`;
const gstin = (s14: string) => s14 + gstinCheckChar(s14);

const get = async (url: string) => (await t.call(c, "GET", url)).body;
const post = (url: string, body: unknown = {}) => t.call(c, "POST", url, body);
type Money = { taxable: string; igst: string; cgst: string; sgst: string; cess: string };

beforeAll(async () => {
  t = await testApp();
  c = (await t.signup("gstnature", { gstin: "27AAPFU0939F1ZV" })).cookie;
  const groups: { id: string; key: string }[] = await get("/accounts/groups");
  const debtors = groups.find((g) => g.key === "sundry_debtors")!.id;
  id.registered = (await post("/accounts", { name: "Registered Buyer", groupId: debtors, stateCode: "27", gstin: gstin("27AAACX1234A1Z") })).body.id;
  id.unregistered = (await post("/accounts", { name: "Unregistered Buyer", groupId: debtors, stateCode: "29" })).body.id;
  const setup = await get("/inventory/setup");
  id.main = setup.warehouses[0].id;
  const pcs = setup.uoms.find((u: { code: string }) => u.code === "PCS").id;
  const item = async (name: string, hsn: string, gstRate: string, gstTreatment: string, saleRate: string) => (await post("/items", { name, hsn, gstRate, gstTreatment, uomId: pcs, saleRate })).body.id as string;
  id.shirt = await item("Nature shirt", "6105", "5", "taxable", "1000");
  id.khadi = await item("Nature khadi cloth", "5205", "0", "nil_rated", "500");
  id.exempt = await item("Nature exempt goods", "0701", "0", "exempt", "200");
  id.nongst = await item("Nature non-GST goods", "2710", "0", "non_gst", "300");
  await post("/stock-journals", { kind: "opening", lines: [id.shirt, id.khadi, id.exempt, id.nongst].map((itemId) => ({ itemId, warehouseId: id.main, qty: "50", rate: "100" })) });
});


afterAll(() => t.close());

describe("item treatment", () => {
  it("accepts nil-rated, exempt and non-GST only at a nil rate", async () => {
    const setup = await get("/inventory/setup");
    const pcs = setup.uoms.find((u: { code: string }) => u.code === "PCS").id;
    expect((await post("/items", { name: "Bad treatment", hsn: "6105", gstRate: "5", gstTreatment: "exempt", uomId: pcs })).body.error).toBe("treatment_needs_nil_rate");
    expect((await post("/items", { name: "Odd treatment", hsn: "6105", gstRate: "0", gstTreatment: "sometimes", uomId: pcs })).status).toBe(400);
  });
});

describe("GSTR-3B 3.1 and GSTR-1 Table 8 for the current month", () => {
  let mixed = "";
  it("reports a mixed bill's taxable and nil-rated lines each in their own place", async () => {
    const inv = (await post("/sales-invoices", { customerId: id.registered, date: D1, lines: [{ itemId: id.shirt, qty: "1", rate: "1000" }, { itemId: id.khadi, qty: "1", rate: "500" }] })).body;
    mixed = inv.id;
    const r = await get(`/gst/gstr3b?period=${FP}`);
    const a = r["3.1"].a_taxable as Money, cc = r["3.1"].c_nilExempt as Money;
    expect([a.taxable, a.cgst, a.sgst]).toEqual(["1000.00", "25.00", "25.00"]);          // not 1500: the nil-rated line is not taxable
    expect(cc.taxable).toBe("500.00");
  });

  it("keeps exempt and non-GST supplies apart: exempt joins 3.1(c), non-GST is 3.1(e)", async () => {
    expect((await post("/sales-invoices", { customerId: id.unregistered, date: D1, lines: [{ itemId: id.exempt, qty: "1", rate: "200" }, { itemId: id.nongst, qty: "1", rate: "300" }] })).status).toBe(201);
    const r = await get(`/gst/gstr3b?period=${FP}`);
    expect((r["3.1"].c_nilExempt as Money).taxable).toBe("700.00");                       // nil 500 + exempt 200
    expect(r["3.1"].e_nonGst).toBe("300.00");
    expect((r["3.1"].a_taxable as Money).taxable).toBe("1000.00");
    expect(r.json.sup_details.osup_nil_exmp.txval).toBe(700);
    expect(r.json.sup_details.osup_nongst.txval).toBe(300);
  });

  it("reports a counter bill of only nil-rated goods as nil-rated instead of leaving it out", async () => {
    const terminal = (await post("/pos/terminals", { name: "Nature counter" })).body.id;
    expect((await post("/pos/sessions", { terminalId: terminal, openingCash: "0" })).status).toBe(201);
    const bill = await post("/pos/bills", { terminalId: terminal, lines: [{ itemId: id.khadi, qty: "1" }], payments: [{ mode: "cash", amount: "500" }] });
    expect(bill.status, JSON.stringify(bill.body)).toBe(201);
    const r = await get(`/gst/gstr3b?period=${FP}`);
    expect((r["3.1"].c_nilExempt as Money).taxable).toBe("1200.00");                      // 700 + the counter bill's 500
  });

  it("reduces nil-rated supplies by a credit note on the nil-rated line", async () => {
    const lines = (await get(`/sales-invoices/${mixed}`)).lines as { id: string; itemId: string }[];
    const cn = await post("/credit-notes", { invoiceId: mixed, date: D1, reason: "Returned", lines: [{ invoiceLineId: lines.find((l) => l.itemId === id.khadi)!.id, qty: "1" }] });
    expect(cn.status, JSON.stringify(cn.body)).toBe(201);
    const r = await get(`/gst/gstr3b?period=${FP}`);
    expect((r["3.1"].c_nilExempt as Money).taxable).toBe("700.00");
    expect((r["3.1"].a_taxable as Money).taxable).toBe("1000.00");                        // the taxable line was not returned
  });

  it("gives GSTR-1 a Table 8 by inter or intra-state and registered or unregistered, and does not also list the nil lines in B2B or B2C", async () => {
    const r = await get(`/gst/gstr1?period=${FP}`);
    const nil = r.json.nil.inv as { sply_ty: string; nil_amt: number; expt_amt: number; ngsup_amt: number }[];
    expect(nil.find((x) => x.sply_ty === "INTRAB2B")).toMatchObject({ nil_amt: 0 });                 // the khadi line was credited back
    expect(nil.find((x) => x.sply_ty === "INTRB2C")).toMatchObject({ expt_amt: 200, ngsup_amt: 300, nil_amt: 0 });
    expect(nil.find((x) => x.sply_ty === "INTRAB2C")).toMatchObject({ nil_amt: 500 });             // the counter bill
    expect(r.summary.nilExemptNonGst).toEqual({ nilRated: "500.00", exempt: "200.00", nonGst: "300.00" });
    const b2b = r.json.b2b.flatMap((x: { inv: { itms: { itm_det: { rt: number; txval: number } }[] }[] }) => x.inv.flatMap((i) => i.itms.map((m) => [m.itm_det.rt, m.itm_det.txval])));
    expect(b2b).toEqual([[5, 1000]]);                                                                    // only the taxable line of the mixed bill
    expect(JSON.stringify(r.json.b2cs)).not.toContain('"rt":0');                                         // no nil-rated rows in B2C small
    expect(r.json.b2cl ?? []).toEqual([]);
  });
});

it("keeps posted GST nature stable after the item master changes", async () => {
  const before = await get(`/gst/gstr1?period=${FP}`);
  expect(before.json).toBeTruthy();
  expect((await t.call(c, "PATCH", `/items/${id.nongst}`, {gstTreatment: "exempt"})).status).toBe(200);
  const after = await get(`/gst/gstr1?period=${FP}`);
  expect(after.json.nil).toEqual(before.json.nil);
  await t.call(c, "PATCH", `/items/${id.nongst}`, {gstTreatment: "non_gst"});
});

it("uses only the taxable lines of a mixed interstate document in 3.2", async () => {
  const inv = await post("/sales-invoices", { customerId: id.unregistered, date: D1, lines: [
    { itemId: id.shirt, qty: "1", rate: "1000" }, { itemId: id.exempt, qty: "1", rate: "200" },
  ] });
  expect(inv.status).toBe(201);
  const three = await get(`/gst/gstr3b?period=${FP}`);
  expect(three.json.inter_sup.unreg_details).toContainEqual({ pos: "29", txval: 1000, iamt: 50 });
});
