import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { TCS_SECTIONS } from "@varchasv/domain";
import { testApp } from "./helpers.js";

// Owner and CA decisions of 8 December 2026, pending the CA's sign-off: CA-007 (effective-dated thresholds on the date of deduction),
// the Income-tax Act 2025 section shown on returns and certificates, and CA-003 (TCS on notified luxury goods, collected on the sales invoice).

let t: Awaited<ReturnType<typeof testApp>>;
let c: string;
const id: Record<string, string> = {};

const get = async (url: string) => (await t.call(c, "GET", url)).body;
const post = (url: string, body: unknown) => t.call(c, "POST", url, body);
const LUXURY = "206C(1F) luxury";
const luxuryCollections = async () => ((await get("/tcs/collections")) as { section: string; status: string; invoiceId: string | null; base: string; tcs: string; rate: string }[]).filter((r) => r.section === LUXURY);

beforeAll(async () => {
  t = await testApp();
  // The books begin in FY 2024-25 so payments under the pre-April-2025 thresholds can be recorded.
  c = (await t.signup("ownertax", { booksFrom: "2024-04-01" })).cookie;
  await t.call(c, "PUT", "/settings/preferences", { "txn.futurePostingDays": "365" });
  const groups: { id: string; key: string }[] = await get("/accounts/groups");
  const group = (k: string) => groups.find((g) => g.key === k)!.id;
  id.broker = (await post("/accounts", { name: "Broker Co", groupId: group("sundry_creditors"), stateCode: "27", pan: "AAACB1234B" })).body.id;
  id.landlord = (await post("/accounts", { name: "Landlord LLP", groupId: group("sundry_creditors"), stateCode: "27", pan: "AAAFL1234L" })).body.id;
  id.contractor = (await post("/accounts", { name: "Fitout Co", groupId: group("sundry_creditors"), stateCode: "27", pan: "AAACF1234F" })).body.id;
  id.buyer = (await post("/accounts", { name: "Luxury Buyer", groupId: group("sundry_debtors"), stateCode: "27", pan: "ABCPL1234Q" })).body.id;
  const setup = await get("/inventory/setup");
  const pcs = setup.uoms.find((u: { code: string }) => u.code === "PCS")?.id ?? setup.uoms[0].id;
  id.watch = (await post("/items", { name: "Tourbillon Watch", hsn: "9101", gstRate: "18", uomId: pcs, luxuryGoods: "wristwatch" })).body.id;
  id.shirt = (await post("/items", { name: "Cotton Shirt", hsn: "6205", gstRate: "5", uomId: pcs })).body.id;
});
afterAll(() => t.close());

describe("CA-007: the threshold in force on the date tax is deducted (the earlier of credit and payment)", () => {
  it("applies the Rs 15,000 194H limit to commission credited before 1 April 2025 and paid after it", async () => {
    const base = { deducteeId: id.broker, section: "194H", date: "2025-04-05", base: "17000" };
    expect((await get(`/tds/preview?deducteeId=${id.broker}&section=194H&date=2025-04-05&base=17000`)).tds, "paid in April 2025: Rs 20,000 limit").toBe("0.00");
    expect((await get(`/tds/preview?deducteeId=${id.broker}&section=194H&date=2025-04-05&creditDate=2025-03-20&base=17000`)).tds).toBe("340.00");
    const d = await post("/tds/deductions", { ...base, creditDate: "2025-03-20" });
    expect(d.status, JSON.stringify(d.body)).toBe(201);
    expect(d.body).toMatchObject({ date: "2025-03-20", taxableBase: "17000.00", tds: "340.00" });
  });
  it("refuses a malformed credit date", async () => {
    expect((await post("/tds/deductions", { deducteeId: id.broker, section: "194H", date: "2025-04-05", base: "100", creditDate: "2025-02-30" })).status).toBe(400);
  });
});

describe("Income-tax Act, 2025: the section label in force on the transaction date", () => {
  it("shows 194-I as s.393(1) from 1 April 2026 on the quarterly return and the certificate, and 194I(b) before it", async () => {
    expect((await post("/tds/deductions", { deducteeId: id.landlord, section: "194I(b)", date: "2026-03-10", base: "60000" })).status).toBe(201);
    expect((await post("/tds/deductions", { deducteeId: id.landlord, section: "194I(b)", date: "2026-06-10", base: "60000" })).status).toBe(201);
    expect((await post("/tds/deductions", { deducteeId: id.contractor, section: "194C", date: "2026-06-12", base: "50000" })).status).toBe(201);
    const q1 = await get("/tds/26q?fy=2026-27&quarter=1");
    expect(q1.deductees.find((d: { section: string }) => d.section === "194I(b)")).toMatchObject({ section: "194I(b)", sectionLabel: "393(1) Sl. No. 2(ii)", sectionMappingPending: false });
    // CA answers of 9 Dec 2026: every code is mapped, 194C included (393(1) Sl. No. 6(i)).
    expect(q1.deductees.find((d: { section: string }) => d.section === "194C")).toMatchObject({ sectionLabel: "393(1) Sl. No. 6(i)", sectionMappingPending: false });
    expect(q1.files.deductees.content).toContain("AAAFL1234L,Landlord LLP,393(1) Sl. No. 2(ii),");
    const q4 = await get("/tds/26q?fy=2025-26&quarter=4");
    expect(q4.deductees[0]).toMatchObject({ section: "194I(b)", sectionLabel: "194I(b)", sectionMappingPending: false });
    expect(q4.files.deductees.content).toContain("AAAFL1234L,Landlord LLP,194I(b),");
    const cert = await get(`/tds/certificate?deducteeId=${id.landlord}&fy=2026-27&quarter=1`);
    expect(cert.rows[0]).toMatchObject({ section: "194I(b)", sectionLabel: "393(1) Sl. No. 2(ii)" });
    expect(((await get("/tds/deductions?fy=2026-27")) as { section: string; sectionLabel: string }[]).find((d) => d.section === "194I(b)")!.sectionLabel).toBe("393(1) Sl. No. 2(ii)");
  });
});

describe("CA-003: TCS on notified luxury goods, collected on the sales invoice", () => {
  const sell = (lines: { itemId: string; qty: string; rate: string }[], date = "2026-11-10") => post("/sales-invoices", { customerId: id.buyer, date, lines });

  it("takes the luxury category on an item and refuses one that is not notified", async () => {
    expect((await get(`/items/${id.watch}`)).luxuryGoods).toBe("wristwatch");
    expect((await t.call(c, "PATCH", `/items/${id.shirt}`, { luxuryGoods: "kurta" })).status).toBe(400);
  });

  it("collects nothing when the sale is not over Rs 10 lakh", async () => {
    const r = await sell([{ itemId: id.watch, qty: "1", rate: "800000" }]);      // 9,44,000 with GST
    expect(r.status).toBe(201);
    expect(r.body.tcs ?? null).toBeNull();
    expect(await luxuryCollections()).toHaveLength(0);
  });

  it("collects 1% of the whole value above Rs 10 lakh, posts it to TCS payable, and shows s.394(1) Sl. No. 6 on the return", async () => {
    const r = await sell([{ itemId: id.watch, qty: "1", rate: "900000" }, { itemId: id.shirt, qty: "1", rate: "1000" }]);   // watch 10,62,000 with GST
    expect(r.status).toBe(201);
    expect(r.body.tcs).toMatchObject({ section: LUXURY, base: "1062000.00", rate: "1.00", tcs: "10620.00", invoiceId: r.body.id });
    const [row] = await luxuryCollections();
    expect(row).toMatchObject({ invoiceId: r.body.id, tcs: "10620.00", status: "posted" });
    const ret = await get("/tcs/27eq?fy=2026-27&quarter=3");
    expect(ret.collectees.find((x: { section: string }) => x.section === LUXURY)).toMatchObject({ sectionLabel: "394(1) Sl. No. 6", tcs: "10620.00" });
    expect(ret.files.collectees.content).toContain("ABCPL1234Q,Luxury Buyer,394(1) Sl. No. 6,");
    // Cancelling the invoice cancels the collection with it.
    expect((await post(`/sales-invoices/${r.body.id}/cancel`, { reason: "Wrong buyer" })).status).toBe(200);
    expect((await luxuryCollections()).find((x) => x.invoiceId === r.body.id)!.status).toBe("cancelled");
  });

  it("tests each piece by default, and the luxury goods on the bill together when set per invoice", async () => {
    const pair = [{ itemId: id.watch, qty: "2", rate: "500000" }];                // two pieces of 5,90,000 with GST; 11,80,000 together
    const perItem = await sell(pair);
    expect(perItem.body.tcs ?? null, "per item (the default): no piece is over Rs 10 lakh").toBeNull();
    expect((await t.call(c, "PUT", "/settings/preferences", { "tax.luxuryTcsBasis": "per_invoice" })).status).toBe(200);
    const perInvoice = await sell(pair);
    expect(perInvoice.body.tcs).toMatchObject({ base: "1180000.00", tcs: "11800.00" });
    expect((await t.call(c, "PUT", "/settings/preferences", { "tax.luxuryTcsBasis": "per_box" })).status).toBe(400);
    expect((await t.call(c, "PUT", "/settings/preferences", { "tax.luxuryTcsBasis": "per_item" })).status).toBe(200);
  });

  it("collects nothing for a seller the section does not cover (turned off in the TCS section settings)", async () => {
    const enabled = TCS_SECTIONS.map((s) => s.code).filter((code) => code !== LUXURY);
    expect((await t.call(c, "PUT", "/tcs/section-settings", { enabledSections: enabled })).status).toBe(200);
    const r = await sell([{ itemId: id.watch, qty: "1", rate: "2000000" }]);
    expect(r.status).toBe(201);
    expect(r.body.tcs ?? null).toBeNull();
    expect((await luxuryCollections()).some((x) => x.invoiceId === r.body.id)).toBe(false);
  });
});
