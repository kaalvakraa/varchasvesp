import {it, expect} from "vitest";
import {testApp} from "./helpers.js";
it("exposes unsupported professional tax instead of finalizing a silent zero", async () => {
  const t = await testApp();
  try {
    const cookie = (await t.signup("payroll-jurisdiction")).cookie;
    const post = (url: string, body: unknown) => t.call(cookie, "POST", url, body);
    expect((await post("/employees", {name: "Jurisdiction review", gender: "male", workState: "01", joinedOn: "2026-11-01", components: [{code: "BASIC", name: "Basic", monthly: "20000", pfWage: true}]})).status).toBe(201);
    const draft = await post("/payroll-runs", {period: "2026-11"});
    expect(draft.status).toBe(201);
    const run = (await t.call(cookie, "GET", `/payroll-runs/${draft.body.id}`)).body;
    expect(run.payslips[0].ptStatus).toBe("unsupported");
    expect(await post(`/payroll-runs/${draft.body.id}/finalize`, {})).toMatchObject({status: 409, body: {error: "payroll_jurisdiction_unsupported"}});
  } finally {await t.close();}
});

it("accepts an unchanged declaration snapshot despite JSONB key ordering", async () => {
  const t = await testApp();
  try {
    const cookie = (await t.signup("payroll-declaration-snapshot")).cookie;
    const post = (url: string, body: unknown) => t.call(cookie, "POST", url, body);
    const e = await post("/employees", {name: "Approved declaration", gender: "male", workState: "27", joinedOn: "2026-11-01", taxRegime: "old", components: [{code: "BASIC", name: "Basic", monthly: "100000", pfWage: true}]});
    expect((await t.call(cookie, "PUT", `/employees/${e.body.id}/tax-declaration`, {fy: "2026-27", rentPaid: "120000", c80: "50000"})).status).toBe(200);
    const draft = await post("/payroll-runs", {period: "2026-11"});
    expect(draft.status).toBe(201);
    expect((await post(`/payroll-runs/${draft.body.id}/finalize`, {})).status).toBe(200);
  } finally {await t.close();}
});
