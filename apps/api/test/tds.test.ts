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
    expect(after.files.deductees.content).toContain("AAAFS1234C,Shah Contractors LLP,194C,2026-11-03,50000.00");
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
