import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { testApp } from "./helpers.js";

let t: Awaited<ReturnType<typeof testApp>>;
let owner: string;
let admin: string;
let viewer: string;
let other: string;
let adminId = "";
let fileId = "";
const PERIOD = "2026-10";

const get = async (cookie: string, url: string) => (await t.call(cookie, "GET", url)).body;
const post = (cookie: string, url: string, body: unknown) => t.call(cookie, "POST", url, body);
const patch = (cookie: string, url: string, body: unknown) => t.call(cookie, "PATCH", url, body);
type Task = { id: string; key: string; status: string; standard: boolean; required: boolean; ownerId: string | null; dueOn: string | null; overdue: boolean };
type Paper = { id: string; status: string; reviewer: string | null; preparer: string | null };
const board = async (cookie = owner) => (await get(cookie, `/close/cockpit?period=${PERIOD}`)) as {
  progress: { ready: boolean; tasksTotal: number; tasksOpenRequired: number; papersOpenRequired: number; percent: number }; closed: unknown; missingStandard: number; tasks: Task[]; workpapers: Paper[];
  waiting: { key: string; count: number }[];
};

async function invite(roleKey: string, tag: string) {
  const roles = (await get(owner, "/roles")) as { id: string; key: string }[];
  const inv = await post(owner, "/invitations", { email: `${tag}-${t.run}@test.varchasv.in`, roleId: roles.find((r) => r.key === roleKey)!.id });
  return (await post("", "/invitations/accept", { token: inv.body.inviteUrl.split("/invite/")[1], name: `Person ${tag}`, password: "ledger-balanced-1" })).cookie;
}

beforeAll(async () => {
  t = await testApp();
  owner = (await t.signup("cc")).cookie;
  other = (await t.signup("ccother")).cookie;
  admin = await invite("admin", "ccadmin");
  viewer = await invite("viewer", "ccviewer");
  adminId = (await get(admin, "/auth/me")).user.id;
  const f = await post(owner, "/files", { name: "bank-rec-oct.pdf", contentType: "application/pdf", base64: Buffer.from("%PDF-1.4 test").toString("base64") });
  expect(f.status).toBe(201);
  fileId = f.body.id;
});
afterAll(() => t.close());

describe("close cockpit steps", () => {
  it("is empty and ready until the business sets steps up, so the close works as before", async () => {
    const b = await board();
    expect(b.tasks).toHaveLength(0);
    expect(b.progress).toMatchObject({ ready: true, percent: 100 });
    expect(b.missingStandard).toBe(8);
  });

  it("sets up the standard steps once, however often it is pressed", async () => {
    expect((await post(owner, "/close/cockpit/seed", { period: PERIOD })).body).toEqual({ added: 8 });
    expect((await post(owner, "/close/cockpit/seed", { period: PERIOD })).body).toEqual({ added: 0 });
    const b = await board();
    expect(b.tasks).toHaveLength(8);
    expect(b.progress).toMatchObject({ ready: false, tasksOpenRequired: 8, percent: 0 });
    expect((await post(owner, "/close/cockpit/seed", { period: "2026-13" })).body.error).toBe("invalid_period");
  });

  it("gives a step an owner and a due date, ticks it off, and keeps who did it", async () => {
    const task = (await board()).tasks.find((x) => x.key === "bank_reconciled")!;
    expect((await patch(owner, `/close/tasks/${task.id}`, { ownerId: "00000000-0000-4000-8000-000000000000" })).body.error).toBe("invalid_owner");
    expect((await patch(owner, `/close/tasks/${task.id}`, { ownerId: adminId, dueOn: "2020-01-01" })).status).toBe(200);
    expect((await board()).tasks.find((x) => x.id === task.id)).toMatchObject({ ownerId: adminId, dueOn: "2020-01-01", overdue: true });
    expect((await patch(admin, `/close/tasks/${task.id}`, { status: "done" })).status).toBe(200);
    const done = (await board()).tasks.find((x) => x.id === task.id)!;
    expect(done.status).toBe("done");
    expect(done.overdue).toBe(false);
  });

  it("needs a note to skip a step, and a standard step cannot be renamed or deleted", async () => {
    const task = (await board()).tasks.find((x) => x.key === "gst_prepared")!;
    expect((await patch(owner, `/close/tasks/${task.id}`, { status: "skipped" })).body.error).toBe("note_required");
    expect((await patch(owner, `/close/tasks/${task.id}`, { status: "skipped", note: "Nil return this month" })).status).toBe(200);
    expect((await patch(owner, `/close/tasks/${task.id}`, { title: "Other name" })).body.error).toBe("standard_title_fixed");
    expect((await t.call(owner, "DELETE", `/close/tasks/${task.id}`)).body.error).toBe("standard_task_fixed");
  });

  it("adds a step of the business's own and removes it again", async () => {
    const r = await post(owner, "/close/tasks", { period: PERIOD, title: "Send stock count to the auditor", required: false });
    expect(r.status).toBe(201);
    expect((await board()).tasks.find((x) => x.id === r.body.id)).toMatchObject({ standard: false, required: false });
    expect((await post(owner, "/close/tasks", { period: PERIOD, title: "   " })).body.error).toBe("title_required");
    expect((await t.call(owner, "DELETE", `/close/tasks/${r.body.id}`)).status).toBe(200);
  });
});

describe("working papers", () => {
  let paperId = "";

  it("needs a file or a reference, and the file must belong to this business", async () => {
    expect((await post(owner, "/close/workpapers", { period: PERIOD, title: "Bank reconciliation" })).body.error).toBe("file_or_reference");
    expect((await post(owner, "/close/workpapers", { period: PERIOD, title: "Bank reconciliation", fileId: "00000000-0000-4000-8000-000000000000" })).body.error).toBe("unknown_file");
    const r = await post(owner, "/close/workpapers", { period: PERIOD, title: "Bank reconciliation", fileId, reference: "Schedule 4" });
    expect(r.status).toBe(201);
    paperId = r.body.id;
    const b = await board();
    expect(b.workpapers[0]).toMatchObject({ status: "prepared", preparer: "Owner cc" });
    expect(b.progress.papersOpenRequired).toBe(1);
  });

  it("is reviewed by someone other than the person who prepared it", async () => {
    expect((await post(owner, `/close/workpapers/${paperId}/review`, { decision: "review" })).body.error).toBe("own_workpaper");
    expect((await post(viewer, `/close/workpapers/${paperId}/review`, { decision: "review" })).status).toBe(403);
    expect((await post(other, `/close/workpapers/${paperId}/review`, { decision: "review" })).status).toBe(404);
    expect((await post(admin, `/close/workpapers/${paperId}/review`, { decision: "review", note: "Agrees to the statement" })).status).toBe(200);
    expect((await board()).workpapers[0]).toMatchObject({ status: "reviewed", reviewer: "Person ccadmin" });
    expect((await post(admin, `/close/workpapers/${paperId}/review`, { decision: "review" })).body.error).toBe("already_reviewed");
  });

  it("goes back to prepared when its file or reference changes after review", async () => {
    expect((await patch(owner, `/close/workpapers/${paperId}`, { reference: "Schedule 4 (revised)" })).status).toBe(200);
    expect((await board()).workpapers[0]).toMatchObject({ status: "prepared", reviewer: null });
    await post(admin, `/close/workpapers/${paperId}/review`, { decision: "review" });
    // A change of title alone is not a change of what was reviewed.
    await patch(owner, `/close/workpapers/${paperId}`, { title: "Bank reconciliation, HDFC" });
    expect((await board()).workpapers[0]!.status).toBe("reviewed");
    expect((await post(admin, `/close/workpapers/${paperId}/review`, { decision: "unreview" })).body.error).toBe("note_required");
    expect((await t.call(owner, "DELETE", `/close/workpapers/${paperId}`)).body.error).toBe("reviewed_paper_kept");
  });
});

describe("closing the month", () => {
  it("is held back by a required step or paper that is still open, and goes through once they are settled", async () => {
    expect((await post(owner, "/close/month", { period: PERIOD })).body.error).toBe("cockpit_open");
    for (const task of (await board()).tasks.filter((x) => x.status === "open")) await patch(owner, `/close/tasks/${task.id}`, { status: "done" });
    const b = await board();
    expect(b.progress).toMatchObject({ ready: true, percent: 100 });
    const closed = await post(owner, "/close/month", { period: PERIOD });
    expect(closed.status).toBe(200);
    expect((await board()).closed).not.toBeNull();
  });

  it("leaves a closed month alone until it is reopened", async () => {
    const task = (await board()).tasks[0]!;
    expect((await patch(owner, `/close/tasks/${task.id}`, { status: "open" })).body.error).toBe("period_closed");
    expect((await post(owner, "/close/workpapers", { period: PERIOD, title: "Late paper", reference: "x" })).body.error).toBe("period_closed");
    // Reopening is a high-risk action: it needs the password typed again.
    expect((await post(owner, "/auth/step-up", { password: "correct horse battery" })).status).toBe(200);
    expect((await post(owner, "/close/reopen", { period: PERIOD, reason: "Auditor query" })).status).toBe(200);
    expect((await patch(owner, `/close/tasks/${task.id}`, { status: "open" })).status).toBe(200);
  });

  it("closes a month with nothing set up exactly as it did before", async () => {
    expect((await post(owner, "/close/month", { period: "2026-09" })).status).toBe(200);
  });

  it("shows what the books are still waiting on, and nothing to another business", async () => {
    const b = await board();
    expect(b.waiting.map((w) => w.key)).toEqual(["bankLines", "proposals", "recurringDue", "reconRuns"]);
    expect((await board(other)).tasks).toHaveLength(0);
    expect((await patch(other, `/close/tasks/${(await board()).tasks[0]!.id}`, { note: "x" })).status).toBe(404);
    expect((await patch(viewer, `/close/tasks/${(await board()).tasks[0]!.id}`, { note: "x" })).status).toBe(403);
    expect((await board(viewer)).tasks.length).toBeGreaterThan(0);
  });
});
