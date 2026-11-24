import { and, asc, desc, eq, inArray, isNull, ne, sql } from "drizzle-orm";
import { tables, type PackingBoxContents, type Tx } from "@varchasv/db";
import { businessDate, comparePacking, dec, planPack, toPack, type Dec } from "@varchasv/domain";
import { audit } from "../lib/audit.js";
import { badRequest, conflict, forbidden, notFound } from "../lib/errors.js";
import { resolveCompany } from "./accounting.js";
import { itemByCode } from "./barcodes.js";
import { documentNumber } from "./inventory.js";
import { readPrefs } from "./prefsread.js";

interface Actor { tenantId: string; userId: string; ip?: string | undefined }
export interface PackingBoxLineInput { itemId: string; qty: string }

const SERIES = { docType: "packing_box", name: "Packing boxes", pattern: "BOX/{FY}/{SEQ:4}" };
const today = () => businessDate();

async function currentContents(tx: Tx, boxId: string): Promise<PackingBoxContents[]> {
  const [latest] = await tx.select({ contents: tables.packingBoxEvents.afterContents })
    .from(tables.packingBoxEvents).where(eq(tables.packingBoxEvents.boxId, boxId))
    .orderBy(desc(tables.packingBoxEvents.sequence)).limit(1);
  return latest?.contents ?? [];
}

/** Mutations hold the parent box row lock, so this sequence advances in commit-safe operation order. */
async function nextEventSequence(tx: Tx, boxId: string): Promise<number> {
  const [latest] = await tx.select({ sequence: tables.packingBoxEvents.sequence })
    .from(tables.packingBoxEvents).where(eq(tables.packingBoxEvents.boxId, boxId))
    .orderBy(desc(tables.packingBoxEvents.sequence)).limit(1);
  return (latest?.sequence ?? 0) + 1;
}

/** Company context intentionally exposes only fields needed by inventory workflows and box labels. */
export async function listPackingBoxCompanies(tx: Tx) {
  return tx.select({ id: tables.companies.id, name: tables.companies.name, legalName: tables.companies.legalName })
    .from(tables.companies).orderBy(asc(tables.companies.createdAt));
}

async function loadBox(tx: Tx, id: string, companyId?: string, lock = false) {
  const company = await resolveCompany(tx, companyId);
  const query = tx.select().from(tables.packingBoxes)
    .where(and(eq(tables.packingBoxes.id, id), eq(tables.packingBoxes.companyId, company.id)));
  const [box] = lock ? await query.for("update") : await query;
  if (!box) throw notFound("packing_box_not_found");
  return box;
}

/** Creates a numbered open box and its initial event in one tenant transaction. */
export async function createPackingBox(tx: Tx, actor: Actor, companyId?: string) {
  const company = await resolveCompany(tx, companyId);
  const code = await documentNumber(tx, actor, company, today(), SERIES);
  const [box] = await tx.insert(tables.packingBoxes).values({
    tenantId: actor.tenantId, companyId: company.id, code, createdBy: actor.userId,
  }).returning();
  await tx.insert(tables.packingBoxEvents).values({
    tenantId: actor.tenantId, boxId: box!.id, actorId: actor.userId, operation: "create", sequence: 1, beforeContents: [], afterContents: [],
  });
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "create", entity: "packing_box", entityId: box!.id, after: { code, status: "open" }, ip: actor.ip });
  return getPackingBox(tx, box!.id, company.id);
}

/** Lists company boxes with their current contents; this is packaging metadata only. */
export async function listPackingBoxes(tx: Tx, companyId?: string) {
  const company = await resolveCompany(tx, companyId);
  const boxes = await tx.select().from(tables.packingBoxes).where(eq(tables.packingBoxes.companyId, company.id))
    .orderBy(desc(tables.packingBoxes.createdAt), desc(tables.packingBoxes.code)).limit(200);
  if (!boxes.length) return [];
  const lines = await tx.select({
    boxId: tables.packingBoxLines.boxId, itemId: tables.packingBoxLines.itemId, itemName: tables.items.name,
    sku: tables.items.sku, barcode: tables.items.barcode, color: tables.items.color, size: tables.items.size, fit: tables.items.fit, qty: tables.packingBoxLines.qty,
  }).from(tables.packingBoxLines).innerJoin(tables.items, eq(tables.items.id, tables.packingBoxLines.itemId))
    .where(inArray(tables.packingBoxLines.boxId, boxes.map((box) => box.id)))
    .orderBy(asc(tables.items.name));
  return boxes.map((box) => ({ ...box, lines: lines.filter((line) => line.boxId === box.id).map(({ boxId: _boxId, ...line }) => line) }));
}

/** Reads one company-scoped box and its append-only snapshots. */
export async function getPackingBox(tx: Tx, id: string, companyId?: string) {
  const box = await loadBox(tx, id, companyId);
  const [company, lines, events] = await Promise.all([
    tx.select({ id: tables.companies.id, name: tables.companies.name, legalName: tables.companies.legalName })
      .from(tables.companies).where(eq(tables.companies.id, box.companyId)).then((rows) => rows[0]),
    tx.select({ itemId: tables.packingBoxLines.itemId, itemName: tables.items.name, sku: tables.items.sku, barcode: tables.items.barcode, color: tables.items.color, size: tables.items.size, fit: tables.items.fit, qty: tables.packingBoxLines.qty })
      .from(tables.packingBoxLines).innerJoin(tables.items, eq(tables.items.id, tables.packingBoxLines.itemId))
      .where(eq(tables.packingBoxLines.boxId, id)).orderBy(asc(tables.items.name)),
    tx.select().from(tables.packingBoxEvents).where(eq(tables.packingBoxEvents.boxId, id)).orderBy(asc(tables.packingBoxEvents.sequence)),
  ]);
  return { ...box, company, lines, events };
}

/** Weight and size of a carton, as measured at the packing bench. They feed the LR weight and the freight check. Any may be cleared with null. */
export async function setCartonSize(tx: Tx, actor: Actor, id: string, input: { companyId?: string | undefined; weightKg?: string | null | undefined; lengthCm?: string | null | undefined; widthCm?: string | null | undefined; heightCm?: string | null | undefined }) {
  const box = await loadBox(tx, id, input.companyId, true);
  const v = (k: "weightKg" | "lengthCm" | "widthCm" | "heightCm") => {
    const x = input[k];
    if (x === undefined) return {};
    if (x !== null && !dec(x).gte(0)) throw badRequest("size_invalid");
    return { [k]: x === null ? null : dec(x).toFixed(k === "weightKg" ? 3 : 1) };
  };
  const set = { ...v("weightKg"), ...v("lengthCm"), ...v("widthCm"), ...v("heightCm") };
  if (!Object.keys(set).length) throw badRequest("nothing_to_change");
  await tx.update(tables.packingBoxes).set({ ...set, updatedAt: new Date() }).where(eq(tables.packingBoxes.id, box.id));
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "packing_box", entityId: box.id, after: set, ip: actor.ip });
  return getPackingBox(tx, box.id, box.companyId);
}

/** Replaces an open box's contents, packs it, and records the before/after snapshot atomically. */
export async function repackBox(tx: Tx, actor: Actor, id: string, input: { companyId?: string | undefined; lines: PackingBoxLineInput[]; reason?: string | undefined }) {
  const box = await loadBox(tx, id, input.companyId, true);
  if (box.status !== "open") throw conflict("packing_box_not_open");
  if (box.pickListId) throw conflict("packing_box_from_pick"); // its contents are what was scanned from the pick list; change it by scanning
  if (!input.lines.length) throw badRequest("packing_box_empty");
  if (new Set(input.lines.map((line) => line.itemId)).size !== input.lines.length) throw badRequest("packing_box_duplicate_item");

  for (const line of input.lines) {
    if (!dec(line.qty).gt(0)) throw badRequest("qty_must_be_positive");
  }
  const items = await tx.select({
    id: tables.items.id, companyId: tables.items.companyId, kind: tables.items.kind, archived: tables.items.archived,
    name: tables.items.name, sku: tables.items.sku, barcode: tables.items.barcode, color: tables.items.color, size: tables.items.size, fit: tables.items.fit,
  })
    .from(tables.items).where(inArray(tables.items.id, input.lines.map((line) => line.itemId)));
  const valid = new Set(items.filter((item) => item.companyId === box.companyId && item.kind === "goods" && !item.archived).map((item) => item.id));
  if (valid.size !== input.lines.length || input.lines.some((line) => !valid.has(line.itemId))) throw badRequest("packing_box_invalid_item");

  const beforeContents = await currentContents(tx, id);
  const sequence = await nextEventSequence(tx, id);
  const itemById = new Map(items.map((item) => [item.id, item]));
  const afterContents = input.lines.map((line) => {
    const item = itemById.get(line.itemId)!;
    return { itemId: line.itemId, name: item.name, sku: item.sku, barcode: item.barcode, color: item.color, size: item.size, fit: item.fit, qty: dec(line.qty).toFixed(4) };
  });
  await tx.delete(tables.packingBoxLines).where(eq(tables.packingBoxLines.boxId, id));
  await tx.insert(tables.packingBoxLines).values(afterContents.map((line) => ({ tenantId: actor.tenantId, boxId: id, ...line })));
  await tx.update(tables.packingBoxes).set({ status: "packed", updatedAt: new Date() }).where(eq(tables.packingBoxes.id, id));
  await tx.insert(tables.packingBoxEvents).values({
    tenantId: actor.tenantId, boxId: id, actorId: actor.userId, operation: "repack", sequence, reason: input.reason?.trim() || null, beforeContents, afterContents,
  });
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "packing_box", entityId: id, before: { status: "open", contents: beforeContents }, after: { status: "packed", contents: afterContents }, ip: actor.ip });
  return getPackingBox(tx, id, box.companyId);
}

/** Reopens a packed box without changing its contents or affecting stock. */
export async function reopenBox(tx: Tx, actor: Actor, id: string, input: { companyId?: string | undefined; reason: string }) {
  const reason = input.reason.trim();
  if (reason.length < 3) throw badRequest("reason_required");
  const box = await loadBox(tx, id, input.companyId, true);
  if (box.status !== "packed") throw conflict("packing_box_not_packed");
  if (box.deliveryNoteId) throw conflict("packing_box_on_challan"); // take it off the packing list first
  const contents = await currentContents(tx, id);
  const sequence = await nextEventSequence(tx, id);
  await tx.update(tables.packingBoxes).set({ status: "open", updatedAt: new Date() }).where(eq(tables.packingBoxes.id, id));
  await tx.insert(tables.packingBoxEvents).values({
    tenantId: actor.tenantId, boxId: id, actorId: actor.userId, operation: "reopen", sequence, reason, beforeContents: contents, afterContents: contents,
  });
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "packing_box", entityId: id, before: { status: "packed" }, after: { status: "open", reason }, ip: actor.ip });
  return getPackingBox(tx, id, box.companyId);
}

// ---- packing list of a challan ------------------------------------------------------------------------

async function loadNote(tx: Tx, noteId: string) {
  const [note] = await tx.select().from(tables.deliveryNotes).where(eq(tables.deliveryNotes.id, noteId));
  if (!note) throw notFound();
  return note;
}

/** Puts packed cartons on a challan's packing list. A carton can travel with one challan, and only a packed one can be listed. */
export async function attachBoxes(tx: Tx, actor: Actor, noteId: string, boxIds: string[]) {
  const note = await loadNote(tx, noteId);
  if (note.status === "cancelled") throw conflict("challan_cancelled");
  const boxes = await tx.select().from(tables.packingBoxes).where(inArray(tables.packingBoxes.id, boxIds)).for("update");
  if (boxes.length !== new Set(boxIds).size || boxes.some((b) => b.companyId !== note.companyId)) throw badRequest("unknown_box");
  for (const b of boxes) {
    if (b.status !== "packed") throw conflict("packing_box_not_packed");
    if (b.deliveryNoteId && b.deliveryNoteId !== noteId) throw conflict("packing_box_on_other_challan");
  }
  await tx.update(tables.packingBoxes).set({ deliveryNoteId: noteId, updatedAt: new Date() }).where(inArray(tables.packingBoxes.id, boxes.map((b) => b.id)));
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "delivery_note", entityId: noteId, after: { packingList: boxes.map((b) => b.code) }, ip: actor.ip });
  return packingList(tx, noteId);
}

export async function detachBox(tx: Tx, actor: Actor, noteId: string, boxId: string) {
  const [box] = await tx.update(tables.packingBoxes).set({ deliveryNoteId: null, updatedAt: new Date() })
    .where(and(eq(tables.packingBoxes.id, boxId), eq(tables.packingBoxes.deliveryNoteId, noteId))).returning({ code: tables.packingBoxes.code });
  if (!box) throw notFound();
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "delivery_note", entityId: noteId, after: { packingListRemoved: box.code }, ip: actor.ip });
  return packingList(tx, noteId);
}

/** The challan, its cartons with contents, and whether the cartons add up to the challan item by item. Also lists packed cartons free to add. */
export async function packingList(tx: Tx, noteId: string) {
  const note = await loadNote(tx, noteId);
  const [customer] = await tx.select({ name: tables.accounts.name }).from(tables.accounts).where(eq(tables.accounts.id, note.customerId));
  const lines = await tx.select({ itemId: tables.deliveryNoteLines.itemId, qty: tables.deliveryNoteLines.qty, name: tables.items.name, size: tables.items.size, color: tables.items.color })
    .from(tables.deliveryNoteLines).innerJoin(tables.items, eq(tables.items.id, tables.deliveryNoteLines.itemId)).where(eq(tables.deliveryNoteLines.noteId, noteId));
  const boxes = await tx.select().from(tables.packingBoxes).where(eq(tables.packingBoxes.deliveryNoteId, noteId)).orderBy(asc(tables.packingBoxes.code));
  const boxLines = boxes.length ? await tx.select({ boxId: tables.packingBoxLines.boxId, itemId: tables.packingBoxLines.itemId, qty: tables.packingBoxLines.qty, name: tables.items.name, size: tables.items.size, color: tables.items.color })
    .from(tables.packingBoxLines).innerJoin(tables.items, eq(tables.items.id, tables.packingBoxLines.itemId)).where(inArray(tables.packingBoxLines.boxId, boxes.map((b) => b.id))).orderBy(asc(tables.items.name)) : [];
  const free = await tx.select({ id: tables.packingBoxes.id, code: tables.packingBoxes.code }).from(tables.packingBoxes)
    .where(and(eq(tables.packingBoxes.companyId, note.companyId), eq(tables.packingBoxes.status, "packed"), isNull(tables.packingBoxes.deliveryNoteId))).orderBy(desc(tables.packingBoxes.createdAt)).limit(100);
  const names = new Map([...lines, ...boxLines].map((l) => [l.itemId, [l.name, l.color, l.size].filter(Boolean).join(" ")]));
  const cmp = comparePacking(lines.map((l) => ({ itemId: l.itemId, qty: l.qty })), boxes.map((b) => ({ id: b.id, code: b.code, lines: boxLines.filter((l) => l.boxId === b.id).map((l) => ({ itemId: l.itemId, qty: l.qty })) })));
  return {
    note: { id: note.id, number: note.number, date: note.date, status: note.status, customer: customer?.name ?? null },
    boxes: boxes.map((b) => ({ id: b.id, code: b.code, weightKg: b.weightKg, lengthCm: b.lengthCm, widthCm: b.widthCm, heightCm: b.heightCm, lines: boxLines.filter((l) => l.boxId === b.id).map((l) => ({ itemId: l.itemId, item: names.get(l.itemId) ?? "", qty: l.qty })) })),
    comparison: { ...cmp, rows: cmp.rows.map((r) => ({ ...r, item: names.get(r.itemId) ?? "" })) },
    availableBoxes: free,
  };
}

// ---- packing from a pick list --------------------------------------------------------------------------

async function snapshot(tx: Tx, boxId: string): Promise<PackingBoxContents[]> {
  const rows = await tx.select({ itemId: tables.packingBoxLines.itemId, name: tables.items.name, sku: tables.items.sku, barcode: tables.items.barcode, color: tables.items.color, size: tables.items.size, fit: tables.items.fit, qty: tables.packingBoxLines.qty })
    .from(tables.packingBoxLines).innerJoin(tables.items, eq(tables.items.id, tables.packingBoxLines.itemId)).where(eq(tables.packingBoxLines.boxId, boxId)).orderBy(asc(tables.items.name));
  return rows.map((r) => ({ ...r, qty: dec(r.qty).toFixed(4) }));
}

async function pickLinesWithPacked(tx: Tx, listId: string) {
  const lines = await tx.select({ line: tables.pickListLines, item: tables.items.name, color: tables.items.color, size: tables.items.size })
    .from(tables.pickListLines).innerJoin(tables.items, eq(tables.items.id, tables.pickListLines.itemId)).where(eq(tables.pickListLines.listId, listId)).orderBy(asc(tables.pickListLines.lineNo));
  const packed = lines.length ? await tx.select({ lineId: tables.packAllocations.pickLineId, q: sql<string>`coalesce(sum(${tables.packAllocations.qty}), 0)::text` })
    .from(tables.packAllocations).where(inArray(tables.packAllocations.pickLineId, lines.map((l) => l.line.id))).groupBy(tables.packAllocations.pickLineId) : [];
  return lines.map((l) => ({ id: l.line.id, itemId: l.line.itemId, item: l.item, picked: l.line.picked, packed: packed.find((p) => p.lineId === l.line.id)?.q ?? "0" }));
}

/** For a pick list: what was picked, how much of it is in cartons, what is left to pack, and the cartons made from it. */
export async function packBalance(tx: Tx, listId: string) {
  const [list] = await tx.select().from(tables.pickLists).where(eq(tables.pickLists.id, listId));
  if (!list) throw notFound();
  const lines = await pickLinesWithPacked(tx, listId);
  const boxes = await tx.select().from(tables.packingBoxes).where(eq(tables.packingBoxes.pickListId, listId)).orderBy(asc(tables.packingBoxes.code));
  const contents = boxes.length ? await tx.select({ boxId: tables.packingBoxLines.boxId, qty: sql<string>`sum(${tables.packingBoxLines.qty})::text` })
    .from(tables.packingBoxLines).where(inArray(tables.packingBoxLines.boxId, boxes.map((b) => b.id))).groupBy(tables.packingBoxLines.boxId) : [];
  const rows = lines.map((l) => ({ lineId: l.id, itemId: l.itemId, item: l.item, picked: dec(l.picked).toFixed(4), packed: dec(l.packed).toFixed(4), toPack: toPack(l).toFixed(4) }));
  const left = rows.reduce((t, r) => t.plus(r.toPack), dec(0));
  return {
    list: { id: list.id, number: list.number, status: list.status, orderId: list.orderId },
    lines: rows, totalToPack: left.toFixed(4), allPacked: rows.length > 0 && !left.gt(0),
    boxes: boxes.map((b) => ({ id: b.id, code: b.code, status: b.status, partial: b.partial, deliveryNoteId: b.deliveryNoteId, pieces: dec(contents.find((c) => c.boxId === b.id)?.qty ?? 0).toFixed(4) })),
  };
}

/**
 * Packs scanned pieces into a carton from a pick list. Only pieces that were picked and are not yet in a carton can go in, so a carton can
 * never hold more than was picked, an item that is not on the list is refused, and a piece cannot be packed twice.
 */
export async function packFromPick(tx: Tx, actor: Actor, listId: string, boxId: string, code: string, qty: number | string = 1) {
  const want = dec(qty);
  if (!want.gt(0)) throw badRequest("qty_must_be_positive");
  const [list] = await tx.select().from(tables.pickLists).where(eq(tables.pickLists.id, listId)).for("update");
  if (!list) throw notFound();
  if (list.status === "cancelled") throw conflict("pick_list_cancelled");
  const box = await loadBox(tx, boxId, list.companyId, true);
  if (box.status !== "open") throw conflict("packing_box_not_open");
  if (box.pickListId && box.pickListId !== listId) throw conflict("box_for_other_list");
  if (!box.pickListId) {
    const [filled] = await tx.select({ id: tables.packingBoxLines.id }).from(tables.packingBoxLines).where(eq(tables.packingBoxLines.boxId, boxId)).limit(1);
    if (filled) throw conflict("packing_box_not_empty"); // a carton filled by hand is not mixed with scanned stock
  }
  const itemId = await itemByCode(tx, list.companyId, code);
  const plan = itemId ? planPack(await pickLinesWithPacked(tx, listId), itemId, want) : { ok: false as const, error: "item_not_on_pick_list" as const, left: "0.0000" };
  if (!plan.ok) {
    if (plan.error === "item_not_on_pick_list") throw badRequest(plan.error);
    throw conflict(plan.error);
  }
  const before = await snapshot(tx, boxId);
  const sequence = await nextEventSequence(tx, boxId);
  await tx.insert(tables.packAllocations).values(plan.takes.map((t) => ({ tenantId: actor.tenantId, boxId, pickLineId: t.lineId, itemId: itemId!, qty: t.qty, by: actor.userId })));
  await tx.insert(tables.packingBoxLines).values({ tenantId: actor.tenantId, boxId, itemId: itemId!, qty: want.toFixed(4) })
    .onConflictDoUpdate({ target: [tables.packingBoxLines.boxId, tables.packingBoxLines.itemId], set: { qty: sql`${tables.packingBoxLines.qty} + ${want.toFixed(4)}` } });
  if (!box.pickListId) await tx.update(tables.packingBoxes).set({ pickListId: listId, orderId: list.orderId, updatedAt: new Date() }).where(eq(tables.packingBoxes.id, boxId));
  await tx.insert(tables.packingBoxEvents).values({ tenantId: actor.tenantId, boxId, actorId: actor.userId, operation: "packscan", sequence, reason: null, beforeContents: before, afterContents: await snapshot(tx, boxId) });
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "packing_box", entityId: boxId, after: { packed: { itemId, qty: want.toFixed(4), pickList: list.number } }, ip: actor.ip });
  return packBalance(tx, listId);
}

/** Seals a carton packed from a pick list. It is marked partial when pieces picked for the order are still waiting for another carton. */
export async function closePackBox(tx: Tx, actor: Actor, listId: string, boxId: string) {
  const [list] = await tx.select().from(tables.pickLists).where(eq(tables.pickLists.id, listId)).for("update");
  if (!list) throw notFound();
  const box = await loadBox(tx, boxId, list.companyId, true);
  if (box.pickListId !== listId) throw conflict("box_for_other_list");
  if (box.status !== "open") throw conflict("packing_box_not_open");
  const contents = await snapshot(tx, boxId);
  if (!contents.length) throw badRequest("packing_box_empty");
  const partial = (await packBalance(tx, listId)).totalToPack !== "0.0000";
  const sequence = await nextEventSequence(tx, boxId);
  await tx.update(tables.packingBoxes).set({ status: "packed", partial, updatedAt: new Date() }).where(eq(tables.packingBoxes.id, boxId));
  await tx.insert(tables.packingBoxEvents).values({ tenantId: actor.tenantId, boxId, actorId: actor.userId, operation: "close", sequence, reason: null, beforeContents: contents, afterContents: contents });
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "packing_box", entityId: boxId, before: { status: "open" }, after: { status: "packed", partial }, ip: actor.ip });
  return packBalance(tx, listId);
}

// ---- the dispatch guard --------------------------------------------------------------------------------

/** Pieces sitting in sealed cartons made for this order that are not on any challan yet, by item. */
async function packedAndFree(tx: Tx, orderId: string): Promise<Map<string, Dec>> {
  const rows = await tx.select({ itemId: tables.packingBoxLines.itemId, qty: tables.packingBoxLines.qty })
    .from(tables.packingBoxLines).innerJoin(tables.packingBoxes, eq(tables.packingBoxes.id, tables.packingBoxLines.boxId))
    .where(and(eq(tables.packingBoxes.orderId, orderId), eq(tables.packingBoxes.status, "packed"), isNull(tables.packingBoxes.deliveryNoteId)));
  const m = new Map<string, Dec>();
  for (const r of rows) m.set(r.itemId, (m.get(r.itemId) ?? dec(0)).plus(r.qty));
  return m;
}

export interface DispatchGuardInput { orderId: string; companyId: string; lines: { itemId: string; qty: string }[]; packOverride?: boolean | undefined; packOverrideReason?: string | undefined }

/**
 * A challan for an order that has a pick list can only go out for what is packed in sealed cartons. A business may let a challan out
 * ahead of packing (setting "Allow dispatch before packing"), but each such challan then needs a stated reason, which is audited.
 * Returns whether the guard was overridden; throws `dispatch_before_pack` when the cartons do not cover the challan.
 */
export async function assertPackedForDispatch(tx: Tx, actor: Actor, input: DispatchGuardInput): Promise<{ overridden: boolean; reason?: string }> {
  const [order] = await tx.select().from(tables.salesOrders).where(eq(tables.salesOrders.id, input.orderId)).for("update");
  if (!order || order.companyId !== input.companyId) throw badRequest("unknown_order");
  if (order.creditHold) throw conflict("order_on_credit_hold");
  const [anyList] = await tx.select({ id: tables.pickLists.id }).from(tables.pickLists).where(and(eq(tables.pickLists.orderId, input.orderId), ne(tables.pickLists.status, "cancelled"))).limit(1);
  if (!anyList) return { overridden: false };
  const free = await packedAndFree(tx, input.orderId);
  const need = new Map<string, Dec>();
  for (const l of input.lines) need.set(l.itemId, (need.get(l.itemId) ?? dec(0)).plus(l.qty));
  const short = [...need].some(([itemId, q]) => q.gt(free.get(itemId) ?? 0));
  if (!short) return { overridden: false };
  if (!input.packOverride) throw conflict("dispatch_before_pack");
  if ((await readPrefs(tx, input.companyId))["txn.allowDispatchWithoutPack"] !== true) throw forbidden("pack_override_not_allowed");
  const reason = input.packOverrideReason?.trim() ?? "";
  if (reason.length < 3) throw badRequest("reason_required");
  return { overridden: true, reason };
}

/** After a challan is made, puts the sealed cartons it covers on its packing list: whole cartons that fit within what the challan still needs of each item. */
export async function attachPackedBoxes(tx: Tx, actor: Actor, noteId: string, orderId: string, lines: { itemId: string; qty: string }[]) {
  const boxes = await tx.select().from(tables.packingBoxes)
    .where(and(eq(tables.packingBoxes.orderId, orderId), eq(tables.packingBoxes.status, "packed"), isNull(tables.packingBoxes.deliveryNoteId))).orderBy(asc(tables.packingBoxes.createdAt)).for("update");
  if (!boxes.length) return [];
  const contents = await tx.select({ boxId: tables.packingBoxLines.boxId, itemId: tables.packingBoxLines.itemId, qty: tables.packingBoxLines.qty })
    .from(tables.packingBoxLines).where(inArray(tables.packingBoxLines.boxId, boxes.map((b) => b.id)));
  const left = new Map<string, Dec>();
  for (const l of lines) left.set(l.itemId, (left.get(l.itemId) ?? dec(0)).plus(l.qty));
  const taken: string[] = [];
  for (const b of boxes) {
    const mine = contents.filter((c) => c.boxId === b.id);
    if (!mine.length || mine.some((c) => dec(c.qty).gt(left.get(c.itemId) ?? 0))) continue;
    for (const c of mine) left.set(c.itemId, left.get(c.itemId)!.minus(c.qty));
    taken.push(b.id);
  }
  if (!taken.length) return [];
  await tx.update(tables.packingBoxes).set({ deliveryNoteId: noteId, updatedAt: new Date() }).where(inArray(tables.packingBoxes.id, taken));
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "delivery_note", entityId: noteId, after: { packingList: boxes.filter((b) => taken.includes(b.id)).map((b) => b.code) }, ip: actor.ip });
  return taken;
}
