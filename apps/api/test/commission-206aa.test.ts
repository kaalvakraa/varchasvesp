import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { testApp } from "./helpers.js";

// Section 206AA: where a payee furnishes no PAN, tax is deducted at the floor the section carries
// rather than the ordinary rate. The domain engine already applies this (packages/domain/src/tds.ts,
// chosenRate), and the TDS deduction service honours it. Brokerage bills used to work the rate out
// from a hard-coded 2% constant instead, so a broker with no PAN was deducted at 2%.

let t: Awaited<ReturnType<typeof testApp>>;
let c: string;
const id: Record<string, string> = {};

const get = async (url: string) => (await t.call(c, "GET", url)).body;
const post = (url: string, body: unknown) => t.call(c, "POST", url, body);

const sellAndCollect = async (agentId: string, customerName: string, date: string) => {
  const groups = (await get("/accounts/groups")) as { id: string; key: string }[];
  const party = (await post("/accounts", { name: customerName, groupId: groups.find((x) => x.key === "sundry_debtors")!.id, stateCode: "27", agentId })).body.id;
  // 1,000 x Rs 2,000 = Rs 20,00,000 taxable, so 2% commission is Rs 40,000 — past the Rs 20,000 yearly limit.
  const inv = await post("/sales-invoices", { customerId: party, date, lines: [{ itemId: id.cloth, qty: "1000", rate: "2000" }] });
  expect(inv.status, JSON.stringify(inv.body)).toBe(201);
  const cash = ((await get("/accounts")) as { id: string; key: string }[]).find((a) => a.key === "cash")!.id;
  const paid = await post("/vouchers", { type: "receipt", date, lines: [{ accountId: cash, debit: inv.body.total }, { accountId: party, credit: inv.body.total }] });
  expect(paid.status, JSON.stringify(paid.body)).toBe(201);
};

beforeAll(async () => {
  t = await testApp();
  c = (await t.signup("commission206aa", { gstin: "27AAPFU0939F1ZV" })).cookie as string;
  const groups = (await get("/accounts/groups")) as { id: string; key: string }[];
  const creditors = groups.find((x) => x.key === "sundry_creditors")!.id;
  id.noPan = (await post("/accounts", { name: "Broker Without Pan", groupId: creditors, stateCode: "27", isAgent: true, commissionPct: "2" })).body.id;
  id.withPan = (await post("/accounts", { name: "Broker With Pan", groupId: creditors, stateCode: "27", isAgent: true, commissionPct: "2", pan: "ABCPB1234D" })).body.id;
  const setup = await get("/inventory/setup");
  id.cloth = (await post("/items", { name: "Commission Cloth", hsn: "5208", gstRate: "5", uomId: setup.uoms.find((u: { code: string }) => u.code === "PCS").id, rate: "2000" })).body.id;
});
afterAll(() => t.close());

describe("brokerage TDS follows section 206AA when the broker has no PAN", () => {
  it("deducts at the no-PAN floor, not the ordinary 2%, from a broker who furnished no PAN", async () => {
    await sellAndCollect(id.noPan, "Customer Of Pan Less Broker", "2026-10-01");
    expect(await get(`/reports/agent-commission?asOf=2026-10-02&agentId=${id.noPan}`)).toMatchObject({ rows: [{ due: "40000.00" }] });

    const bill = await post("/brokerage-bills", { agentId: id.noPan, date: "2026-10-02" });
    expect(bill.status, JSON.stringify(bill.body)).toBe(201);
    expect(bill.body).toMatchObject({ amount: "40000.00", tdsRate: "20.00", tds: "8000.00", net: "32000.00" });
  });

  it("deducts the ordinary 2% from a broker who did furnish a PAN", async () => {
    await sellAndCollect(id.withPan, "Customer Of Pan Holding Broker", "2026-10-03");

    const bill = await post("/brokerage-bills", { agentId: id.withPan, date: "2026-10-04" });
    expect(bill.status, JSON.stringify(bill.body)).toBe(201);
    expect(bill.body).toMatchObject({ amount: "40000.00", tdsRate: "2.00", tds: "800.00", net: "39200.00" });
  });
});
