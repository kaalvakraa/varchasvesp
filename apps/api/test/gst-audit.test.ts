import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { testApp } from "./helpers.js";

// Module 8 of the audit (GST and statutory): rates, quarterly due dates by state, and the 2026 statement forms.
let t: Awaited<ReturnType<typeof testApp>>;
let c: string;
const call = (method: string, url: string, body?: unknown) => t.call(c, method, url, body);

beforeAll(async () => {
  t = await testApp();
  c = (await t.signup("gst-audit", { gstin: "18AAPFU0939F1ZU", stateCode: "18" })).cookie;
});
afterAll(() => t.close());

describe("HSN master: only a notified GST rate", () => {
  it("refuses 12.5% or a blank string, and takes the special rates as on the item form", async () => {
    const bad = await call("POST", "/hsn", { code: "6109", description: "T-shirts", gstRate: "12.5" });
    expect(bad.status).toBe(400);
    expect(JSON.stringify(bad.body)).toContain("invalid_gst_rate");
    expect((await call("POST", "/hsn", { code: "6110", description: "Jerseys", gstRate: "" })).status).toBe(400);
    const ok = await call("POST", "/hsn", { code: "6109", description: "T-shirts", gstRate: "5.00" });
    expect(ok.status, JSON.stringify(ok.body)).toBe(201);
    expect(Number(ok.body.gstRate)).toBe(5);
    expect((await call("POST", "/hsn", { code: "7113", description: "Jewellery", gstRate: "3" })).status).toBe(201);
    expect((await call("POST", "/hsn", { code: "7102", description: "Cut diamonds", gstRate: 1.5 })).status).toBe(201);
    expect((await call("POST", "/hsn", { code: "6111", description: "Babies' garments" })).status).toBe(201); // no rate yet: allowed
  });
});

describe("GST returns: due date and three-year bar follow quarterly filing and the state", () => {
  it("an Assam business shows 20 for a monthly 3B, and the 24th after the quarter once it files quarterly", async () => {
    const monthly = await call("GET", "/gst/gstr3b?period=112026");
    expect(monthly.status, JSON.stringify(monthly.body)).toBe(200);
    expect(monthly.body.timeBar.dueDate).toBe("2026-12-20");
    expect((await call("PUT", "/gst/work/settings", { qrmp: true })).status).toBe(200);
    expect((await call("GET", "/gst/gstr3b?period=112026")).body.timeBar).toMatchObject({ dueDate: "2027-01-24", lastDay: "2030-01-24" });
    expect((await call("GET", "/gst/gstr1?period=112026")).body.timeBar.dueDate).toBe("2027-01-13");
    expect((await call("PUT", "/gst/work/settings", { qrmp: false })).status).toBe(200);
  });
});

describe("quarterly TDS and TCS statements carry the form in force (Rule 219 of the Income-tax Rules 2026)", () => {
  it("Form 140 and Form 143 from 2026-27, 26Q and 27EQ for 2025-26, with their due dates and file names", async () => {
    const tds27 = await call("GET", "/tds/26q?fy=2026-27&quarter=3");
    expect(tds27.status, JSON.stringify(tds27.body)).toBe(200);
    expect(tds27.body).toMatchObject({ form: "Form 140", dueOn: "2027-01-31" });
    expect(tds27.body.files.deductees.filename).toBe("Form140_2026-27_Q3_deductees.csv");
    expect((await call("GET", "/tds/26q?fy=2025-26&quarter=4")).body).toMatchObject({ form: "26Q", dueOn: "2026-05-31" });
    const tcs27 = await call("GET", "/tcs/27eq?fy=2026-27&quarter=1");
    expect(tcs27.status, JSON.stringify(tcs27.body)).toBe(200);
    expect(tcs27.body).toMatchObject({ form: "Form 143", dueOn: "2026-07-31" });
    expect(tcs27.body.files.challans.filename).toBe("Form143_2026-27_Q1_challans.csv");
    expect((await call("GET", "/tcs/27eq?fy=2025-26&quarter=4")).body).toMatchObject({ form: "27EQ", dueOn: "2026-05-15" });
  });
});
