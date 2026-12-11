import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { gstinCheckChar } from "@varchasv/domain";
import { testApp } from "./helpers.js";

/** A well-formed GSTIN (correct check character) for a state and PAN. */
const gstin = (state: string, pan: string, entity = "1") => { const first = `${state}${pan}${entity}Z`; return first + gstinCheckChar(first); };

let t: Awaited<ReturnType<typeof testApp>>;
let c: string;
let debtors: string;
let creditors: string;

beforeAll(async () => {
  t = await testApp();
  c = (await t.signup("masters-audit")).cookie;
  const groups = (await t.call(c, "GET", "/accounts/groups")).body as { id: string; key: string | null }[];
  debtors = groups.find((g) => g.key === "sundry_debtors")!.id;
  creditors = groups.find((g) => g.key === "sundry_creditors")!.id;
});
afterAll(() => t.close());

describe("masters audit: small lists", () => {
  it("refuses a second entry with the same code in one list, but allows it in another list", async () => {
    expect((await t.call(c, "POST", "/lookups/brandMaster", { name: "Alpha", code: "ab1" })).status).toBe(201);
    const dup = await t.call(c, "POST", "/lookups/brandMaster", { name: "Beta", code: "AB1" });
    expect(dup.status).toBe(400);
    expect(dup.body.error).toBe("lookup_code_taken");
    expect((await t.call(c, "POST", "/lookups/fabric", { name: "Gamma", code: "AB1" })).status).toBe(201);
    // Renaming the entry that holds the code keeps its own code.
    const alpha = (await t.call(c, "GET", "/lookups/brandMaster")).body.find((r: { name: string }) => r.name === "Alpha");
    expect((await t.call(c, "PATCH", `/lookups/brandMaster/${alpha.id}`, { name: "Alpha Ltd", code: "AB1" })).status).toBe(200);
    // Another entry cannot take it on an edit either.
    const beta = await t.call(c, "POST", "/lookups/brandMaster", { name: "Beta" });
    expect((await t.call(c, "PATCH", `/lookups/brandMaster/${beta.body.id}`, { name: "Beta", code: "ab1" })).body.error).toBe("lookup_code_taken");
  });

  it("checks a one-date edit of a season against the date already stored", async () => {
    const s = await t.call(c, "POST", "/lookups/seasonMaster", { name: "Summer 2026", startsOn: "2026-04-01", endsOn: "2026-06-30" });
    const late = await t.call(c, "PATCH", `/lookups/seasonMaster/${s.body.id}`, { name: "Summer 2026", startsOn: "2026-08-01" });
    expect(late.status).toBe(400);
    expect(late.body.error).toBe("end_before_start");
    const early = await t.call(c, "PATCH", `/lookups/seasonMaster/${s.body.id}`, { name: "Summer 2026", endsOn: "2026-03-01" });
    expect(early.body.error).toBe("end_before_start");
    // Clearing the end date makes any start fine.
    const open = await t.call(c, "PATCH", `/lookups/seasonMaster/${s.body.id}`, { name: "Summer 2026", startsOn: "2026-08-01", endsOn: null });
    expect(open.body).toMatchObject({ startsOn: "2026-08-01", endsOn: null });
  });
});

describe("masters audit: HSN codes", () => {
  it("will not renumber a code that items use, but renumbers an unused one", async () => {
    const used = await t.call(c, "POST", "/hsn", { code: "6109", description: "T-shirts, knitted", gstRate: "5" });
    const spare = await t.call(c, "POST", "/hsn", { code: "6110", description: "Jerseys" });
    const setup = (await t.call(c, "GET", "/inventory/setup")).body;
    expect((await t.call(c, "POST", "/items", { name: "Round neck tee", hsn: "6109", gstRate: "5", uomId: setup.uoms[0].id, saleRate: "300" })).status).toBe(201);
    const moved = await t.call(c, "PATCH", `/hsn/${used.body.id}`, { code: "6105", description: "T-shirts, knitted" });
    expect(moved.status).toBe(400);
    expect(moved.body.error).toBe("hsn_in_use");
    // The description and rate of a code in use can still change.
    expect((await t.call(c, "PATCH", `/hsn/${used.body.id}`, { code: "6109", description: "T-shirts and vests, knitted", gstRate: "5" })).status).toBe(200);
    expect((await t.call(c, "PATCH", `/hsn/${spare.body.id}`, { code: "6111", description: "Babies' garments" })).body.code).toBe("6111");
  });
});

describe("masters audit: customers and suppliers", () => {
  const pan = "AAPFU0939F";
  it("refuses a PAN that differs from the PAN inside the GSTIN instead of overwriting it", async () => {
    const r = await t.call(c, "POST", "/accounts", { name: "Mismatch Traders", groupId: debtors, gstin: gstin("27", pan), pan: "ABCDE1234F" });
    expect(r.status).toBe(400);
    expect(r.body.error).toBe("gstin_pan_mismatch");
    const ok = await t.call(c, "POST", "/accounts", { name: "Match Traders", groupId: debtors, gstin: gstin("27", pan), pan });
    expect(ok.status).toBe(201);
    expect(ok.body).toMatchObject({ pan, stateCode: "27" });
  });

  it("checks a change of state or PAN alone against the GSTIN already saved", async () => {
    const p = await t.call(c, "POST", "/accounts", { name: "State Check Co", groupId: creditors, gstin: gstin("24", "AAACS1234K") });
    expect(p.body.stateCode).toBe("24");
    const moved = await t.call(c, "PATCH", `/accounts/${p.body.id}`, { stateCode: "29" });
    expect(moved.status).toBe(400);
    expect(moved.body.error).toBe("gstin_state_mismatch");
    expect((await t.call(c, "PATCH", `/accounts/${p.body.id}`, { pan: "AAACS9999K" })).body.error).toBe("gstin_pan_mismatch");
    // Changing the GSTIN itself to another state moves the state with it.
    const next = await t.call(c, "PATCH", `/accounts/${p.body.id}`, { gstin: gstin("29", "AAACS1234K") });
    expect(next.body).toMatchObject({ stateCode: "29" });
    // Removing the GSTIN lets the state be set freely (an unregistered party).
    expect((await t.call(c, "PATCH", `/accounts/${p.body.id}`, { gstin: null, stateCode: "33" })).body).toMatchObject({ gstin: null, stateCode: "33" });
  });

  it("stores a blank GSTIN, code or phone as nothing, and refuses a phone with letters", async () => {
    const r = await t.call(c, "POST", "/accounts", { name: "Walk-in Buyer", groupId: debtors, gstin: "", code: "", phone: "" });
    expect(r.status).toBe(201);
    expect(r.body).toMatchObject({ gstin: null, code: null, phone: null });
    expect((await t.call(c, "POST", "/accounts", { name: "Letters Phone", groupId: debtors, phone: "call me" })).body.issues[0].message).toBe("invalid_phone");
    expect((await t.call(c, "POST", "/accounts", { name: "Good Phone", groupId: debtors, phone: "+91 98200-12345" })).status).toBe(201);
    expect((await t.call(c, "POST", "/accounts", { name: "Bad Mail", groupId: debtors, email: "not-mail" })).body.issues[0].message).toBe("invalid_email");
  });

  it("refuses a second ledger with the same code", async () => {
    expect((await t.call(c, "POST", "/accounts", { name: "Code One", groupId: debtors, code: "CUS-01" })).status).toBe(201);
    const dup = await t.call(c, "POST", "/accounts", { name: "Code Two", groupId: debtors, code: "cus-01" });
    expect(dup.status).toBe(400);
    expect(dup.body.error).toBe("account_code_taken");
    const two = await t.call(c, "POST", "/accounts", { name: "Code Two", groupId: debtors, code: "CUS-02" });
    expect((await t.call(c, "PATCH", `/accounts/${two.body.id}`, { code: "CUS-01" })).body.error).toBe("account_code_taken");
    expect((await t.call(c, "PATCH", `/accounts/${two.body.id}`, { name: "Code Two Renamed" })).status).toBe(200);
  });

  it("names the customer that already has a GSTIN when a second customer gets it, and says nothing when a supplier shares it", async () => {
    const g = gstin("27", "AABCB7777Q");
    const first = await t.call(c, "POST", "/accounts", { name: "Both Ways Ltd (sales)", groupId: debtors, gstin: g });
    expect(first.status).toBe(201);
    expect(first.body.gstinSharedWith).toBeUndefined();
    const again = await t.call(c, "POST", "/accounts", { name: "Both Ways Ltd copy", groupId: debtors, gstin: g });
    expect(again.status).toBe(201);
    expect(again.body.gstinSharedWith).toBe("Both Ways Ltd (sales)");
    const supplier = await t.call(c, "POST", "/accounts", { name: "Both Ways Ltd (purchase)", groupId: creditors, gstin: g });
    expect(supplier.status).toBe(201);
    expect(supplier.body.gstinSharedWith).toBeUndefined();
    const renamed = await t.call(c, "PATCH", `/accounts/${again.body.id}`, { name: "Both Ways Ltd freight" });
    expect(renamed.body.gstinSharedWith).toBeUndefined();
  });
});

describe("masters audit: company and branches", () => {
  it("keeps the company PAN and every branch GSTIN in agreement", async () => {
    const own = gstin("27", "AAPFU0939F");
    const s = await t.signup("masters-company", { gstin: own });
    const cookie = s.cookie;
    const [company] = (await t.call(cookie, "GET", "/companies")).body;
    const wrong = await t.call(cookie, "PATCH", `/companies/${company.id}`, { pan: "ABCDE1234F" });
    expect(wrong.status).toBe(400);
    expect(wrong.body.error).toBe("gstin_pan_mismatch");
    expect((await t.call(cookie, "PATCH", `/companies/${company.id}`, { pan: "AAPFU0939F" })).status).toBe(200);
    const other = await t.call(cookie, "POST", `/companies/${company.id}/branches`, { name: "Bengaluru", stateCode: "29", gstin: gstin("29", "AAACR5055K") });
    expect(other.body.error).toBe("gstin_pan_mismatch");
    expect((await t.call(cookie, "POST", `/companies/${company.id}/branches`, { name: "Bengaluru", stateCode: "29", gstin: gstin("29", "AAPFU0939F") })).status).toBe(201);
  });
});
