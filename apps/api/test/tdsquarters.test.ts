import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { testApp } from "./helpers.js";

// A deposit belongs to the quarter of the deductions it pays for, not the quarter it was paid in.
let t: Awaited<ReturnType<typeof testApp>>;
let c: string;
const id: Record<string, string> = {};

const get = async (url: string) => (await t.call(c, "GET", url)).body;
const post = (url: string, body: unknown) => t.call(c, "POST", url, body);
type Return = { challans: { bsrCode: string; challanSerial: string; paidOn: string }[]; deductees: { name: string; tds: string; bsrCode: string | null; challanSerial: string | null; depositedOn: string | null }[]; totals: { deducted: string; deposited: string }; warnings: { code: string }[] };
const q = (fy: string, quarter: number) => get(`/tds/26q?fy=${fy}&quarter=${quarter}`) as Promise<Return>;
const deduct = async (date: string, base = "100000") => (await post("/tds/deductions", { deducteeId: id.firm, section: "194C", date, base })).body as { id: string; tds: string };
const challan = async (paidOn: string, amount: string, serial: string, deductionIds: string[]) => post("/tds/challans", { paidOn, amount, accountId: id.cash, bsrCode: "0510308", challanSerial: serial, kind: "tds", deductionIds });

beforeAll(async () => {
  t = await testApp();
  c = (await t.signup("tdsquarters")).cookie;
  // These cases work out year-end and later-year figures at fixed dates ahead of today. That is not what they test, so the business opens the years and widens its window.
  await t.call(c, "PUT", "/settings/preferences", { "txn.futurePostingDays": "365" });
  await t.call(c, "POST", "/fiscal-years", { fromYear: 2026, toYear: 2028 });
  const groups: { id: string; key: string }[] = await get("/accounts/groups");
  id.firm = (await post("/accounts", { name: "Quarter Contractors LLP", groupId: groups.find((g) => g.key === "sundry_creditors")!.id, stateCode: "27", pan: "AAAFQ1234C" })).body.id;
  id.cash = (await get("/accounts")).find((a: { key: string | null }) => a.key === "cash")?.id;
});
afterAll(() => t.close());

describe("quarterly 26Q challans follow the deductions", () => {
  it("reports June tax deposited on 7 July in the June quarter, with its BSR code, serial and date, and not in the July quarter", async () => {
    const june = await deduct("2026-06-20");
    expect(june.tds).toBe("2000.00");
    expect((await challan("2026-07-07", "2000", "00007", [june.id])).status).toBe(201);
    const q1 = await q("2026-27", 1);
    expect(q1.deductees).toEqual([expect.objectContaining({ name: "Quarter Contractors LLP", tds: "2000.00", bsrCode: "0510308", challanSerial: "00007", depositedOn: "2026-07-07" })]);
    expect(q1.challans.map((x) => x.challanSerial)).toEqual(["00007"]);
    expect(q1.totals).toEqual({ deducted: "2000.00", deposited: "2000.00" });
    expect(q1.warnings.map((w) => w.code)).not.toContain("deposit_mismatch");
    const q2 = await q("2026-27", 2);
    expect(q2.challans).toEqual([]);                                   // a deposit for June is not July's
    expect(q2.totals).toEqual({ deducted: "0.00", deposited: "0.00" });
  });

  it("does the same across the year end: March tax deposited in April is in the March quarter", async () => {
    const march = await deduct("2027-03-25");
    expect((await challan("2027-04-07", "2000", "00031", [march.id])).status).toBe(201);
    const q4 = await q("2026-27", 4);
    expect(q4.deductees.find((d) => d.challanSerial === "00031")).toMatchObject({ depositedOn: "2027-04-07", bsrCode: "0510308" });
    expect(q4.totals).toEqual({ deducted: "2000.00", deposited: "2000.00" });
    expect((await q("2027-28", 1)).challans).toEqual([]);
  });

  it("counts a challan that pays for two quarters only for the deductions of the quarter being reported, and one deduction with no challan stays unpaid", async () => {
    const aug = await deduct("2026-08-10");
    const sep = await deduct("2026-09-18");
    const lone = await deduct("2026-09-28");
    expect((await challan("2026-10-07", "4000", "00044", [aug.id, sep.id])).status).toBe(201);   // one challan for August and September
    const q2 = await q("2026-27", 2);
    expect(q2.challans.map((x) => x.challanSerial)).toEqual(["00044"]);
    expect(q2.totals).toEqual({ deducted: "6000.00", deposited: "4000.00" });                      // the third deduction has no challan
    expect(q2.warnings.map((w) => w.code)).toContain("deposit_mismatch");
    expect(q2.deductees.filter((d) => d.challanSerial === null)).toHaveLength(1);
    expect(lone.tds).toBe("2000.00");
  });

  it("includes several challans for one quarter, and a challan with no link when it was paid inside the quarter", async () => {
    const a = await deduct("2026-12-05"), b = await deduct("2026-12-20");
    expect((await challan("2026-12-30", "2000", "00051", [a.id])).status).toBe(201);
    expect((await challan("2027-01-07", "2000", "00052", [b.id])).status).toBe(201);
    expect((await challan("2026-11-15", "500", "00053", [])).status).toBe(201);                    // paid in the quarter, linked to nothing
    const q3 = await q("2026-27", 3);
    expect(q3.challans.map((x) => x.challanSerial)).toEqual(["00053", "00051", "00052"]);
    expect(q3.totals).toEqual({ deducted: "4000.00", deposited: "4500.00" });
  });
});
