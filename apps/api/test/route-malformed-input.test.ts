import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { PUBLIC_ROUTES } from "../src/lib/public-routes.js";
import { testApp } from "./helpers.js";

// Phase 1 and 2 sweep over the whole route table: malformed ids, queries and bodies must be refused as client errors. A 5xx means a database or code
// failure escaped to the caller. Routes that end the caller's own session, or that take a file, are left to their own tests.
let t: Awaited<ReturnType<typeof testApp>>;
let c: string;

const SKIP = [/^\/auth\//, /^\/restore/, /\/logout/, /^\/health/, /^\/team\/me/, /\/upload/, /\/import\/file/, /^\/backup/, /^\/exports?\/.*\.zip/, /^\/comms\/webhook/, /^\/public\//];
const fill = (url: string, v: string) => url.replace(/:\w+/g, v);
const NIL = "00000000-0000-4000-8000-000000000000";
const BAD_QUERY = "?from=2026-02-30&to=zzz&asOf=2026-13-45&date=0000-00-00&limit=-1&page=99999999999&companyId=zzz&q=%00";
// Well formed but odd: a reversed range, a date before any books, no rows asked for, and a company that is not the caller's.
const ODD_QUERY = `?from=2026-12-31&to=2026-01-01&asOf=1900-01-01&date=1900-01-01&limit=0&page=0&offset=-5&period=202613&companyId=${"00000000-0000-4000-8000-000000000000"}`;
const BAD_BODIES: unknown[] = [
  {},
  { date: "2026-02-30", amount: "99999999999999999999", qty: "-1", lines: "x", id: "zzz", companyId: NIL },
  { lines: [{ itemId: NIL, qty: "1e9", rate: "abc" }], date: "2026-13-01", customerId: NIL, supplierId: NIL, accountId: NIL },
];

beforeAll(async () => {
  t = await testApp();
  c = (await t.signup("malformed", { gstin: "27AAPFU0939F1ZV" })).cookie as string;
});
afterAll(() => t.close());

describe("every route, malformed input", () => {
  const routes = () => t.app.routeTable.filter((r) => r.method !== "OPTIONS" && r.method !== "HEAD" && !PUBLIC_ROUTES.has(`${r.method} ${r.url}`) && !SKIP.some((s) => s.test(r.url)));

  it("covers the route table", () => expect(routes().length).toBeGreaterThan(250));

  it("refuses garbage ids and queries on every GET", async () => {
    const bad: string[] = [];
    for (const r of routes().filter((x) => x.method === "GET")) {
      for (const id of ["zzz", NIL]) {
        for (const query of [BAD_QUERY, ODD_QUERY]) {
          const res = await t.call(c, "GET", fill(r.url, id) + query);
          if (res.status >= 500) bad.push(`GET ${r.url} (${id}) ${query.slice(0, 22)} -> ${res.status}`);
        }
      }
    }
    expect(bad).toEqual([]);
  }, 300_000);

  it("refuses garbage bodies on every write", async () => {
    const bad: string[] = [];
    for (const r of routes().filter((x) => ["POST", "PUT", "PATCH", "DELETE"].includes(x.method))) {
      for (const id of ["zzz", NIL]) {
        for (const body of BAD_BODIES) {
          const res = await t.call(c, r.method, fill(r.url, id), r.method === "DELETE" ? undefined : body);
          if (res.status >= 500) bad.push(`${r.method} ${r.url} (${id}) ${JSON.stringify(body).slice(0, 40)} -> ${res.status}`);
        }
      }
    }
    expect(bad).toEqual([]);
  }, 600_000);
});
