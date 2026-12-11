import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { testApp } from "./helpers.js";

// CS-018, owner decision of 8 Dec 2026: the register of contracts or arrangements with related parties (Companies Act s.189, Form MBP-4),
// for company users.
let t: Awaited<ReturnType<typeof testApp>>;
let c: string;
let tenantId = "";

const get = async (url: string) => (await t.call(c, "GET", url)).body;
const post = (url: string, body: unknown) => t.call(c, "POST", url, body);
const patch = (url: string, body: unknown) => t.call(c, "PATCH", url, body);
const profile = (constitution: string) => t.call(c, "PUT", "/compliance/profile", { constitution, gstRegime: "regular", networthClass: "smc" });
const entry = { partyName: "Sharma Textiles LLP", relationship: "Director Anil Sharma is a designated partner", contractDetails: "Purchase of grey fabric on 45 days' credit",
  contractDate: "2026-07-01", approvalDate: "2026-06-25", boardMeetingRef: "BM 3/2026-27", amount: "1250000.50" };

beforeAll(async () => {
  t = await testApp();
  const s = await t.signup("rpreg");
  c = s.cookie;
  tenantId = s.body.tenantId;
});
afterAll(() => t.close());

describe("related-party register (CS-018)", () => {
  it("does not open for a business that has not said it is a company", async () => {
    const list = await get("/related-party-contracts");
    expect(list).toMatchObject({ applies: false, rows: [] });
    expect((await post("/related-party-contracts", entry))).toMatchObject({ status: 409, body: { error: "not_a_company" } });
    expect((await profile("partnership")).status).toBe(200);
    expect((await post("/related-party-contracts", entry)).body.error).toBe("not_a_company");
  });

  it("records, lists, changes and archives an entry for a company, with an audit row each time", async () => {
    expect((await profile("private_ltd")).status).toBe(200);
    expect(await get("/related-party-contracts")).toMatchObject({ applies: true, constitution: "private_ltd", rows: [] });
    const r = await post("/related-party-contracts", entry);
    expect(r.status).toBe(201);
    expect(r.body).toMatchObject({ ...entry, archived: false });
    const changed = await patch(`/related-party-contracts/${r.body.id}`, { amount: 1300000, approvalDate: "2026-06-26" });
    expect(changed.body).toMatchObject({ amount: "1300000.00", approvalDate: "2026-06-26", partyName: entry.partyName });
    expect((await get("/related-party-contracts")).rows.map((x: { id: string }) => x.id)).toEqual([r.body.id]);
    expect((await t.call(c, "DELETE", `/related-party-contracts/${r.body.id}`)).status).toBe(200);
    expect((await get("/related-party-contracts")).rows).toEqual([]);
    expect((await get("/related-party-contracts?archived=true")).rows).toEqual([expect.objectContaining({ id: r.body.id, archived: true })]);
    const audited = await t.ownerDb.client<{ action: string }[]>`select action from audit_log where tenant_id = ${tenantId} and entity = 'related_party_contract' order by id`;
    expect(audited.map((a) => a.action)).toEqual(["create", "update", "archive"]);
  });

  it("validates the entry", async () => {
    expect((await post("/related-party-contracts", { ...entry, contractDate: "2026-02-30" })).status).toBe(400);
    expect((await post("/related-party-contracts", { ...entry, amount: "12.345" })).status).toBe(400);
    expect((await post("/related-party-contracts", { ...entry, amount: -5 })).status).toBe(400);
    expect((await post("/related-party-contracts", { ...entry, partyName: "" })).status).toBe(400);
    expect((await t.call(c, "GET", "/related-party-contracts/00000000-0000-4000-8000-000000000000")).status).toBe(404);
  });

  it("is not visible to another business", async () => {
    const other = await t.signup("rpreg-other");
    expect((await t.call(other.cookie, "GET", "/related-party-contracts")).body).toMatchObject({ rows: [] });
  });
});
