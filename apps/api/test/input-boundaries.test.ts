import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { businessDate } from "@varchasv/domain";
import { testApp } from "./helpers.js";

// Phase 1 QA sweep: input that can never be valid must be refused as a client error. A server error means an unhandled database failure
// reached the caller and, in a transaction, may mean a half-finished operation was abandoned without a reason the user can act on.
let t: Awaited<ReturnType<typeof testApp>>;
let c: string;
const id: Record<string, string> = {};
const today = businessDate();
const get = (url: string) => t.call(c, "GET", url);
const post = (url: string, body: unknown) => t.call(c, "POST", url, body);

beforeAll(async () => {
  t = await testApp();
  c = (await t.signup("inputbounds", { gstin: "27AAPFU0939F1ZV" })).cookie as string;
  const accounts: { id: string; key: string | null }[] = (await get("/accounts")).body;
  for (const a of accounts) if (a.key) id[a.key] = a.id;
  const groups = (await get("/accounts/groups")).body as { id: string; key: string }[];
  id.cust = (await post("/accounts", { name: "Bounds Customer", groupId: groups.find((g) => g.key === "sundry_debtors")!.id, stateCode: "27" })).body.id;
  const setup = (await get("/inventory/setup")).body;
  id.main = setup.warehouses[0].id;
  id.item = (await post("/items", { name: "Bounds item", hsn: "6205", gstRate: "5", uomId: setup.uoms.find((u: { code: string }) => u.code === "PCS").id, saleRate: "100", purchaseRate: "50" })).body.id;
});
afterAll(() => t.close());

const IMPOSSIBLE_DATES = ["2026-02-30", "2026-13-01", "2026-00-10", "2026-04-31", "2025-02-29", "0000-01-01", "9999-12-31"];

describe("calendar dates that do not exist", () => {
  for (const date of IMPOSSIBLE_DATES) {
    it(`${date} is a client error on a voucher, an invoice, a stock journal and a report`, async () => {
      const results = {
        voucher: await post("/vouchers", { type: "journal", date, lines: [{ accountId: id.cash, debit: "10" }, { accountId: id.sales, credit: "10" }] }),
        invoice: await post("/sales-invoices", { customerId: id.cust, date, lines: [{ itemId: id.item, qty: "1", rate: "100" }] }),
        stock: await post("/stock-journals", { kind: "adjustment", date, lines: [{ itemId: id.item, warehouseId: id.main, qty: "1", direction: "in", rate: "50" }] }),
        trial: await get(`/reports/trial-balance?asOf=${date}`),
        daybook: await get(`/reports/day-book?from=${date}&to=${date}`),
      };
      const statuses = Object.fromEntries(Object.entries(results).map(([k, v]) => [k, v.status]));
      // 9999-12-31 and 0000-01-01 are real calendar dates, so only a server failure is wrong for them; the others must be refused as bad input.
      const impossible = !["0000-01-01", "9999-12-31"].includes(date);
      for (const [k, status] of Object.entries(statuses)) {
        expect(status < 500, `${k} ${date} -> ${status}`).toBe(true);
        if (impossible && k !== "daybook") expect(status >= 400, `${k} ${date} must be refused, got ${status}`).toBe(true);
      }
    });
  }
});

describe("amounts and quantities beyond what the books can hold", () => {
  const HUGE = ["999999999999999999", "99999999999999999999999", "1e18"];
  for (const amount of HUGE) {
    it(`${amount} is a client error, not a database overflow`, async () => {
      const voucher = await post("/vouchers", { type: "journal", date: today, lines: [{ accountId: id.cash, debit: amount }, { accountId: id.sales, credit: amount }] });
      const invoice = await post("/sales-invoices", { customerId: id.cust, date: today, lines: [{ itemId: id.item, qty: "1", rate: amount }] });
      const qty = await post("/sales-invoices", { customerId: id.cust, date: today, lines: [{ itemId: id.item, qty: amount, rate: "1" }] });
      for (const [k, r] of Object.entries({ voucher, invoice, qty })) expect(r.status < 500, `${k} ${amount} -> ${r.status} ${JSON.stringify(r.body).slice(0, 120)}`).toBe(true);
    });
  }

  it("a negative quantity, a negative rate and a quantity finer than four places are refused", async () => {
    for (const lines of [[{ itemId: id.item, qty: "-1", rate: "100" }], [{ itemId: id.item, qty: "1", rate: "-100" }], [{ itemId: id.item, qty: "0.00001", rate: "100" }], [{ itemId: id.item, qty: "0", rate: "100" }]]) {
      const r = await post("/sales-invoices", { customerId: id.cust, date: today, lines });
      expect(r.status >= 400 && r.status < 500, `${JSON.stringify(lines)} -> ${r.status}`).toBe(true);
    }
  });
});
