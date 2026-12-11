import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { testApp } from "./helpers.js";

// CS-008 / CS-009 (DPDP Act 2023), owner decision of 8 Dec 2026: consent evidence (notice version and time), opt-outs checked on every
// send and every channel, and a breach register.
let t: Awaited<ReturnType<typeof testApp>>;
let c: string;
let tenantId = "";
let userId = "";
const id: Record<string, string> = {};

const get = async (url: string) => (await t.call(c, "GET", url)).body;
const post = (url: string, body: unknown) => t.call(c, "POST", url, body);
const put = (url: string, body: unknown) => t.call(c, "PUT", url, body);
const patch = (url: string, body: unknown) => t.call(c, "PATCH", url, body);
const outbox = async () => (await get("/comms/outbox?limit=500")) as { id: string; channel: string; status: string; error: string | null; to: string; event: string }[];
const auditRows = async (entity: string) => t.ownerDb.client<{ action: string; entity_id: string; after: Record<string, unknown> | null; user_id: string | null }[]>`
  select action, entity_id, after, user_id from audit_log where tenant_id = ${tenantId} and entity = ${entity} order by id`;

beforeAll(async () => {
  t = await testApp();
  const s = await t.signup("dpdp");
  c = s.cookie;
  tenantId = s.body.tenantId;
  userId = (await get("/auth/me")).user.id;
  const groups: { id: string; key: string }[] = await get("/accounts/groups");
  const debtors = groups.find((g) => g.key === "sundry_debtors")!.id;
  id.meena = (await post("/accounts", { name: "Meena Fabrics", groupId: debtors, stateCode: "27", phone: "9811111111", email: "meena@example.com" })).body.id;
  id.kiran = (await post("/accounts", { name: "Kiran Stores", groupId: debtors, stateCode: "27", phone: "9822222222", email: "kiran@example.com" })).body.id;
});
afterAll(() => t.close());

describe("consent evidence (CS-009)", () => {
  it("stores the notice version, when the consent was given and who recorded it", async () => {
    const r = await put("/comms/consents", { contact: "9811111111", channel: "sms", optInCategories: ["order_update"], source: "counter_form" });
    expect(r.status).toBe(200);
    expect(r.body).toMatchObject({ noticeVersion: expect.any(String), capturedBy: userId, categoriesSet: true });
    expect(Date.parse(r.body.consentedAt)).toBeGreaterThan(Date.now() - 60_000);
    const named = await put("/comms/consents", { contact: "meena@example.com", channel: "email", optInCategories: ["order_update", "payment_reminder"], noticeVersion: "store-notice-v3" });
    expect(named.body).toMatchObject({ noticeVersion: "store-notice-v3", categoriesSet: true });
    const listed = (await get("/comms/consents")) as { contact: string; channel: string; noticeVersion: string | null; consentedAt: string | null }[];
    expect(listed.find((x) => x.channel === "email" && x.contact === "meena@example.com")).toMatchObject({ noticeVersion: "store-notice-v3", consentedAt: expect.any(String) });
    const audited = (await auditRows("comm_consent")).map((a) => a.after);
    expect(audited).toContainEqual(expect.objectContaining({ channel: "email", noticeVersion: "store-notice-v3", consentedAt: expect.any(String) }));
  });

  it("refuses a malformed notice version", async () => {
    const r = await put("/comms/consents", { contact: "9811111111", channel: "sms", optInCategories: [], noticeVersion: "x".repeat(41) });
    expect(r.status).toBe(400);
  });
});

describe("category opt-outs on every channel (CS-009)", () => {
  it("skips an SMS and an email of a category the person did not choose, and sends the ones they did", async () => {
    // Meena chose order updates only on SMS, and order updates and payment reminders on email.
    const sms = await post("/comms/queue", { event: "payment_reminder", channel: "sms", to: "9811111111", params: { name: "Meena", amount: "500" } });
    expect(sms.body).toMatchObject({ status: "skipped", error: "no_category_consent" });
    const email = await post("/comms/queue", { event: "payment_reminder", channel: "email", to: "meena@example.com", params: { name: "Meena", amount: "500" } });
    expect(email.body).toMatchObject({ status: "queued", error: null });
    const order = await post("/comms/queue", { event: "bill_sent", channel: "sms", to: "9811111111", params: { name: "Meena", number: "B9", amount: "500", link: "x" } });
    expect(order.body.status).toBe("queued");
  });

  it("leaves a contact who never made a category choice on ordinary messages", async () => {
    const r = await post("/comms/queue", { event: "payment_reminder", channel: "sms", to: "9822222222", params: { name: "Kiran", amount: "100" } });
    expect(r.body.status).toBe("queued");
  });

  it("checks the category again when the message goes out", async () => {
    const q = await post("/comms/queue", { event: "payment_reminder", channel: "sms", to: "9822222222", params: { name: "Kiran", amount: "200" } });
    expect(q.body.status).toBe("queued");
    await put("/comms/consents", { contact: "9822222222", channel: "sms", optInCategories: ["order_update"] });
    await post("/comms/process", {});
    expect((await outbox()).find((m) => m.id === q.body.id)).toMatchObject({ status: "skipped", error: "no_category_consent" });
  });

  it("a STOP clears the category choice, and a later fresh yes needs categories again", async () => {
    await post("/comms/opt-out", { contact: "9822222222" });
    const after = await post("/comms/queue", { event: "bill_sent", channel: "sms", to: "9822222222", params: { name: "Kiran", number: "B10", amount: "1", link: "x" } });
    expect(after.body).toMatchObject({ status: "skipped", error: "opted_out" });
    const back = await put("/comms/consents", { contact: "9822222222", channel: "sms", optedOut: false });
    expect(back.body).toMatchObject({ optedOut: false, categoriesSet: false });
  });

  it("checks opt-outs on the direct CRM send path too", async () => {
    await post("/comms/opt-out", { contact: "9811111111" });
    const templates: { id: string; name: string }[] = await get("/crm/templates");
    const tpl = templates.find((x) => x.name === "follow_up")!;
    const r = await post("/crm/messages", { templateId: tpl.id, accountId: id.meena, params: ["Meena", "our fabrics"] });
    expect(r).toMatchObject({ status: 400, body: { error: "opted_out" } });
  });
});

describe("breach register (CS-008)", () => {
  it("records a breach with an audit row, lists it, and records when the Board and the people affected were told", async () => {
    const detectedAt = "2026-12-01T10:30:00.000Z";
    const r = await post("/privacy/breaches", { detectedAt, description: "A laptop with the customer list was stolen.", affectedCategories: ["contact_details", "purchase_history"], affectedCount: 320 });
    expect(r.status).toBe(201);
    expect(r.body).toMatchObject({ detectedAt, affectedCategories: ["contact_details", "purchase_history"], affectedCount: 320, reportedToBoardAt: null, principalsNotifiedAt: null, recordedBy: userId });
    const list = await get("/privacy/breaches");
    expect(list).toEqual([expect.objectContaining({ id: r.body.id })]);
    const told = await patch(`/privacy/breaches/${r.body.id}`, { reportedToBoardAt: "2026-12-02T09:00:00.000Z", principalsNotifiedAt: "2026-12-03T09:00:00.000Z" });
    expect(told.status).toBe(200);
    expect(told.body).toMatchObject({ reportedToBoardAt: "2026-12-02T09:00:00.000Z", principalsNotifiedAt: "2026-12-03T09:00:00.000Z" });
    const audited = await auditRows("personal_data_breach");
    expect(audited.map((a) => a.action)).toEqual(["create", "update"]);
    expect(audited[1]!.after).toMatchObject({ reportedToBoardAt: "2026-12-02T09:00:00.000Z" });
  });

  it("refuses a breach without a description, an unknown category, or a Board report before detection", async () => {
    const bad = await post("/privacy/breaches", { detectedAt: "2026-12-01T10:30:00.000Z", description: "", affectedCategories: ["contact_details"] });
    expect(bad.status).toBe(400);
    const category = await post("/privacy/breaches", { detectedAt: "2026-12-01T10:30:00.000Z", description: "x happened", affectedCategories: ["horoscope"] });
    expect(category.status).toBe(400);
    const early = await post("/privacy/breaches", { detectedAt: "2026-12-05T10:30:00.000Z", description: "x happened", affectedCategories: [], reportedToBoardAt: "2026-12-04T10:30:00.000Z" });
    expect(early).toMatchObject({ status: 400, body: { error: "reported_before_detected" } });
    const missing = await patch("/privacy/breaches/00000000-0000-4000-8000-000000000000", { reportedToBoardAt: "2026-12-02T09:00:00.000Z" });
    expect(missing.status).toBe(404);
  });

  it("is not visible to another business", async () => {
    const other = await t.signup("dpdp-other");
    expect((await t.call(other.cookie, "GET", "/privacy/breaches")).body).toEqual([]);
  });
});
