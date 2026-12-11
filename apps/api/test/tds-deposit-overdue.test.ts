import { afterAll, beforeAll, expect, it } from "vitest";
import { testApp } from "./helpers.js";

// Tax deducted has to reach the government by the 7th of the following month (the 30th of April for March),
// and interest runs under section 201(1A) at 1.5% a month from the day it was due until it is paid. Nothing in
// the month-end checklist asked whether that had happened, so a business could close a month with deducted tax
// still sitting in TDS payable and learn about the interest only when the quarter's return was prepared.

let t: Awaited<ReturnType<typeof testApp>>, c: string;
const id: Record<string, string> = {};
const get = async (url: string) => (await t.call(c, "GET", url)).body;
const post = (url: string, body: unknown) => t.call(c, "POST", url, body);
type Item = { key: string; count: number; clear: boolean; items?: { ref: string; detail: string; amount?: string }[] };
const item = async (period: string) =>
  ((await get(`/close/checklist?period=${period}`)) as { items: Item[] }).items.find((i) => i.key === "tdsDepositOverdue")!;

beforeAll(async () => {
  t = await testApp();
  c = (await t.signup("tds-deposit-overdue")).cookie;
  const groups: { id: string; key: string }[] = await get("/accounts/groups");
  id.firm = (await post("/accounts", { name: "Overdue Contractors LLP", groupId: groups.find((g) => g.key === "sundry_creditors")!.id, stateCode: "27", pan: "AAAFQ1234C" })).body.id;
  id.cash = ((await get("/accounts")) as { id: string; key: string | null }[]).find((a) => a.key === "cash")!.id;
});
afterAll(() => t?.close());

it("names tax whose deposit date has gone by with nothing deposited", async () => {
  const june = await post("/tds/deductions", { deducteeId: id.firm, section: "194C", date: "2026-06-20", base: "100000" });
  expect(june.status, JSON.stringify(june.body)).toBe(201);
  expect(june.body.tds).toBe("2000.00");

  // July's close is as of 31 July, by which the 7 July date for June's tax has gone by.
  const flagged = await item("2026-07");
  expect(flagged.clear).toBe(false);
  expect(flagged.count).toBe(1);
  expect(flagged.items![0]!.ref).toBe("Overdue Contractors LLP");
  // The checklist shows a line's ref and detail, so the due date, the section and the figure still owed all
  // have to be in the detail to be of any use to whoever is closing the month.
  expect(flagged.items![0]!.detail).toContain("2026-07-07");
  expect(flagged.items![0]!.detail).toContain("2000.00");
  expect(flagged.items![0]!.detail).toContain("194C");
});

it("goes quiet once the tax has been deposited", async () => {
  const rows = (await get("/tds/deductions")) as { id: string; date: string }[];
  const june = rows.find((r) => r.date === "2026-06-20")!;
  const filed = await post("/tds/challans", { paidOn: "2026-07-07", amount: "2000", accountId: id.cash, bsrCode: "0510308", challanSerial: "00077", kind: "tds", deductionIds: [june.id] });
  expect(filed.status, JSON.stringify(filed.body)).toBe(201);

  const after = await item("2026-07");
  expect(after.clear).toBe(true);
  expect(after.count).toBe(0);
});

it("leaves tax alone whose deposit date has not arrived yet", async () => {
  const july = await post("/tds/deductions", { deducteeId: id.firm, section: "194C", date: "2026-07-20", base: "100000" });
  expect(july.status, JSON.stringify(july.body)).toBe(201);

  // July's tax is due on 7 August, which is after the 31 July the month is closed as of.
  expect(await item("2026-07")).toMatchObject({ clear: true, count: 0 });
  // By the end of August it is overdue.
  const august = await item("2026-08");
  expect(august.clear).toBe(false);
  expect(august.items![0]!.detail).toContain("2026-08-07");
});
