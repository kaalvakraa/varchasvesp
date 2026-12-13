import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { testApp } from "./helpers.js";

let t: Awaited<ReturnType<typeof testApp>>;
let c: string;
const id: Record<string, string> = {};

const get = async (url: string) => (await t.call(c, "GET", url)).body;
const post = (url: string, body: unknown) => t.call(c, "POST", url, body);
const closing = async (accountId: string) => (await get(`/reports/ledger/${accountId}?from=2026-01-01&to=2027-12-31`)).closing as string;

beforeAll(async () => {
  t = await testApp();
  c = (await t.signup("tds")).cookie;
  // These cases work out year-end and later-year figures at fixed dates ahead of today. That is not what they test, so the business opens the years and widens its window.
  await t.call(c, "PUT", "/settings/preferences", { "txn.futurePostingDays": "365" });
  await t.call(c, "POST", "/fiscal-years", { fromYear: 2026, toYear: 2028 });
  const groups: { id: string; key: string }[] = await get("/accounts/groups");
  const group = (k: string) => groups.find((g) => g.key === k)!.id;
  id.firm = (await post("/accounts", { name: "Shah Contractors LLP", groupId: group("sundry_creditors"), stateCode: "27", pan: "AAAFS1234C" })).body.id;
  id.person = (await post("/accounts", { name: "Dr Mehta", groupId: group("sundry_creditors"), stateCode: "27", pan: "ABCPM1234D" })).body.id;
  id.nopan = (await post("/accounts", { name: "Cash Labour", groupId: group("sundry_creditors"), stateCode: "27" })).body.id;
  id.expense = (await get("/accounts")).find((a: { key: string | null }) => a.key === "cash")?.id;
});
afterAll(() => t.close());

describe("TDS on payments other than salary", () => {
  it("lists the sections and previews the tax without posting anything", async () => {
    expect((await get("/tds/sections")).map((s: { code: string }) => s.code)).toContain("194C");
    const p = await get(`/tds/preview?deducteeId=${id.firm}&section=194C&date=2026-11-03&base=50000`);
    expect(p).toMatchObject({ rate: "2.00", tds: "1000.00", individual: false });
    expect(await closing(id.firm)).toBe("0.00");
  });

  it("holds the tax back from the payee and records it", async () => {
    const d = await post("/tds/deductions", { deducteeId: id.firm, section: "194C", date: "2026-11-03", base: "50000", note: "Shop fitting" });
    expect(d.status).toBe(201);
    expect(d.body).toMatchObject({ tds: "1000.00", taxableBase: "50000.00", challanId: null });
    // Debiting the supplier by the tax leaves less owed to them (a credit balance).
    expect(await closing(id.firm)).toBe("1000.00");
    // A professional taxed at 10%, and a payee with no PAN at 20%.
    expect((await post("/tds/deductions", { deducteeId: id.person, section: "194J(b)", date: "2026-11-05", base: "80000" })).body).toMatchObject({ rate: "10.00", tds: "8000.00" });
    expect((await post("/tds/deductions", { deducteeId: id.nopan, section: "194C", date: "2026-11-06", base: "40000" })).body).toMatchObject({ rate: "20.00", tds: "8000.00", noPan: true });
  });

  it("counts small payments toward the year's limit even when no tax is due yet", async () => {
    const a = await post("/tds/deductions", { deducteeId: id.person, section: "194A", date: "2026-11-07", base: "6000" });
    expect(a.body).toMatchObject({ tds: "0.00", taxableBase: "0.00" });
    const b = await post("/tds/deductions", { deducteeId: id.person, section: "194A", date: "2026-11-08", base: "6000" });
    // 12,000 is over the 10,000 limit: all of it is taxed now, 10% = 1,200.
    expect(b.body).toMatchObject({ taxableBase: "12000.00", tds: "1200.00" });
  });

  it("refuses an unknown section, a non-party account and a bad amount", async () => {
    expect((await post("/tds/deductions", { deducteeId: id.firm, section: "999", date: "2026-11-03", base: "100" })).body.error).toBe("unknown_section");
    expect((await post("/tds/deductions", { deducteeId: id.expense, section: "194C", date: "2026-11-03", base: "100000" })).body.error).toBe("not_a_party");
    expect((await post("/tds/deductions", { deducteeId: id.firm, section: "194C", date: "2026-11-03", base: "0" })).body.error).toBe("invalid_amount");
  });

  it("files the deductions under a challan and builds the quarterly return", async () => {
    const list = await get("/tds/deductions?fy=2026-27&quarter=3");
    expect(list.length).toBe(5);
    const mine = list.filter((d: { section: string; tds: string }) => d.section !== "194A" || d.tds !== "0.00").map((d: { id: string }) => d.id);
    const before = await get("/tds/26q?fy=2026-27&quarter=3");
    expect(before.totals).toMatchObject({ deducted: "18200.00", deposited: "0.00" });
    expect(before.warnings.map((w: { code: string }) => w.code)).toEqual(expect.arrayContaining(["tan_missing", "pan_missing", "deposit_mismatch"]));
    expect((await post("/tds/challans", { paidOn: "2026-12-05", amount: "18200", accountId: id.expense, bsrCode: "123", challanSerial: "00001" })).status).toBe(400);
    const ch = await post("/tds/challans", { paidOn: "2026-12-05", amount: "18200", accountId: id.expense, bsrCode: "0510308", challanSerial: "00001", deductionIds: mine });
    expect(ch.status).toBe(201);
    const after = await get("/tds/26q?fy=2026-27&quarter=3");
    expect(after.totals).toEqual({ deducted: "18200.00", deposited: "18200.00" });
    expect(after.warnings.map((w: { code: string }) => w.code)).not.toContain("deposit_mismatch");
    expect(after.deductees.find((d: { name: string }) => d.name === "Shah Contractors LLP")).toMatchObject({ bsrCode: "0510308", challanSerial: "00001", section: "194C" });
    expect(after.files.deductees.content).toContain("AAAFS1234C,Shah Contractors LLP,393(1) Sl. No. 6(i),393(1) Sl.6(i),,2026-11-03,50000.00");
    // Another quarter is empty.
    expect((await get("/tds/26q?fy=2026-27&quarter=2")).deductees).toEqual([]);
    // A deposited deduction cannot be cancelled until the challan is.
    const firm = list.find((d: { deductee: string }) => d.deductee === "Shah Contractors LLP");
    expect((await post(`/tds/deductions/${firm.id}/cancel`, { reason: "Wrong amount" })).body.error).toBe("tds_deposited");
    expect((await post(`/tds/challans/${ch.body.id}/cancel`, { reason: "Wrong bank" })).status).toBe(200);
    expect((await post(`/tds/deductions/${firm.id}/cancel`, { reason: "Wrong amount" })).status).toBe(200);
    expect(await closing(id.firm)).toBe("0.00");
  });

  it("is private to the business", async () => {
    const other = (await t.signup("tds-other")).cookie;
    expect((await t.call(other, "GET", "/tds/deductions")).body).toEqual([]);
    expect((await t.call(other, "POST", "/tds/deductions", { deducteeId: id.firm, section: "194C", date: "2026-11-03", base: "50000" })).status).toBe(400);
  });
});

describe("certificate and 194Q tracker", () => {
  it("gives a payee's quarterly certificate from the deductions and challans, and nothing when there are none", async () => {
    const cert = await get(`/tds/certificate?deducteeId=${id.person}&fy=2026-27&quarter=3`);
    expect(cert).toMatchObject({ number: expect.stringMatching(/^16A\/2026-27\/Q3\//), totals: { tds: "9200.00" }, deductee: { name: "Dr Mehta", pan: "ABCPM1234D" } });
    expect(cert.rows.map((r: { section: string }) => r.section).sort()).toEqual(["194A", "194J(b)"]);
    expect((await t.call(c, "GET", `/tds/certificate?deducteeId=${id.person}&fy=2026-27&quarter=1`)).body.error).toBe("no_deductions");
  });

  it("lists suppliers against the 194Q limit", async () => {
    const r = await get("/tds/194q?fy=2026-27");
    expect(r).toMatchObject({ limit: "5000000.00", totalShortfall: "0.00" });
    expect(Array.isArray(r.rows)).toBe(true);
  });
});

describe("tax collected at source", () => {
  it("collects from a customer, deposits it and builds the 27EQ files", async () => {
    const groups: { id: string; key: string }[] = await get("/accounts/groups");
    const buyer = (await post("/accounts", { name: "Scrap Buyer", groupId: groups.find((g) => g.key === "sundry_debtors")!.id, stateCode: "27", pan: "AAACS1234E" })).body.id;
    const scrapUrl = (date: string) => `/tcs/preview?customerId=${buyer}&section=${encodeURIComponent("206C(1) scrap")}&base=200000&date=${date}`;
    expect(await get(scrapUrl("2026-03-31"))).toMatchObject({ rate: "1.00", tcs: "2000.00" });     // the rate in force the day before
    expect(await get(scrapUrl("2026-04-01"))).toMatchObject({ rate: "2.00", tcs: "4000.00" });     // and from 1 April 2026
    expect(await get(`/tcs/preview?customerId=${buyer}&section=${encodeURIComponent("206C(1) scrap")}&base=200000&rate=1&date=2026-11-10`)).toMatchObject({ rate: "2.00", overrideIgnored: "below_statutory" });
    const r = await post("/tcs/collections", { customerId: buyer, section: "206C(1) scrap", date: "2026-11-10", base: "200000" });
    expect(r.status).toBe(201);
    expect(await closing(buyer)).toBe("4000.00");
    expect((await post("/tcs/collections", { customerId: buyer, section: "nonsense", date: "2026-11-10", base: "100" })).body.error).toBe("unknown_section");
    const before = await get("/tcs/27eq?fy=2026-27&quarter=3");
    expect(before.totals).toEqual({ collected: "4000.00", deposited: "0.00" });
    expect(before.warnings.map((w: { code: string }) => w.code)).toContain("deposit_mismatch");
    const ch = await post("/tds/challans", { paidOn: "2026-11-20", amount: "4000", accountId: id.expense, bsrCode: "0510308", challanSerial: "00002", kind: "tcs", deductionIds: [r.body.id] });
    expect(ch.status).toBe(201);
    const after = await get("/tcs/27eq?fy=2026-27&quarter=3");
    expect(after.totals).toEqual({ collected: "4000.00", deposited: "4000.00" });
    expect(after.files.collectees.content).toContain("AAACS1234E,Scrap Buyer,394(1) Sl. No. 4,");
    // The TDS return is unaffected by a TCS challan.
    expect((await get("/tds/26q?fy=2026-27&quarter=3")).challans.some((x: { bsrCode: string; challanSerial: string }) => x.challanSerial === "00002")).toBe(false);
    expect((await post(`/tcs/collections/${r.body.id}/cancel`, { reason: "Wrong party" })).body.error).toBe("tds_deposited");
    expect((await post(`/tds/challans/${ch.body.id}/cancel`, { reason: "Wrong bank" })).status).toBe(200);
    expect((await post(`/tcs/collections/${r.body.id}/cancel`, { reason: "Wrong party" })).status).toBe(200);
  });
});

describe("section 393 numbering", () => {
  it("uses built-in references and carries pasted overrides into the 26Q file and the certificate", async () => {
    const defaults = await get("/tds/section-map");
    expect(defaults.find((m: { legacySection: string }) => m.legacySection === "194J(b)")).toMatchObject({ newRef: "393(1) Sl.6(iii)(b)", paymentCode: null });
    expect((await t.call(c, "PUT", "/tds/section-map", { text: "999\tX" })).body.error).toBe("unknown_section");
    expect((await t.call(c, "PUT", "/tds/section-map", { text: "194J(b);393(1) Table Sl. 6(ii);1027\n194C,393(1) Table Sl. 6(i)" })).body).toMatchObject({ ok: true, saved: 2 });
    const map = await get("/tds/section-map");
    expect(map.find((m: { legacySection: string }) => m.legacySection === "194J(b)")).toMatchObject({ newRef: "393(1) Table Sl. 6(ii)", paymentCode: "1027" });
    const q = await get("/tds/26q?fy=2026-27&quarter=3");
    expect(q.deductees.find((d: { section: string }) => d.section === "194J(b)")).toMatchObject({ newRef: "393(1) Table Sl. 6(ii)", paymentCode: "1027" });
    expect(q.files.deductees.content.split("\n")[0]).toContain("Section 393 reference");
    const cert = await get(`/tds/certificate?deducteeId=${id.person}&fy=2026-27&quarter=3`);
    expect(cert.rows.find((r: { section: string }) => r.section === "194J(b)")).toMatchObject({ newRef: "393(1) Table Sl. 6(ii)" });
    expect((await t.call(c, "DELETE", "/tds/section-map/194C")).status).toBe(200);
    expect((await get("/tds/section-map")).find((m: { legacySection: string }) => m.legacySection === "194C").newRef).toBe("393(1) Sl.6(i)");
    expect((await t.call(c, "PUT", "/tds/section-map", { text: "\n" })).status).toBe(400);
  });
});


describe("deductions by the rule in force, the no-PAN rate and exceptions", () => {
  let payee = "", panless = "", plain: string;
  const preview = (deducteeId: string, section: string, date: string, base: string, extra = "") => get(`/tds/preview?deducteeId=${deducteeId}&section=${encodeURIComponent(section)}&date=${date}&base=${base}${extra}`);
  beforeAll(async () => {
    const groups: { id: string; key: string }[] = await get("/accounts/groups");
    const creditors = groups.find((g) => g.key === "sundry_creditors")!.id;
    payee = (await post("/accounts", { name: "Rent Landlord Co", groupId: creditors, stateCode: "27", pan: "AAACL1234E" })).body.id;
    panless = (await post("/accounts", { name: "No PAN Contractor", groupId: creditors, stateCode: "27" })).body.id;
    plain = "ok";
  });

  it("taxes monthly building rent in both 2025 and 2026", async () => {
    expect(plain).toBe("ok");
    expect(await preview(payee, "194I(b)", "2026-06-10", "100000")).toMatchObject({ rate: "10.00", taxableBase: "100000.00", tds: "10000.00" });
    expect(await preview(payee, "194I(b)", "2026-03-10", "100000")).toMatchObject({ tds: "10000.00" });
  });

  it("adds the instalments of one month, and a deduction already recorded for that month is not taxed twice", async () => {
    expect((await post("/tds/deductions", { deducteeId: payee, section: "194I(b)", date: "2026-07-05", base: "30000" })).body).toMatchObject({ tds: "0.00" });
    const second = await post("/tds/deductions", { deducteeId: payee, section: "194I(b)", date: "2026-07-20", base: "30000" });
    expect(second.body).toMatchObject({ taxableBase: "60000.00", tds: "6000.00" });
    expect((await post("/tds/deductions", { deducteeId: payee, section: "194I(b)", date: "2026-07-25", base: "10000" })).body).toMatchObject({ taxableBase: "10000.00", tds: "1000.00" });
    expect(await preview(payee, "194I(b)", "2026-08-02", "30000")).toMatchObject({ tds: "0.00" });                 // the next month starts again
  });

  it("taxes a director's fee of 40000 and not a professional fee of 40000", async () => {
    expect(await preview(payee, "194J(dir)", "2026-06-10", "40000")).toMatchObject({ rate: "10.00", tds: "4000.00" });
    expect(await preview(payee, "194J(b)", "2026-06-10", "40000")).toMatchObject({ tds: "0.00" });
  });

  it("deducts at the higher rate with no PAN even when a low rate is typed, and records what was set aside", async () => {
    expect(await preview(panless, "194C", "2026-06-10", "100000", "&rate=1")).toMatchObject({ rate: "20.00", tds: "20000.00", noPan: true, overrideIgnored: "no_pan" });
    const r = await post("/tds/deductions", { deducteeId: panless, section: "194C", date: "2026-06-10", base: "100000", rate: "1" });
    expect(r.body).toMatchObject({ tds: "20000.00", noPan: true });
    const audited = ((await get("/audit-log?limit=100")) as { entity: string; entityId: string; after: { typedRate?: string; typedRateIgnored?: string } | null }[]).find((e) => e.entity === "tds_deduction" && e.entityId === r.body.id);
    expect(audited?.after).toMatchObject({ typedRate: "1", typedRateIgnored: "no_pan" });
  });

  it("accepts a lower rate only from an exception recorded with its authority and validity, and only with the approve right", async () => {
    const exception = { authority: "Assessing Officer", reference: "LDC/2026/0042", validFrom: "2026-04-01", validTo: "2027-03-31", rate: "0.5" };
    const withPan = await post("/tds/deductions", { deducteeId: payee, section: "194C", date: "2026-06-12", base: "100000", exception });
    expect(withPan.status).toBe(201);
    expect(withPan.body).toMatchObject({ rate: "0.50", tds: "500.00" });
    const audited = ((await get("/audit-log?limit=100")) as { entity: string; entityId: string; after: { exceptionApplied?: boolean; exception?: { reference: string } } | null }[]).find((e) => e.entity === "tds_deduction" && e.entityId === withPan.body.id);
    expect(audited?.after).toMatchObject({ exceptionApplied: true, exception: { reference: "LDC/2026/0042" } });
    const expired = await post("/tds/deductions", { deducteeId: payee, section: "194C", date: "2027-04-02", base: "100000", exception });
    expect(expired.body).toMatchObject({ rate: "2.00", tds: "2000.00" });
    expect((await post("/tds/deductions", { deducteeId: panless, section: "194C", date: "2026-06-13", base: "100000", exception })).body).toMatchObject({ rate: "20.00" });
    expect((await post("/tds/deductions", { deducteeId: payee, section: "194C", date: "2026-06-12", base: "100000", exception: { ...exception, validFrom: "2027-01-01", validTo: "2026-01-01" } })).status).toBe(400);
  });
});
