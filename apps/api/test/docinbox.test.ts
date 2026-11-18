import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { testApp } from "./helpers.js";

let t: Awaited<ReturnType<typeof testApp>>;
let owner: string;
let admin: string;
let viewer: string;
let other: string;
let adminId = "";
const fileIds: string[] = [];

const get = async (cookie: string, url: string) => (await t.call(cookie, "GET", url)).body;
const post = (cookie: string, url: string, body: unknown) => t.call(cookie, "POST", url, body);
type Item = { id: string; status: string; owner: string | null; kind: string; waitingDays: number | null; duplicateOf: string | null; filedAs: string | null; reason: string | null };
const inbox = async (cookie = owner, qs = "") => (await get(cookie, `/inbox${qs}`)) as { counts: Record<string, number>; items: Item[] };
const upload = async (text: string) => {
  const r = await post(owner, "/files", { name: `${text}.pdf`, contentType: "application/pdf", base64: Buffer.from(`%PDF-1.4 ${text}`).toString("base64") });
  expect(r.status).toBe(201);
  return r.body.id as string;
};

async function invite(roleKey: string, tag: string) {
  const roles = (await get(owner, "/roles")) as { id: string; key: string }[];
  const inv = await post(owner, "/invitations", { email: `${tag}-${t.run}@test.varchasv.in`, roleId: roles.find((r) => r.key === roleKey)!.id });
  return (await post("", "/invitations/accept", { token: inv.body.inviteUrl.split("/invite/")[1], name: `Person ${tag}`, password: "ledger-balanced-1" })).cookie;
}

beforeAll(async () => {
  t = await testApp();
  owner = (await t.signup("di")).cookie;
  other = (await t.signup("diother")).cookie;
  admin = await invite("admin", "diadmin");
  viewer = await invite("viewer", "diviewer");
  adminId = (await get(admin, "/auth/me")).user.id;
  for (const name of ["bill-one", "bill-two", "receipt-one"]) fileIds.push(await upload(name));
});
afterAll(() => t.close());

describe("document inbox", () => {
  it("takes in uploaded papers as new, and refuses an unknown kind, an unknown file and the same file twice", async () => {
    expect((await post(owner, "/inbox", { fileId: fileIds[0], kind: "mystery" })).body.error).toBe("invalid_kind");
    expect((await post(owner, "/inbox", { fileId: "00000000-0000-4000-8000-000000000000", kind: "purchase_bill" })).body.error).toBe("unknown_file");
    expect((await post(owner, "/inbox", { fileId: fileIds[0], kind: "purchase_bill", note: "From Anand Dairy" })).status).toBe(201);
    expect((await post(owner, "/inbox", { fileId: fileIds[0], kind: "purchase_bill" })).body.error).toBe("already_in_inbox");
    const second = await post(owner, "/inbox", { fileId: fileIds[1], kind: "purchase_bill", ownerId: adminId });
    expect(second.body.status).toBe("assigned");
    expect((await post(owner, "/inbox", { fileId: fileIds[2], kind: "receipt", ownerId: "00000000-0000-4000-8000-000000000000" })).body.error).toBe("invalid_owner");
    const i = await inbox();
    expect(i.counts).toMatchObject({ new: 1, assigned: 1, filed: 0, rejected: 0 });
    expect(i.items[0]).toMatchObject({ status: "new", waitingDays: 0 });
  });

  it("flags a paper whose content arrived before, under another file", async () => {
    const copy = await upload("bill-one");
    expect((await post(owner, "/inbox", { fileId: copy, kind: "purchase_bill" })).status).toBe(201);
    const items = (await inbox()).items;
    const first = items.find((x) => x.duplicateOf === null && x.kind === "purchase_bill" && x.status === "new")!;
    expect(items.filter((x) => x.duplicateOf !== null)).toHaveLength(1);
    expect(items.find((x) => x.duplicateOf)!.duplicateOf).toBe(first.id);
  });

  it("assigns a paper, then files it with the number it was entered as", async () => {
    const paper = (await inbox()).items.find((x) => x.status === "new" && x.duplicateOf === null)!;
    const act = (body: object) => post(admin, `/inbox/${paper.id}/act`, body);
    expect((await act({ action: "assign" })).body.error).toBe("owner_required");
    expect((await act({ action: "assign", ownerId: "00000000-0000-4000-8000-000000000000" })).body.error).toBe("invalid_owner");
    expect((await act({ action: "assign", ownerId: adminId })).status).toBe(200);
    expect((await act({ action: "file" })).body.error).toBe("filed_as_required");
    expect((await act({ action: "file", filedAs: "PB/26-27/00012" })).status).toBe(200);
    expect((await inbox()).items.find((x) => x.id === paper.id)).toMatchObject({ status: "filed", filedAs: "PB/26-27/00012", waitingDays: null });
    expect((await act({ action: "reject", reason: "x" })).body.error).toBe("wrong_status");
  });

  it("needs a reason to reject, and a note to open a closed paper again", async () => {
    const paper = (await inbox()).items.find((x) => x.status === "new" || x.status === "assigned")!;
    const act = (body: object) => post(admin, `/inbox/${paper.id}/act`, body);
    expect((await act({ action: "reject" })).body.error).toBe("reason_required");
    expect((await act({ action: "reject", reason: "Not ours; addressed to another firm" })).status).toBe(200);
    expect((await act({ action: "reopen" })).body.error).toBe("note_required");
    expect((await act({ action: "reopen", note: "They confirmed it is ours" })).status).toBe(200);
    expect((await inbox()).items.find((x) => x.id === paper.id)!.reason).toBeNull();
  });

  it("filters by status, kind and owner", async () => {
    expect((await inbox(owner, "?status=filed")).items).toHaveLength(1);
    expect((await inbox(owner, "?kind=receipt")).items).toHaveLength(0);
    expect((await inbox(admin, "?ownerId=me")).items.every((x) => x.owner === "Person diadmin")).toBe(true);
    expect((await get(owner, "/inbox?status=nope")).error).toBe("invalid_status");
  });

  it("keeps a filed paper, and removes one that is not filed", async () => {
    const items = (await inbox()).items;
    const filed = items.find((x) => x.status === "filed")!;
    expect((await t.call(owner, "DELETE", `/inbox/${filed.id}`)).body.error).toBe("filed_paper_kept");
    const open = items.find((x) => x.status !== "filed")!;
    expect((await t.call(owner, "DELETE", `/inbox/${open.id}`)).status).toBe(200);
  });

  it("is closed to a person who may only look, and to another business", async () => {
    const paper = (await inbox()).items[0]!;
    expect((await post(viewer, `/inbox/${paper.id}/act`, { action: "reject", reason: "x" })).status).toBe(403);
    expect((await post(viewer, "/inbox", { fileId: fileIds[2], kind: "receipt" })).status).toBe(403);
    expect((await inbox(viewer)).items.length).toBeGreaterThan(0);
    expect((await inbox(other)).items).toEqual([]);
    expect((await post(other, `/inbox/${paper.id}/act`, { action: "reject", reason: "x" })).status).toBe(404);
    expect((await post(other, "/inbox", { fileId: fileIds[2], kind: "receipt" })).body.error).toBe("unknown_file");
  });
});
