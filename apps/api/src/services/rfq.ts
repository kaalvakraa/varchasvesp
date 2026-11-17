import { randomBytes } from "node:crypto";
import { and, eq, inArray, isNull, sql } from "drizzle-orm";
import { tables, type Tx } from "@varchasv/db";
import { addDaysToDate, businessDate, checkAwards, dec, rfqGrid } from "@varchasv/domain";
import { audit } from "../lib/audit.js";
import { badRequest, conflict, notFound } from "../lib/errors.js";
import { hashToken } from "../lib/session.js";
import { resolveCompany } from "./accounting.js";
import { documentNumber } from "./inventory.js";
import { createPurchaseOrder } from "./purchasing.js";
import { addQuote, archiveQuote } from "./purchasereports.js";

/**
 * A request for quotation with several lines, asked of several suppliers at once. Each supplier's answer is kept per line (and written to the
 * supplier quotes too, so the single-item comparison and the order-from-quote path see it). The buyer awards lines, splitting a line between
 * suppliers if wanted, or awards the whole request to one supplier who quoted every line; the awards then become one purchase order per supplier.
 */
interface Actor { tenantId: string; userId: string; ip?: string | undefined }
/** Someone who may not be a signed-in user: a supplier answering on their own link has no user, and their answer is attributed to nobody. */
interface AnswerActor { tenantId: string; userId: string | null; ip?: string | undefined }
const live = (status: string) => status === "open" || status === "awarded";
const SERIES = { docType: "rfq", name: "Requests for quotation", pattern: "RFQ/{FY}/{SEQ:5}" };

export interface RfqInput {
  companyId?: string | undefined; date: string; respondBy?: string | undefined; narration?: string | undefined;
  supplierIds: string[]; lines: { itemId: string; qty: string; note?: string | undefined }[];
}

async function loadRfq(tx: Tx, id: string, lock = false) {
  const q = tx.select().from(tables.rfqs).where(eq(tables.rfqs.id, id));
  const [r] = lock ? await q.for("update") : await q;
  if (!r) throw notFound();
  return r;
}

export async function createRfq(tx: Tx, actor: Actor, input: RfqInput) {
  const company = await resolveCompany(tx, input.companyId);
  if (!input.lines.length) throw badRequest("no_lines");
  if (!input.supplierIds.length) throw badRequest("no_suppliers");
  if (new Set(input.supplierIds).size !== input.supplierIds.length) throw badRequest("supplier_twice");
  if (input.respondBy && input.respondBy < input.date) throw badRequest("respond_by_before_date");
  for (const l of input.lines) if (!dec(l.qty).gt(0)) throw badRequest("qty_must_be_positive");
  const items = await tx.select({ id: tables.items.id, companyId: tables.items.companyId, archived: tables.items.archived, kind: tables.items.kind }).from(tables.items).where(inArray(tables.items.id, [...new Set(input.lines.map((l) => l.itemId))]));
  for (const l of input.lines) {
    const it = items.find((i) => i.id === l.itemId);
    if (!it || it.companyId !== company.id) throw badRequest("unknown_item");
    if (it.archived) throw badRequest("item_archived");
  }
  const sups = await tx.select({ id: tables.accounts.id, companyId: tables.accounts.companyId, archived: tables.accounts.archived }).from(tables.accounts).where(inArray(tables.accounts.id, input.supplierIds));
  for (const id of input.supplierIds) {
    const s = sups.find((x) => x.id === id);
    if (!s || s.companyId !== company.id) throw badRequest("unknown_supplier");
    if (s.archived) throw badRequest("account_archived");
  }
  const number = await documentNumber(tx, actor, company, input.date, SERIES);
  const [rfq] = await tx.insert(tables.rfqs).values({ tenantId: actor.tenantId, companyId: company.id, number, date: input.date, respondBy: input.respondBy ?? null, narration: input.narration?.trim() || null, createdBy: actor.userId }).returning();
  await tx.insert(tables.rfqLines).values(input.lines.map((l, i) => ({ tenantId: actor.tenantId, rfqId: rfq!.id, lineNo: i + 1, itemId: l.itemId, qty: dec(l.qty).toFixed(4), note: l.note?.trim() || null })));
  await tx.insert(tables.rfqSuppliers).values(input.supplierIds.map((s) => ({ tenantId: actor.tenantId, rfqId: rfq!.id, supplierId: s })));
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "create", entity: "rfq", entityId: rfq!.id, after: { number, lines: input.lines.length, suppliers: input.supplierIds.length }, ip: actor.ip });
  return rfq!;
}

export async function listRfqs(tx: Tx, companyId?: string) {
  const company = await resolveCompany(tx, companyId);
  const rows = [...await tx.execute<{ id: string; number: string; date: string; respond_by: string | null; status: string; lines: number; suppliers: number; answers: number; awarded: number; ordered: number }>(sql`
    select r.id::text, r.number, r.date::text, r.respond_by::text, r.status,
      (select count(*)::int from rfq_lines l where l.rfq_id = r.id) as lines,
      (select count(*)::int from rfq_suppliers s where s.rfq_id = r.id) as suppliers,
      (select count(*)::int from rfq_responses a where a.rfq_id = r.id) as answers,
      (select count(*)::int from rfq_awards a where a.rfq_id = r.id) as awarded,
      (select count(*)::int from rfq_awards a where a.rfq_id = r.id and a.purchase_order_id is not null) as ordered
    from rfqs r where r.company_id = ${company.id} order by r.date desc, r.number desc limit 300`)];
  return rows.map((r) => ({ id: r.id, number: r.number, date: r.date, respondBy: r.respond_by, status: r.status, lines: r.lines, suppliers: r.suppliers, answers: r.answers, expected: r.lines * r.suppliers, awarded: r.awarded, ordered: r.ordered }));
}

/** The request with its lines, suppliers, every answer, the comparison grid and the awards so far. */
export async function getRfq(tx: Tx, id: string) {
  const rfq = await loadRfq(tx, id);
  const lines = await tx.select({ l: tables.rfqLines, name: tables.items.name, color: tables.items.color, size: tables.items.size })
    .from(tables.rfqLines).innerJoin(tables.items, eq(tables.items.id, tables.rfqLines.itemId)).where(eq(tables.rfqLines.rfqId, id)).orderBy(tables.rfqLines.lineNo);
  const suppliers = await tx.select({ supplierId: tables.rfqSuppliers.supplierId, name: tables.accounts.name }).from(tables.rfqSuppliers)
    .innerJoin(tables.accounts, eq(tables.accounts.id, tables.rfqSuppliers.supplierId)).where(eq(tables.rfqSuppliers.rfqId, id)).orderBy(tables.accounts.name);
  const responses = await tx.select().from(tables.rfqResponses).where(eq(tables.rfqResponses.rfqId, id));
  const awards = await tx.select({ a: tables.rfqAwards, po: tables.purchaseOrders.number }).from(tables.rfqAwards)
    .leftJoin(tables.purchaseOrders, eq(tables.purchaseOrders.id, tables.rfqAwards.purchaseOrderId)).where(eq(tables.rfqAwards.rfqId, id));
  const profiles = await tx.select({ supplierId: tables.supplierProfiles.supplierId, freight: tables.supplierProfiles.freightPerUnit }).from(tables.supplierProfiles).where(eq(tables.supplierProfiles.companyId, rfq.companyId));
  const supName = new Map(suppliers.map((s) => [s.supplierId, s.name]));
  const freight = new Map(profiles.map((p) => [p.supplierId, p.freight]));
  const grid = rfqGrid(
    lines.map(({ l }) => ({ lineId: l.id, itemId: l.itemId, qty: l.qty })),
    responses.map((r) => ({ id: r.id, lineId: r.rfqLineId, supplierId: r.supplierId, supplier: supName.get(r.supplierId) ?? "", rate: r.rate, extraCost: r.extraCost, minQty: r.minQty, leadDays: r.leadDays, validUntil: r.validUntil, quotedOn: r.createdAt.toISOString().slice(0, 10), profileFreight: freight.get(r.supplierId) ?? null })),
    businessDate(),
  );
  const awardedQty = (lineId: string) => awards.filter((x) => x.a.rfqLineId === lineId).reduce((t, x) => t.plus(x.a.qty), dec(0));
  return {
    id: rfq.id, number: rfq.number, date: rfq.date, respondBy: rfq.respondBy, status: rfq.status, narration: rfq.narration,
    suppliers: suppliers.map((s) => ({ supplierId: s.supplierId, name: s.name })),
    /** How each answer arrived, by answer id: typed in by the buyer, or received online from the supplier's own link. */
    responseSources: Object.fromEntries(responses.map((r) => [r.id, r.source as "buyer" | "online"])),
    lines: lines.map(({ l, name, color, size }) => ({ lineId: l.id, lineNo: l.lineNo, itemId: l.itemId, item: [name, color, size].filter(Boolean).join(" "), qty: dec(l.qty).toFixed(4), note: l.note, awardedQty: awardedQty(l.id).toFixed(4) })),
    grid: {
      rows: grid.rows.map((r) => ({ ...r, quotes: r.quotes.map((q) => ({ ...q, supplier: supName.get(q.supplierId) ?? q.supplier })) })),
      baskets: grid.baskets.map((b) => ({ ...b, supplier: supName.get(b.supplierId) ?? "" })), cheapestWholeSupplierId: grid.cheapestWholeSupplierId,
    },
    awards: awards.map(({ a, po }) => ({ id: a.id, lineId: a.rfqLineId, responseId: a.responseId, supplierId: a.supplierId, supplier: supName.get(a.supplierId) ?? "", qty: dec(a.qty).toFixed(4), purchaseOrderId: a.purchaseOrderId, purchaseOrder: po })),
  };
}

/** Records one supplier's answer for one line. Answering again replaces the earlier answer, until that answer has been awarded. */
export async function recordRfqResponse(tx: Tx, actor: AnswerActor, rfqId: string, b: { supplierId: string; lineId: string; rate: string; extraCost?: string | undefined; minQty?: string | undefined; leadDays?: number | undefined; validUntil?: string | undefined; note?: string | undefined }, source: "buyer" | "online" = "buyer") {
  const rfq = await loadRfq(tx, rfqId, true);
  if (!live(rfq.status)) throw conflict("rfq_not_open");
  const [inv] = await tx.select({ id: tables.rfqSuppliers.id }).from(tables.rfqSuppliers).where(and(eq(tables.rfqSuppliers.rfqId, rfqId), eq(tables.rfqSuppliers.supplierId, b.supplierId)));
  if (!inv) throw badRequest("supplier_not_asked");
  const [line] = await tx.select().from(tables.rfqLines).where(and(eq(tables.rfqLines.id, b.lineId), eq(tables.rfqLines.rfqId, rfqId)));
  if (!line) throw badRequest("unknown_line");
  if (!dec(b.rate).gte(0)) throw badRequest("rate_invalid");
  const today = businessDate();
  if (b.validUntil && b.validUntil < today) throw badRequest("valid_before_quoted");
  const [prior] = await tx.select().from(tables.rfqResponses).where(and(eq(tables.rfqResponses.rfqLineId, b.lineId), eq(tables.rfqResponses.supplierId, b.supplierId)));
  if (prior) {
    const [awarded] = await tx.select({ id: tables.rfqAwards.id }).from(tables.rfqAwards).where(eq(tables.rfqAwards.responseId, prior.id)).limit(1);
    if (awarded) throw conflict("response_awarded");
  }
  const quote = await addQuote(tx, actor, { supplierId: b.supplierId, itemId: line.itemId, rate: b.rate, extraCost: b.extraCost, minQty: b.minQty, leadDays: b.leadDays, quotedOn: today, validUntil: b.validUntil, note: `RFQ ${rfq.number}${b.note?.trim() ? `: ${b.note.trim()}` : ""}`.slice(0, 200), companyId: rfq.companyId });
  if (prior?.supplierQuoteId) await archiveQuote(tx, actor, prior.supplierQuoteId, rfq.companyId);
  const values = { rate: dec(b.rate).toFixed(4), extraCost: dec(b.extraCost ?? 0).toFixed(4), minQty: b.minQty ? dec(b.minQty).toFixed(4) : null, leadDays: b.leadDays ?? null, validUntil: b.validUntil ?? null, note: b.note?.trim() || null, supplierQuoteId: quote.id, source, createdBy: actor.userId, createdAt: new Date() };
  const [row] = prior
    ? await tx.update(tables.rfqResponses).set(values).where(eq(tables.rfqResponses.id, prior.id)).returning()
    : await tx.insert(tables.rfqResponses).values({ tenantId: actor.tenantId, rfqId, rfqLineId: b.lineId, supplierId: b.supplierId, ...values }).returning();
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: prior ? "update" : "create", entity: "rfq_response", entityId: row!.id, after: { rfq: rfq.number, supplierId: b.supplierId, rate: b.rate, source }, ip: actor.ip });
  return row!;
}

// ---- the supplier's own answer link ---------------------------------------------------------------------------

/**
 * Makes (or remakes) each asked supplier's link for answering this request, and returns them once: only a hash is kept, so a lost link is replaced by making a new one,
 * which cancels the old. A link lasts until the answer date (to the end of that day, Indian time), or fourteen days when there is none or it has gone by.
 */
export async function createRfqInvites(tx: Tx, actor: Actor, rfqId: string, o: { origin: string; supplierIds?: string[] | undefined }) {
  const rfq = await loadRfq(tx, rfqId, true);
  if (!live(rfq.status)) throw conflict("rfq_not_open");
  const asked = await tx.select({ supplierId: tables.rfqSuppliers.supplierId, name: tables.accounts.name }).from(tables.rfqSuppliers)
    .innerJoin(tables.accounts, eq(tables.accounts.id, tables.rfqSuppliers.supplierId)).where(eq(tables.rfqSuppliers.rfqId, rfqId)).orderBy(tables.accounts.name);
  const wanted = o.supplierIds?.length ? asked.filter((s) => o.supplierIds!.includes(s.supplierId)) : asked;
  if (!wanted.length) throw badRequest("supplier_not_asked");
  const endOfAnswerDay = rfq.respondBy ? new Date(`${rfq.respondBy}T18:29:59Z`) : null;
  const expiresAt = endOfAnswerDay && endOfAnswerDay.getTime() > Date.now() ? endOfAnswerDay : new Date(Date.now() + 14 * 86_400_000);
  const links: { supplierId: string; supplier: string; url: string; expiresAt: string }[] = [];
  for (const s of wanted) {
    const token = randomBytes(24).toString("base64url");
    await tx.delete(tables.rfqInvites).where(and(eq(tables.rfqInvites.rfqId, rfqId), eq(tables.rfqInvites.supplierId, s.supplierId)));
    await tx.insert(tables.rfqInvites).values({ tenantId: actor.tenantId, rfqId, supplierId: s.supplierId, tokenHash: hashToken(token), expiresAt, createdBy: actor.userId });
    links.push({ supplierId: s.supplierId, supplier: s.name, url: `${o.origin.replace(/\/$/, "")}/q/${token}`, expiresAt: expiresAt.toISOString() });
  }
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "create", entity: "rfq_invite", entityId: rfqId, after: { rfq: rfq.number, suppliers: links.length, expiresAt: expiresAt.toISOString() }, ip: actor.ip });
  return { rfqId, links };
}

/** Where each supplier's link stands: sent, opened, answered, or expired. */
export async function rfqInviteStatus(tx: Tx, rfqId: string) {
  await loadRfq(tx, rfqId);
  const rows = await tx.select({ i: tables.rfqInvites, name: tables.accounts.name }).from(tables.rfqInvites)
    .innerJoin(tables.accounts, eq(tables.accounts.id, tables.rfqInvites.supplierId)).where(eq(tables.rfqInvites.rfqId, rfqId)).orderBy(tables.accounts.name);
  const now = Date.now();
  return rows.map(({ i, name }) => ({
    supplierId: i.supplierId, supplier: name, sentAt: i.createdAt, expiresAt: i.expiresAt, openedAt: i.openedAt, usedAt: i.usedAt,
    state: i.usedAt ? "answered" as const : i.expiresAt.getTime() <= now ? "expired" as const : i.openedAt ? "opened" as const : "sent" as const,
  }));
}

/** What a supplier sees on their link: the request's lines and their own earlier answer, and nothing about other suppliers or other business. Counts as opening the link. */
export async function publicRfqView(tx: Tx, invite: { inviteId: string; rfqId: string; supplierId: string; usedAt: Date | null }) {
  const rfq = await loadRfq(tx, invite.rfqId);
  const [company] = await tx.select({ name: tables.companies.name }).from(tables.companies).where(eq(tables.companies.id, rfq.companyId));
  const [supplier] = await tx.select({ name: tables.accounts.name }).from(tables.accounts).where(eq(tables.accounts.id, invite.supplierId));
  const lines = await tx.select({ l: tables.rfqLines, name: tables.items.name, color: tables.items.color, size: tables.items.size })
    .from(tables.rfqLines).innerJoin(tables.items, eq(tables.items.id, tables.rfqLines.itemId)).where(eq(tables.rfqLines.rfqId, rfq.id)).orderBy(tables.rfqLines.lineNo);
  const mine = await tx.select().from(tables.rfqResponses).where(and(eq(tables.rfqResponses.rfqId, rfq.id), eq(tables.rfqResponses.supplierId, invite.supplierId)));
  await tx.update(tables.rfqInvites).set({ openedAt: new Date() }).where(and(eq(tables.rfqInvites.id, invite.inviteId), isNull(tables.rfqInvites.openedAt)));
  return {
    company: company?.name ?? "", supplier: supplier?.name ?? "", number: rfq.number, date: rfq.date, respondBy: rfq.respondBy, note: rfq.narration,
    open: live(rfq.status) && !invite.usedAt, answered: !!invite.usedAt,
    lines: lines.map(({ l, name, color, size }) => {
      const a = mine.find((r) => r.rfqLineId === l.id);
      return { lineId: l.id, lineNo: l.lineNo, item: [name, color, size].filter(Boolean).join(" "), qty: dec(l.qty).toFixed(4), note: l.note,
        answer: a ? { rate: a.rate, extraCost: a.extraCost, minQty: a.minQty, leadDays: a.leadDays, validUntil: a.validUntil, note: a.note } : null };
    }),
  };
}

export interface PublicAnswer { lineId: string; rate: string; extraCost?: string | undefined; minQty?: string | undefined; leadDays?: number | undefined; validUntil?: string | undefined; note?: string | undefined }

/**
 * A supplier's answer on their link: a rate per line they quote (a line left out is simply not quoted), with lead time, an extra cost, a minimum quantity and a note. The
 * link is used up by this: a second attempt is refused (409 `link_used`) and the buyer makes a new link if a correction is needed. The answers are kept as received
 * online and feed the same comparison and award path as any other.
 */
export async function submitPublicRfq(tx: Tx, invite: { inviteId: string; rfqId: string; supplierId: string; tenantId: string }, answers: PublicAnswer[], ip?: string) {
  const [locked] = await tx.select().from(tables.rfqInvites).where(eq(tables.rfqInvites.id, invite.inviteId)).for("update");
  if (!locked || locked.expiresAt.getTime() <= Date.now()) throw notFound("link_expired");
  if (locked.usedAt) throw conflict("link_used");
  if (!answers.length) throw badRequest("nothing_to_answer");
  if (new Set(answers.map((a) => a.lineId)).size !== answers.length) throw badRequest("line_twice");
  const actor: AnswerActor = { tenantId: invite.tenantId, userId: null, ip };
  for (const a of answers) {
    await recordRfqResponse(tx, actor, invite.rfqId, { supplierId: invite.supplierId, lineId: a.lineId, rate: a.rate, extraCost: a.extraCost, minQty: a.minQty, leadDays: a.leadDays, validUntil: a.validUntil, note: a.note }, "online");
  }
  await tx.update(tables.rfqInvites).set({ usedAt: new Date() }).where(eq(tables.rfqInvites.id, invite.inviteId));
  await audit(tx, { tenantId: invite.tenantId, userId: null, action: "update", entity: "rfq_invite", entityId: invite.inviteId, after: { answered: answers.length, via: "link" }, ip });
  return { answered: answers.length };
}

/**
 * Sets the awards. Either line by line (`awards`: a response and a quantity, a line may be split between suppliers) or the whole request to one
 * supplier who quoted every line with a usable answer (`wholeSupplierId`). Awards that are not yet on a purchase order are replaced for the lines named;
 * a line already on a purchase order cannot be awarded again.
 */
export async function awardRfq(tx: Tx, actor: Actor, rfqId: string, input: { awards?: { lineId: string; responseId: string; qty?: string | undefined }[] | undefined; wholeSupplierId?: string | undefined }) {
  const rfq = await loadRfq(tx, rfqId, true);
  if (!live(rfq.status)) throw conflict("rfq_not_open");
  if (!input.awards?.length && !input.wholeSupplierId) throw badRequest("nothing_to_award");
  if (input.awards?.length && input.wholeSupplierId) throw badRequest("award_one_way");
  const lines = await tx.select().from(tables.rfqLines).where(eq(tables.rfqLines.rfqId, rfqId));
  const responses = await tx.select().from(tables.rfqResponses).where(eq(tables.rfqResponses.rfqId, rfqId));
  const today = businessDate();
  let wanted: { lineId: string; responseId: string; qty: string }[];
  if (input.wholeSupplierId) {
    wanted = lines.map((l) => {
      const r = responses.find((x) => x.rfqLineId === l.id && x.supplierId === input.wholeSupplierId);
      if (!r) throw conflict("supplier_not_complete");
      return { lineId: l.id, responseId: r.id, qty: l.qty };
    });
  } else {
    wanted = input.awards!.map((a) => {
      const l = lines.find((x) => x.id === a.lineId);
      if (!l) throw badRequest("unknown_line");
      return { lineId: a.lineId, responseId: a.responseId, qty: a.qty ?? l.qty };
    });
  }
  const touched = [...new Set(wanted.map((w) => w.lineId))];
  const ordered = await tx.select({ lineId: tables.rfqAwards.rfqLineId }).from(tables.rfqAwards).where(and(inArray(tables.rfqAwards.rfqLineId, touched), sql`${tables.rfqAwards.purchaseOrderId} is not null`));
  if (ordered.length) throw conflict("line_already_ordered");
  for (const lineId of touched) {
    const line = lines.find((l) => l.id === lineId)!;
    const mine = wanted.filter((w) => w.lineId === lineId);
    for (const w of mine) {
      const r = responses.find((x) => x.id === w.responseId && x.rfqLineId === lineId);
      if (!r) throw badRequest("unknown_response");
      if (r.validUntil && r.validUntil < today) throw conflict("quote_expired");
    }
    if (new Set(mine.map((m) => m.responseId)).size !== mine.length) throw badRequest("award_twice");
    const verdict = checkAwards(line, mine.map((m) => ({ qty: m.qty, minQty: responses.find((x) => x.id === m.responseId)!.minQty })));
    if (verdict !== "ok") throw badRequest(verdict);
  }
  await tx.delete(tables.rfqAwards).where(and(inArray(tables.rfqAwards.rfqLineId, touched), isNull(tables.rfqAwards.purchaseOrderId)));
  await tx.insert(tables.rfqAwards).values(wanted.map((w) => ({
    tenantId: actor.tenantId, rfqId, rfqLineId: w.lineId, responseId: w.responseId, supplierId: responses.find((x) => x.id === w.responseId)!.supplierId, qty: dec(w.qty).toFixed(4), createdBy: actor.userId,
  })));
  const now = await tx.select().from(tables.rfqAwards).where(eq(tables.rfqAwards.rfqId, rfqId));
  const full = lines.every((l) => now.filter((a) => a.rfqLineId === l.id).reduce((t, a) => t.plus(a.qty), dec(0)).gte(l.qty));
  await tx.update(tables.rfqs).set({ status: full ? "awarded" : "open" }).where(eq(tables.rfqs.id, rfqId));
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "rfq", entityId: rfqId, after: { awarded: wanted.length, whole: input.wholeSupplierId ?? null, allLines: full }, ip: actor.ip });
  return getRfq(tx, rfqId);
}

/** Turns the awards that have no order yet into one purchase order per supplier, at the quoted rates, with the longest lead time quoted as the expected date. */
export async function convertRfq(tx: Tx, actor: Actor, rfqId: string, b: { date: string; branchId?: string | undefined }, canApprove = true, role: string | null = null) {
  const rfq = await loadRfq(tx, rfqId, true);
  if (!live(rfq.status)) throw conflict("rfq_not_open");
  const awards = await tx.select().from(tables.rfqAwards).where(and(eq(tables.rfqAwards.rfqId, rfqId), isNull(tables.rfqAwards.purchaseOrderId)));
  if (!awards.length) throw badRequest("nothing_to_order");
  const responses = await tx.select().from(tables.rfqResponses).where(eq(tables.rfqResponses.rfqId, rfqId));
  const lines = await tx.select().from(tables.rfqLines).where(eq(tables.rfqLines.rfqId, rfqId));
  const orders: { supplierId: string; number: string; id: string; total: string }[] = [];
  const bySupplier = new Map<string, typeof awards>();
  for (const a of awards) bySupplier.set(a.supplierId, [...(bySupplier.get(a.supplierId) ?? []), a]);
  for (const [supplierId, mine] of [...bySupplier].sort((x, y) => x[0].localeCompare(y[0]))) {
    const rs = mine.map((a) => responses.find((r) => r.id === a.responseId)!);
    const leads = rs.map((r) => r.leadDays).filter((d): d is number => d !== null);
    const po = await createPurchaseOrder(tx, actor, {
      companyId: rfq.companyId, branchId: b.branchId, supplierId, date: b.date, quoteId: rs[0]!.supplierQuoteId ?? undefined,
      expectedOn: leads.length ? addDaysToDate(b.date, Math.max(...leads)) : undefined, narration: `From request for quotation ${rfq.number}`,
      lines: mine.map((a) => ({ itemId: lines.find((l) => l.id === a.rfqLineId)!.itemId, qty: dec(a.qty).toFixed(4), rate: dec(responses.find((r) => r.id === a.responseId)!.rate).toFixed(4) })),
    }, canApprove, role);
    await tx.update(tables.rfqAwards).set({ purchaseOrderId: po.id }).where(inArray(tables.rfqAwards.id, mine.map((a) => a.id)));
    orders.push({ supplierId, number: po.number, id: po.id, total: po.total });
  }
  // Done when every line has been awarded in full and ordered.
  const all = await tx.select().from(tables.rfqAwards).where(eq(tables.rfqAwards.rfqId, rfqId));
  const full = lines.every((l) => all.filter((a) => a.rfqLineId === l.id).reduce((t, a) => t.plus(a.qty), dec(0)).gte(l.qty));
  await tx.update(tables.rfqs).set({ status: full ? "closed" : "open" }).where(eq(tables.rfqs.id, rfqId));
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "rfq", entityId: rfqId, after: { ordered: orders.map((o) => o.number), closed: full }, ip: actor.ip });
  return { rfqId, orders, closed: full };
}

export async function cancelRfq(tx: Tx, actor: Actor, rfqId: string, reason: string) {
  const rfq = await loadRfq(tx, rfqId, true);
  if (!live(rfq.status)) throw conflict("rfq_not_open");
  const [ordered] = await tx.select({ id: tables.rfqAwards.id }).from(tables.rfqAwards).where(and(eq(tables.rfqAwards.rfqId, rfqId), sql`${tables.rfqAwards.purchaseOrderId} is not null`)).limit(1);
  if (ordered) throw conflict("rfq_has_orders");
  if (reason.trim().length < 3) throw badRequest("reason_required");
  await tx.update(tables.rfqs).set({ status: "cancelled" }).where(eq(tables.rfqs.id, rfqId));
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "cancel", entity: "rfq", entityId: rfqId, after: { reason: reason.trim() }, ip: actor.ip });
}
