import {it, expect} from "vitest";
import {testApp} from "./helpers.js";
import {gstinCheckChar} from "@varchasv/domain";

it("includes a taxable asset disposal once in GSTR1 and 3B with posted buyer facts", async () => {
  const t = await testApp();
  try {
    const c = (await t.signup("asset-gst-source", {gstin: "27AAPFU0939F1ZV"})).cookie;
    const post = (url: string, body: unknown) => t.call(c, "POST", url, body);
    const cls = await post("/assets/classes", {preset: "computers"});
    const accounts = (await t.call(c, "GET", "/accounts")).body;
    const cash = accounts.find((a: {key: string}) => a.key === "cash").id;
    const asset = await post("/assets", {classId: cls.body.id, name: "GST disposal source", purchaseDate: "2026-04-01", cost: "100000", acquisition: "opening"});
    expect(asset.status).toBe(201);
    const sale = await post(`/assets/${asset.body.id}/dispose`, {date: "2026-11-20", saleValue: "100000", accountId: cash, gstRate: "18", buyerStateCode: "29", buyerGstin: "29AAGCB7383J1Z4", hsn: "8471"});
    expect(sale.status).toBe(200);
    const one = (await t.call(c, "GET", "/gst/gstr1?period=112026")).body;
    expect(one.json.b2b).toEqual(expect.arrayContaining([expect.objectContaining({ctin: "29AAGCB7383J1Z4", inv: [expect.objectContaining({inum: sale.body.number, val: 118000})]})]));
    const three = (await t.call(c, "GET", "/gst/gstr3b?period=112026")).body;
    expect(three["3.1"].a_taxable).toMatchObject({taxable: "100000.00", igst: "18000.00"});
    expect(one.json.hsn.hsn_b2b).toEqual(expect.arrayContaining([expect.objectContaining({hsn_sc: "8471", txval: 100000, iamt: 18000})]));
    expect((await post(`/assets/${asset.body.id}/dispose`, {date: "2026-11-20", saleValue: "100000", accountId: cash, gstRate: "18"})).status).toBe(409);
  } finally {await t.close();}
});

it("posts UTGST for an intra-UT asset disposal", async () => {
  const t = await testApp();
  try {
    const stem = "04AAPFU0939F1Z";
    const c = (await t.signup("asset-utgst", {stateCode: "04", gstin: stem + gstinCheckChar(stem)})).cookie;
    const post = (url: string, body: unknown) => t.call(c, "POST", url, body);
    const cls = await post("/assets/classes", {preset: "computers"});
    const accounts = (await t.call(c, "GET", "/accounts")).body;
    const cash = accounts.find((a: {key: string}) => a.key === "cash").id;
    const asset = await post("/assets", {classId: cls.body.id, name: "UT disposal", purchaseDate: "2026-04-01", cost: "100000", acquisition: "opening"});
    expect((await post(`/assets/${asset.body.id}/dispose`, {date: "2026-11-20", saleValue: "100000", accountId: cash, gstRate: "18", buyerStateCode: "04", hsn: "8471"})).status).toBe(200);
    const balances = (await t.call(c, "GET", "/accounts")).body;
    expect(balances.find((a: {key: string}) => a.key === "output_utgst").balance).toBe("-9000.00");
    expect(balances.find((a: {key: string}) => a.key === "output_sgst").balance).toBe("0.00");
  } finally {await t.close();}
});

// A fixed asset bought on a tax invoice carries input tax like any other purchase. The asset is not a
// purchase bill, so the ITC the ledger holds has to reach GSTR-3B from the asset record itself.
it("claims the input tax on an asset bought with eligible ITC in GSTR-3B", async () => {
  const t = await testApp();
  try {
    const stem = "27AAGCB7383J1Z";
    const c = (await t.signup("asset-itc-3b", {gstin: "27AAPFU0939F1ZV"})).cookie;
    const cls = await t.call(c, "POST", "/assets/classes", {preset: "computers"});
    const cash = (await t.call(c, "GET", "/accounts")).body.find((a: {key: string}) => a.key === "cash").id;
    const bought = await t.call(c, "POST", "/assets", {classId: cls.body.id, name: "Billing laptop", purchaseDate: "2026-11-18", cost: "100000", acquisition: "paid",
      accountId: cash, gstRate: "18", supplierGstin: stem + gstinCheckChar(stem), invoiceRef: "LAP/77", itcTreatment: "eligible",
      itcReason: "Reviewed business computer", itcEvidence: "Reviewed invoice LAP/77"});
    expect(bought.status, JSON.stringify(bought.body)).toBe(201);

    // The ledger holds the credit, so the return must claim it too.
    const balances = (await t.call(c, "GET", "/accounts")).body;
    expect(balances.find((a: {key: string}) => a.key === "input_cgst").balance).toBe("9000.00");

    const three = (await t.call(c, "GET", "/gst/gstr3b?period=112026")).body;
    expect(three["4"].a5_allOther).toMatchObject({cgst: "9000.00", sgst: "9000.00"});
  } finally {await t.close();}
});

// Tax the business chose to capitalise went into the asset's cost and was never taken as credit, so
// the return must not claim it. The decision recorded on the asset is what the return follows.
it("leaves the input tax on a capitalised asset out of GSTR-3B", async () => {
  const t = await testApp();
  try {
    const stem = "27AAGCB7383J1Z";
    const c = (await t.signup("asset-itc-blocked", {gstin: "27AAPFU0939F1ZV"})).cookie;
    const cls = await t.call(c, "POST", "/assets/classes", {preset: "computers"});
    const cash = (await t.call(c, "GET", "/accounts")).body.find((a: {key: string}) => a.key === "cash").id;
    const bought = await t.call(c, "POST", "/assets", {classId: cls.body.id, name: "Staff car", purchaseDate: "2026-11-18", cost: "100000", acquisition: "paid",
      accountId: cash, gstRate: "18", supplierGstin: stem + gstinCheckChar(stem), invoiceRef: "CAR/9", itcTreatment: "capitalise",
      itcReason: "Motor car, section 17(5): credit blocked, tax capitalised", itcEvidence: "Reviewed invoice CAR/9"});
    expect(bought.status, JSON.stringify(bought.body)).toBe(201);

    const three = (await t.call(c, "GET", "/gst/gstr3b?period=112026")).body;
    expect(three["4"].a5_allOther).toMatchObject({cgst: "0.00", sgst: "0.00"});
  } finally {await t.close();}
});

it("posts UTGST for an intra-UT asset acquisition", async () => {
  const t = await testApp();
  try {
    const stem = "04AAPFU0939F1Z";
    const c = (await t.signup("asset-buy-utgst", {stateCode: "04", gstin: stem + gstinCheckChar(stem)})).cookie;
    const cls = await t.call(c, "POST", "/assets/classes", {preset: "computers"});
    const accounts = (await t.call(c, "GET", "/accounts")).body;
    const cash = accounts.find((a: {key: string}) => a.key === "cash").id;
    const bought = await t.call(c, "POST", "/assets", {classId: cls.body.id, name: "UT purchase", purchaseDate: "2026-11-20", cost: "100000", acquisition: "paid", accountId: cash, gstRate: "18", supplierGstin: stem + gstinCheckChar(stem),invoiceRef:"UT/101",itcTreatment:"eligible",itcReason:"Reviewed business computer",itcEvidence:"Reviewed invoice UT/101"});
    expect(bought.status).toBe(201);
    const balances = (await t.call(c, "GET", "/accounts")).body;
    expect(balances.find((a: {key: string}) => a.key === "input_utgst").balance).toBe("9000.00");
    expect(balances.find((a: {key: string}) => a.key === "input_sgst").balance).toBe("0.00");
  } finally {await t.close();}
});
