import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { testApp } from "./helpers.js";

// Reverse-charge self-invoice, s.31(3)(f) r/w Rule 47A (CA review Q21, Group B #4): a purchase from an
// UNREGISTERED supplier under reverse charge obliges us to raise our own tax invoice from a dedicated series.
let t: Awaited<ReturnType<typeof testApp>>;
let c: string;
const id: Record<string, string> = {};
const get = async (url: string) => (await t.call(c, "GET", url)).body;
const post = (url: string, body: unknown) => t.call(c, "POST", url, body);

beforeAll(async () => {
  t = await testApp();
  c = (await t.signup("rcm", { gstin: "18AAPFU0939F1ZU", stateCode: "18" })).cookie; // Assam (state 18)
  const groups: { id: string; key: string }[] = await get("/accounts/groups");
  const creditors = groups.find((g) => g.key === "sundry_creditors")!.id;
  id.unreg = (await post("/accounts", { name: "Village Weaver", groupId: creditors, stateCode: "18" })).body.id; // no GSTIN
  id.reg = (await post("/accounts", { name: "Guwahati Mills", groupId: creditors, gstin: "18AABCU9603R1ZM", stateCode: "18" })).body.id;
  const setup = await get("/inventory/setup");
  id.main = setup.warehouses[0].id;
  const kgs = setup.uoms.find((u: { code: string }) => u.code === "KGS").id;
  id.yarn = (await post("/items", { name: "Raw cotton yarn", hsn: "5205", gstRate: "5", uomId: kgs, purchaseRate: "100" })).body.id;
});
afterAll(() => t.close());

describe("reverse-charge self-invoice (Rule 47A)", () => {
  it("raises a self-invoice from the RCM series for an unregistered-supplier reverse-charge bill", async () => {
    const r = await post("/purchase-bills", {
      supplierId: id.unreg, date: "2026-06-10", supplierInvoiceNo: "KACHA-1", supplierInvoiceDate: "2026-06-10",
      reverseCharge: true, lines: [{ itemId: id.yarn, qty: "100", rate: "100" }],
    });
    expect(r.status).toBe(201);
    id.bill = r.body.id;
    expect(r.body.selfInvoiceNo, "a self-invoice number from the RCM series").toMatch(/^RCM\//);
    expect(r.body.selfInvoiceDate).toBe("2026-06-10");

    const doc = await get(`/purchase-bills/${id.bill}/self-invoice`);
    expect(doc.kind).toBe("rcm_self_invoice");
    expect(doc.statute).toMatch(/31\(3\)\(f\).*47A/);
    expect(doc.number).toBe(r.body.selfInvoiceNo);
    expect(doc.supplier.registration).toBe("unregistered");
    expect(doc.issuer.gstin).toBe("18AAPFU0939F1ZU");
    // 100 kg x 100 = 10,000 taxable at 5% intra-state -> CGST 250 + SGST 250.
    expect(doc.totals.taxable).toBe("10000.00");
    expect(doc.totals.cgst).toBe("250.00");
    expect(doc.totals.sgst).toBe("250.00");
  });

  it("does NOT raise a self-invoice for a registered RCM supplier (they issue the invoice)", async () => {
    const r = await post("/purchase-bills", {
      supplierId: id.reg, date: "2026-06-11", supplierInvoiceNo: "GM/55", supplierInvoiceDate: "2026-06-11",
      reverseCharge: true, lines: [{ itemId: id.yarn, qty: "10", rate: "100" }],
    });
    expect(r.status).toBe(201);
    expect(r.body.selfInvoiceNo).toBeNull();
    expect((await get(`/purchase-bills/${r.body.id}/self-invoice`)).error).toBe("not_a_self_invoice");
  });

  it("does NOT raise a self-invoice for an ordinary (forward-charge) unregistered purchase", async () => {
    const r = await post("/purchase-bills", {
      supplierId: id.unreg, date: "2026-06-12", supplierInvoiceNo: "KACHA-2", supplierInvoiceDate: "2026-06-12",
      lines: [{ itemId: id.yarn, qty: "5", rate: "100" }],
    });
    expect(r.status).toBe(201);
    expect(r.body.selfInvoiceNo).toBeNull();
  });

  it("flags a self-invoice raised more than 30 days after receipt (Rule 47A time limit)", async () => {
    // Supplier invoice (the receipt proxy) is 10 Jun; the bill is booked 20 Jul -> self-invoice 40 days late.
    const r = await post("/purchase-bills", {
      supplierId: id.unreg, date: "2026-07-20", supplierInvoiceNo: "KACHA-LATE", supplierInvoiceDate: "2026-06-10",
      reverseCharge: true, lines: [{ itemId: id.yarn, qty: "2", rate: "100" }],
    });
    expect(r.status).toBe(201);
    const watch = await get("/gst/work/rcm-self-invoice");
    expect(watch.limitDays).toBe(30);
    const late = watch.items.find((x: { number: string }) => x.number === r.body.number);
    expect(late, "the late self-invoice is surfaced").toBeTruthy();
    expect(late.state).toBe("late");
    expect(late.ageDays).toBe(40);
  });
});
