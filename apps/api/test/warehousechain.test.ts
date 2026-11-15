import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { sql } from "drizzle-orm";
import { businessDate } from "@varchasv/domain";
import { testApp } from "./helpers.js";

let t: Awaited<ReturnType<typeof testApp>>;
let owner: string;
let other: string;
const id: Record<string, string> = {};
const today = businessDate();
const get = (cookie: string, url: string) => t.call(cookie, "GET", url);
const post = (cookie: string, url: string, body: unknown = {}) => t.call(cookie, "POST", url, body);
const patch = (cookie: string, url: string, body: unknown = {}) => t.call(cookie, "PATCH", url, body);
const put = (cookie: string, url: string, body: unknown = {}) => t.call(cookie, "PUT", url, body);
const PNG = "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==";

/** Makes a person with exactly these permissions and returns their session. */
async function person(name: string, permissions: string[]) {
  const role = await post(owner, "/roles", { name: `Role ${name}`, permissions });
  expect(role.status).toBe(201);
  const inv = await post(owner, "/invitations", { email: `${name}-${t.run}@test.varchasv.in`, roleId: role.body.id });
  const ok = await t.call("", "POST", "/invitations/accept", { token: inv.body.inviteUrl.split("/invite/")[1], name, password: "ledger-balanced-1" });
  return ok.cookie as string;
}

const item = async (name: string, barcode: string, stock: string) => {
  const setup = (await get(owner, "/inventory/setup")).body;
  const uomId = setup.uoms.find((u: { code: string }) => u.code === "PCS").id;
  const r = await post(owner, "/items", { name, hsn: "6205", gstRate: "5", uomId, saleRate: "500", barcode });
  expect(r.status, JSON.stringify(r.body)).toBe(201);
  if (stock !== "0") await post(owner, "/stock-journals", { kind: "opening", lines: [{ itemId: r.body.id, warehouseId: id.main, qty: stock, rate: "300" }] });
  return r.body.id as string;
};

/** An order for the item, its stock set aside, and a pick list for it. */
const picking = async (itemId: string, qty: string) => {
  const o = await post(owner, "/sales-orders", { customerId: id.shop, date: today, lines: [{ itemId, qty, rate: "500" }] });
  expect(o.status, JSON.stringify(o.body)).toBe(201);
  expect((await post(owner, `/sales-orders/${o.body.id}/reserve`)).status).toBe(200);
  const orderLineId = (await get(owner, `/sales-orders/${o.body.id}`)).body.lines[0].id as string;
  const list = await post(owner, "/pick-lists", { orderId: o.body.id, warehouseId: id.main });
  expect(list.status, JSON.stringify(list.body)).toBe(201);
  return { orderId: o.body.id as string, orderLineId, listId: list.body.id as string };
};
const scan = (listId: string, code: string, qty = 1, binCode?: string, cookie = owner) => post(cookie, `/pick-lists/${listId}/scan`, { code, qty, ...(binCode ? { binCode } : {}) });
const finishPick = async (listId: string) => {
  const r = await post(owner, `/pick-lists/${listId}/complete`);
  expect(r.status, JSON.stringify(r.body)).toBe(200);
};
const newBox = async () => (await post(owner, "/packing-boxes", {})).body.id as string;
const packScan = (listId: string, boxId: string, code: string, qty: string | number = 1, cookie = owner) => post(cookie, `/pick-lists/${listId}/pack-scan`, { boxId, code, qty });
const closeBox = (listId: string, boxId: string) => post(owner, `/pick-lists/${listId}/pack/${boxId}/close`);
const challan = (orderId: string, orderLineId: string, itemId: string, qty: string, extra: Record<string, unknown> = {}) =>
  post(owner, "/delivery-notes", { customerId: id.shop, date: today, warehouseId: id.main, orderId, lines: [{ itemId, qty, orderLineId }], ...extra });
const plainChallan = async (itemId: string, qty: string) => {
  const r = await post(owner, "/delivery-notes", { customerId: id.shop, date: today, warehouseId: id.main, lines: [{ itemId, qty }] });
  expect(r.status, JSON.stringify(r.body)).toBe(201);
  const doc = (await get(owner, `/delivery-notes/${r.body.id}`)).body;
  return { id: r.body.id as string, lineId: doc.lines[0].id as string };
};
const upload = async (name = "proof.png") => {
  const r = await post(owner, "/files", { name, contentType: "image/png", base64: PNG });
  expect(r.status, JSON.stringify(r.body)).toBe(201);
  return r.body.id as string;
};

beforeAll(async () => {
  t = await testApp();
  owner = (await t.signup("chain", { gstin: "27AAPFU0939F1ZV" })).cookie as string;
  other = (await t.signup("chain-other", { gstin: "27AAPFU0939F1ZV" })).cookie as string;
  const groups: { id: string; key: string }[] = (await get(owner, "/accounts/groups")).body;
  id.shop = (await post(owner, "/accounts", { name: "Chain Shop", groupId: groups.find((g) => g.key === "sundry_debtors")!.id, stateCode: "27" })).body.id;
  id.main = (await get(owner, "/inventory/setup")).body.warehouses[0].id;
  id.blueM = await item("Chain Shirt Blue M", "8901000000011", "60");
  id.blueL = await item("Chain Shirt Blue L", "8901000000028", "60");
  id.hat = await item("Chain Hat", "8901000000035", "10");
  id.binA = (await post(owner, "/bins", { warehouseId: id.main, code: "A-01" })).body.id;
  id.binB = (await post(owner, "/bins", { warehouseId: id.main, code: "B-09" })).body.id;
  expect((await post(owner, "/bins/put-away", { binId: id.binA, itemId: id.blueM, qty: "40" })).status).toBe(200);
});
afterAll(() => t.close());

describe("scan records (C33)", () => {
  it("keeps every scan, calls a sibling variant wrong, and flags an extra beyond the line", async () => {
    const p = await picking(id.blueM, "6");
    id.o1 = p.orderId; id.ol1 = p.orderLineId; id.l1 = p.listId;
    const wrong = await scan(p.listId, "8901000000028");
    expect(wrong.body.result).toBe("wrong");
    expect(wrong.body.list.scanCount).toBe(1);
    expect(wrong.body.list.exceptions[0]).toMatchObject({ kind: "wrong", resolved: false });
    expect((await scan(p.listId, "NOSUCHCODE")).body.result).toBe("wrong");
    const extra = await scan(p.listId, "8901000000011", 8);
    expect(extra.body.result).toBe("extra");
    expect(extra.body.list.lines.map((l: { picked: string }) => l.picked)).toEqual(["6.0000"]);
    expect(extra.body.list.exceptions.map((e: { kind: string }) => e.kind)).toEqual(["wrong", "wrong", "extra"]);
  });

  it("counts a right item in the wrong bin but flags it, and exceptions can be resolved once with a reason", async () => {
    const p = await picking(id.blueM, "2");
    const ok = await scan(p.listId, "8901000000011", 1, "B-09");
    expect(ok.body).toMatchObject({ result: "ok", binOk: false });
    const flagged = ok.body.list.exceptions.find((e: { kind: string }) => e.kind === "wrong_bin");
    expect(flagged).toBeTruthy();
    expect((await scan(p.listId, "8901000000011", 1, "A-01")).body).toMatchObject({ result: "ok", binOk: true });
    const url = `/pick-lists/${p.listId}/exceptions/${flagged.scanId}/resolve`;
    expect((await post(owner, url, { resolution: "x" })).status).toBe(400);
    const done = await post(owner, url, { resolution: "Shelf sticker was wrong, moved stock" });
    expect(done.status, JSON.stringify(done.body)).toBe(200);
    expect(done.body.exceptions.find((e: { scanId: string }) => e.scanId === flagged.scanId)).toMatchObject({ resolved: true, resolution: "Shelf sticker was wrong, moved stock" });
    expect((await post(owner, url, { resolution: "Again please" })).body.error).toBe("exception_resolved");
    expect((await post(owner, `/pick-lists/${p.listId}/exceptions/${crypto.randomUUID()}/resolve`, { resolution: "Not a scan" })).status).toBe(404);
  });

  it("does not lose pieces when scans arrive together", async () => {
    const p = await picking(id.blueM, "5");
    const results = await Promise.all([1, 2, 3, 4, 5].map(() => scan(p.listId, "8901000000011")));
    expect(results.map((r) => r.body.result)).toEqual(["ok", "ok", "ok", "ok", "ok"]);
    const list = (await get(owner, `/pick-lists/${p.listId}`)).body;
    expect(list.lines.reduce((s: number, l: { picked: string }) => s + Number(l.picked), 0)).toBe(5);
    expect(list.scanCount).toBe(5);
    id.l3 = p.listId;
  });

  it("refuses scans on a finished or cancelled list, and from someone who may only view", async () => {
    await finishPick(id.l3);
    expect((await scan(id.l3, "8901000000011")).body.error).toBe("pick_list_not_open");
    const p = await picking(id.blueM, "1");
    expect((await post(owner, `/pick-lists/${p.listId}/cancel`)).status).toBe(200);
    expect((await scan(p.listId, "8901000000011")).body.error).toBe("pick_list_not_open");
    const live = await picking(id.blueM, "1");
    const viewer = await person("scanviewer", ["inventory.view"]);
    expect((await scan(live.listId, "8901000000011", 1, undefined, viewer)).status).toBe(403);
    expect((await scan(live.listId, "8901000000011", 1, undefined, other)).status).toBe(404);
    expect((await get(viewer, `/pick-lists/${live.listId}/pack`)).status).toBe(200);
  });
});

describe("packing from a pick list (C34)", () => {
  it("packs only picked pieces, splits a line across cartons, and marks the first one partial", async () => {
    await finishPick(id.l1); // 6 picked on list 1
    const box1 = await newBox();
    const box2 = await newBox();
    id.box1 = box1; id.box2 = box2;
    expect((await packScan(id.l1, box1, "8901000000028")).body.error).toBe("item_not_on_pick_list");
    expect((await packScan(id.l1, box1, "NOSUCHCODE")).body.error).toBe("item_not_on_pick_list");
    expect((await packScan(id.l1, box1, "8901000000011", 7)).body.error).toBe("over_pack");
    const four = await packScan(id.l1, box1, "8901000000011", 4);
    expect(four.status, JSON.stringify(four.body)).toBe(200);
    expect(four.body).toMatchObject({ totalToPack: "2.0000", allPacked: false });
    expect(four.body.lines[0]).toMatchObject({ picked: "6.0000", packed: "4.0000", toPack: "2.0000" });
    const closed1 = await closeBox(id.l1, box1);
    expect(closed1.body.boxes.find((b: { id: string }) => b.id === box1)).toMatchObject({ status: "packed", partial: true, pieces: "4.0000" });
    expect((await packScan(id.l1, box1, "8901000000011")).body.error).toBe("packing_box_not_open");
    await packScan(id.l1, box2, "8901000000011", 2);
    const closed2 = await closeBox(id.l1, box2);
    expect(closed2.body).toMatchObject({ totalToPack: "0.0000", allPacked: true });
    expect(closed2.body.boxes.find((b: { id: string }) => b.id === box2)).toMatchObject({ status: "packed", partial: false });
    expect((await packScan(id.l1, await newBox(), "8901000000011")).body.error).toBe("nothing_left_to_pack");
  });

  it("refuses pieces not yet picked, a carton from another list, hand repacking of a scanned carton, and other businesses", async () => {
    const p = await picking(id.blueM, "3");
    expect((await packScan(p.listId, await newBox(), "8901000000011")).body.error).toBe("nothing_left_to_pack"); // nothing picked yet
    await scan(p.listId, "8901000000011", 3);
    const box = await newBox();
    expect((await packScan(p.listId, box, "8901000000011", 1)).status).toBe(200);
    expect((await packScan(id.l1, box, "8901000000011")).body.error).toBe("box_for_other_list");
    expect((await post(owner, `/packing-boxes/${box}/repack`, { lines: [{ itemId: id.blueM, qty: "1" }] })).body.error).toBe("packing_box_from_pick");
    expect((await packScan(p.listId, box, "8901000000011", 1, other)).status).toBe(404);
    const handBox = await newBox();
    expect((await post(owner, `/packing-boxes/${handBox}/repack`, { lines: [{ itemId: id.blueM, qty: "1" }] })).status).toBe(200);
    expect((await packScan(p.listId, handBox, "8901000000011")).status).toBe(409); // packing_box_not_open: it is already sealed by hand
    const view = (await get(owner, `/pick-lists/${id.l1}/pack`)).body;
    expect(view.boxes.map((b: { pieces: string }) => b.pieces).sort()).toEqual(["2.0000", "4.0000"]);
  });
});

describe("the dispatch guard and freight (C35)", () => {
  it("lets a challan out for packed cartons only, and puts those cartons on its packing list", async () => {
    const early = await picking(id.blueM, "3");
    await scan(early.listId, "8901000000011", 3);
    await finishPick(early.listId);
    const refused = await challan(early.orderId, early.orderLineId, id.blueM, "3");
    expect([refused.status, refused.body.error]).toEqual([409, "dispatch_before_pack"]);
    const box = await newBox();
    await packScan(early.listId, box, "8901000000011", 3);
    expect((await challan(early.orderId, early.orderLineId, id.blueM, "3")).body.error).toBe("dispatch_before_pack"); // an open carton does not count
    await closeBox(early.listId, box);
    const ok = await challan(early.orderId, early.orderLineId, id.blueM, "3");
    expect(ok.status, JSON.stringify(ok.body)).toBe(201);
    id.note3 = ok.body.id; id.box3 = box;
    const pl = (await get(owner, `/delivery-notes/${ok.body.id}/packing-list`)).body;
    expect(pl.comparison).toMatchObject({ complete: true, boxCount: 1 });
    expect((await get(owner, `/packing-boxes/${box}`)).body.deliveryNoteId).toBe(ok.body.id);
  });

  it("frees the cartons when the challan is cancelled", async () => {
    expect((await post(owner, `/delivery-notes/${id.note3}/cancel`, { reason: "Wrong consignee" })).status).toBe(200);
    expect((await get(owner, `/packing-boxes/${id.box3}`)).body.deliveryNoteId).toBeNull();
  });

  it("allows dispatch ahead of packing only where the business permits it, with a reason that is audited", async () => {
    const p = await picking(id.blueM, "2");
    await scan(p.listId, "8901000000011", 2);
    await finishPick(p.listId);
    const body = { packOverride: true, packOverrideReason: "Customer collecting now, will pack the paperwork later" };
    expect([(await challan(p.orderId, p.orderLineId, id.blueM, "2", body)).status]).toEqual([403]);
    expect((await put(owner, "/settings/preferences", { "txn.allowDispatchWithoutPack": true })).status).toBe(200);
    expect((await challan(p.orderId, p.orderLineId, id.blueM, "2", { packOverride: true })).body.error).toBe("reason_required");
    expect((await challan(p.orderId, p.orderLineId, id.blueM, "2")).body.error).toBe("dispatch_before_pack");
    const ok = await challan(p.orderId, p.orderLineId, id.blueM, "2", body);
    expect(ok.status, JSON.stringify(ok.body)).toBe(201);
    const rows = await t.ownerDb.db.execute<{ after: { reason?: string; dispatchBeforePack?: boolean } }>(sql`select after from audit_log where entity = 'delivery_note' and entity_id = ${ok.body.id} and after->>'dispatchBeforePack' = 'true'`);
    expect(rows).toHaveLength(1);
    expect(rows[0]!.after.reason).toBe("Customer collecting now, will pack the paperwork later");
    await put(owner, "/settings/preferences", { "txn.allowDispatchWithoutPack": false });
  });

  it("reconciles freight three ways and the cartons against the packages", async () => {
    const dispatched = await challan(id.o1, id.ol1, id.blueM, "6", { freightCharges: "300" });
    expect(dispatched.status, JSON.stringify(dispatched.body)).toBe(201);
    id.note1 = dispatched.body.id;
    expect((await get(owner, `/delivery-notes/${id.note1}/packing-list`)).body.comparison).toMatchObject({ complete: true, boxCount: 2, packedPieces: "6.0000" });
    const lr = await post(owner, "/lr-entries", { date: today, transporter: "VRL", lrNumber: "VRL-9001", deliveryNoteId: id.note1, packages: 1, freight: "500", freightBy: "paid", freightBilled: "300", transporterBill: "560" });
    expect(lr.status, JSON.stringify(lr.body)).toBe(201);
    expect(lr.body.customerId).toBe(id.shop);
    const bad = (await get(owner, `/lr-entries/${lr.body.id}/reconcile`)).body;
    expect(bad.flags).toEqual(["unrecovered", "transporter_bill_differs", "packages_differ"]);
    expect(bad).toMatchObject({ difference: "-200.00", transporterDifference: "60.00", boxCount: 2, packages: 1, challanFreight: "300.00" });
    const fixed = await patch(owner, `/lr-entries/${lr.body.id}`, { freightBilled: "500", transporterBill: "500", packages: 2 });
    expect(fixed.status, JSON.stringify(fixed.body)).toBe(200);
    expect((await get(owner, `/lr-entries/${lr.body.id}/reconcile`)).body).toMatchObject({ ok: true, flags: [] });
    await post(owner, "/lr-entries", { date: today, transporter: "VRL", lrNumber: "VRL-9002", freight: "100", freightBy: "paid", freightBilled: "0" });
    const board = (await get(owner, "/lr-entries/reconcile")).body as { lrNumber: string; ok: boolean }[];
    expect(board.map((r) => [r.lrNumber, r.ok])).toEqual([["VRL-9002", false], ["VRL-9001", true]]);
    id.lr1 = lr.body.id;
  });

  it("refuses an LR for another business's challan, a cancelled challan or a cancelled invoice", async () => {
    expect((await post(other, "/lr-entries", { date: today, transporter: "VRL", lrNumber: "X-1", deliveryNoteId: id.note1 })).body.error).toBe("unknown_delivery_note");
    expect((await post(owner, "/lr-entries", { date: today, transporter: "VRL", lrNumber: "X-2", deliveryNoteId: id.note3 })).body.error).toBe("note_cancelled");
    const inv = await post(owner, "/sales-invoices", { customerId: id.shop, date: today, lines: [{ itemId: id.hat, qty: "1", rate: "700" }] });
    expect(inv.status, JSON.stringify(inv.body)).toBe(201);
    expect((await post(owner, `/sales-invoices/${inv.body.id}/cancel`, { reason: "Entered twice" })).status).toBe(200);
    expect((await post(owner, "/lr-entries", { date: today, transporter: "VRL", lrNumber: "X-3", invoiceId: inv.body.id })).body.error).toBe("invoice_cancelled");
    expect((await post(owner, "/lr-entries", { date: today, transporter: "VRL", lrNumber: "X-4", freightBilled: "-5" })).status).toBe(400);
  });
});

describe("proof of delivery (C36)", () => {
  it("keeps several photos, each for the whole delivery or one line, and only for lines of that proof", async () => {
    const proof = await post(owner, `/delivery-notes/${id.note1}/proof`, { receivedOn: today, receivedBy: "Ramesh", claimDays: 1, lines: [{ noteLineId: (await get(owner, `/delivery-notes/${id.note1}`)).body.lines[0].id, short: "1", damaged: "2" }] });
    expect(proof.status, JSON.stringify(proof.body)).toBe(201);
    id.proof1 = proof.body.id;
    const lineId = proof.body.lines[0].lineId as string;
    const a = await upload("wide.png"), b = await upload("closeup.png");
    const added = await post(owner, `/delivery-proofs/${id.proof1}/evidence`, { files: [{ fileId: a }, { fileId: b, proofLineId: lineId, note: "Torn seam" }] });
    expect(added.status, JSON.stringify(added.body)).toBe(201);
    expect(added.body.evidence.map((e: { fileName: string; proofLineId: string | null }) => [e.fileName, e.proofLineId])).toEqual([["wide.png", null], ["closeup.png", lineId]]);
    expect((await post(owner, `/delivery-proofs/${id.proof1}/evidence`, { files: [{ fileId: a, proofLineId: crypto.randomUUID() }] })).body.error).toBe("unknown_proof_line");
    expect((await post(owner, `/delivery-proofs/${id.proof1}/evidence`, { files: [{ fileId: crypto.randomUUID() }] })).body.error).toBe("evidence_file_not_found");
    expect((await post(other, `/delivery-proofs/${id.proof1}/evidence`, { files: [{ fileId: a }] })).status).toBe(404);
    const viewer = await person("proofviewer", ["sales.view"]);
    expect((await post(viewer, `/delivery-proofs/${id.proof1}/evidence`, { files: [{ fileId: a }] })).status).toBe(403);
  });

  it("takes the damaged pieces back for inspection once, and a short or damaged claim shows on the dashboard", async () => {
    const dash = (await get(owner, `/analytics/dashboard?date=${today}`)).body;
    expect(dash.alerts).toEqual(expect.arrayContaining([expect.objectContaining({ key: "deliveryClaimsDue" })]));
    const back = await post(owner, `/delivery-proofs/${id.proof1}/return`, { date: today });
    expect(back.status, JSON.stringify(back.body)).toBe(200);
    expect(back.body.returnNoteId).toBeTruthy();
    expect((await post(owner, `/delivery-proofs/${id.proof1}/return`, { date: today })).body.error).toBe("return_exists");
    expect((await post(other, `/delivery-proofs/${id.proof1}/return`, { date: today })).status).toBe(404);
  });

  it("lets a claim be settled by an editor but written off only by an approver, and never twice", async () => {
    const claimer = await person("claimer", ["sales.view", "sales.edit"]);
    const url = `/delivery-proofs/${id.proof1}/close`;
    expect((await post(claimer, url, { status: "waived", note: "Customer is a friend" })).body.error).toBe("waive_needs_approval");
    expect((await post(owner, url, { status: "waived", note: "Write off", creditNoteId: crypto.randomUUID() })).body.error).toBe("credit_note_needs_settled");
    expect((await post(owner, url, { status: "settled", note: "Credit raised", creditNoteId: crypto.randomUUID() })).body.error).toBe("credit_note_not_found");
    expect((await post(claimer, url, { status: "settled", note: "Goods replaced" })).status).toBe(200);
    expect((await post(owner, url, { status: "waived", note: "Again" })).body.error).toBe("claim_closed");
    const clean = await plainChallan(id.hat, "1");
    const proof = await post(owner, `/delivery-notes/${clean.id}/proof`, { receivedOn: today, receivedBy: "Sita", lines: [] });
    expect((await post(owner, `/delivery-proofs/${proof.body.id}/close`, { status: "settled", note: "Nothing to close" })).body.error).toBe("no_claim");
    expect((await post(owner, `/delivery-proofs/${proof.body.id}/return`, { date: today })).body.error).toBe("no_claim");
  });

  it("refuses a proof for a line that is not on the challan, or for a cancelled challan", async () => {
    const n = await plainChallan(id.hat, "1");
    expect((await post(owner, `/delivery-notes/${n.id}/proof`, { receivedOn: today, receivedBy: "Sita", lines: [{ noteLineId: crypto.randomUUID(), short: "1" }] })).body.error).toBe("unknown_note_line");
    expect((await post(owner, `/delivery-notes/${n.id}/cancel`, { reason: "Sent by mistake" })).status).toBe(200);
    expect((await post(owner, `/delivery-notes/${n.id}/proof`, { receivedOn: today, receivedBy: "Sita", lines: [] })).body.error).toBe("note_cancelled");
  });
});

describe("bins (C31)", () => {
  it("logs every move, refuses a non-empty archive, moves beyond what is held, and moves across godowns", async () => {
    expect((await post(owner, `/bins/${id.binA}/archive`)).body.error).toBe("bin_not_empty");
    expect((await post(owner, "/bins/move", { fromBinId: id.binA, toBinId: id.binB, itemId: id.blueM, qty: "9999" })).body.error).toBe("more_than_in_bin");
    expect((await post(owner, "/bins/move", { fromBinId: id.binA, toBinId: id.binB, itemId: id.blueM, qty: "3" })).status).toBe(200);
    const annex = (await post(owner, "/warehouses", { name: "Chain Annex" })).body.id as string;
    const annexBin = (await post(owner, "/bins", { warehouseId: annex, code: "Z-01" })).body.id as string;
    expect((await post(owner, "/bins/move", { fromBinId: id.binB, toBinId: annexBin, itemId: id.blueM, qty: "1" })).body.error).toBe("different_warehouse");
    const moves = (await get(owner, `/bins/${id.binA}/moves`)).body.moves as { kind: string; qty: string }[];
    expect(moves.map((m) => m.kind)).toEqual(expect.arrayContaining(["put_away", "move_out", "pick"]));
    expect(moves.find((m) => m.kind === "move_out")!.qty).toBe("-3.0000");
    expect(moves.filter((m) => m.kind === "pick").every((m) => Number(m.qty) < 0)).toBe(true);
  });

  it("does not let two people put the same unplaced stock away at once", async () => {
    const binC = (await post(owner, "/bins", { warehouseId: id.main, code: "C-01" })).body.id as string;
    const both = await Promise.all([8, 8].map((q) => post(owner, "/bins/put-away", { binId: binC, itemId: id.hat, qty: String(q) })));
    expect(both.map((r) => r.status).sort()).toEqual([200, 400]);
    expect(both.find((r) => r.status === 400)!.body.error).toBe("more_than_unplaced");
    const report = (await get(owner, "/reports/stock-by-bin")).body as { bin: string; item: string; qty: string; lastMovedAt: string | null }[];
    expect(report.find((r) => r.bin === "C-01")).toMatchObject({ item: "Chain Hat", qty: "8.0000" });
    expect(report.find((r) => r.bin === "C-01")!.lastMovedAt).toBeTruthy();
    expect((await get(other, "/reports/stock-by-bin")).body).toEqual([]);
  });
});

describe("the whole chain, reservation to proof of delivery", () => {
  it("runs reserve, pick, scan, pack, dispatch, LR and proof together, and each step checks the one before", async () => {
    const shirt = await item("Chain Kurta Red", "8901000000042", "20");
    const o = await post(owner, "/sales-orders", { customerId: id.shop, date: today, lines: [{ itemId: shirt, qty: "4", rate: "500" }] });
    expect(o.status).toBe(201);
    const orderLineId = (await get(owner, `/sales-orders/${o.body.id}`)).body.lines[0].id as string;
    expect((await post(owner, "/pick-lists", { orderId: o.body.id, warehouseId: id.main })).body.error).toBe("nothing_to_pick"); // nothing reserved yet
    await post(owner, `/sales-orders/${o.body.id}/reserve`);
    const list = (await post(owner, "/pick-lists", { orderId: o.body.id, warehouseId: id.main })).body;
    expect((await post(owner, `/pick-lists/${list.id}/complete`)).body.error).toBe("lines_missing");
    expect((await scan(list.id, "8901000000042", 4)).body.result).toBe("ok");
    await finishPick(list.id);
    const box = await newBox();
    expect((await packScan(list.id, box, "8901000000042", 4)).body.allPacked).toBe(true);
    expect((await challan(o.body.id, orderLineId, shirt, "4")).body.error).toBe("dispatch_before_pack");
    await closeBox(list.id, box);
    const dispatched = await challan(o.body.id, orderLineId, shirt, "4", { transporter: "VRL" });
    expect(dispatched.status, JSON.stringify(dispatched.body)).toBe(201);
    expect((await get(owner, `/delivery-notes/${dispatched.body.id}/packing-list`)).body.comparison.complete).toBe(true);
    const lr = await post(owner, "/lr-entries", { date: today, transporter: "VRL", lrNumber: "CHAIN-1", deliveryNoteId: dispatched.body.id, packages: 1, freight: "200", freightBilled: "200" });
    expect((await get(owner, `/lr-entries/${lr.body.id}/reconcile`)).body).toMatchObject({ ok: true, boxCount: 1 });
    const noteLine = (await get(owner, `/delivery-notes/${dispatched.body.id}`)).body.lines[0].id as string;
    const proof = await post(owner, `/delivery-notes/${dispatched.body.id}/proof`, { receivedOn: today, receivedBy: "Gita", lines: [{ noteLineId: noteLine, damaged: "1" }] });
    expect(proof.status, JSON.stringify(proof.body)).toBe(201);
    const back = await post(owner, `/delivery-proofs/${proof.body.id}/return`, { date: today });
    expect(back.body.returnNoteId).toBeTruthy();
    const timeline = (await get(owner, `/sales-orders/${o.body.id}/timeline`)).body;
    expect(JSON.stringify(timeline)).toContain("reserved");
  });
});
