import { and, asc, desc, eq, inArray, sql } from "drizzle-orm";
import { tables, type Tx } from "@varchasv/db";
import { IMPORT_SOURCES, IMPORT_TARGETS, dec, money, rejectedCsvRows, rowWarnings, toCsv, type ImportSource, type ImportTarget, type WarningCode } from "@varchasv/domain";
import { audit } from "../lib/audit.js";
import { badRequest, conflict, notFound } from "../lib/errors.js";
import { assertOpeningOpen, resolveCompany } from "./accounting.js";
import { importItems, importOpeningBalances, importOpeningStock, importParties, type ItemRow, type OpeningRow, type OpeningStockRow, type PartyRow } from "./importer.js";
import { cancelStockJournal } from "./inventory.js";

/**
 * The import studio's server half. The sheet is read and its columns mapped in the browser; what arrives here is rows in the shape the importers
 * take, each with its line number in the file. A preview runs the importer as a dry run (its errors are the authority on what the books accept)
 * and adds advice. A commit runs the same importer for real, in one transaction, writes the import log, and keeps what is needed to take the
 * batch back while it is still the latest of its kind.
 */
interface Actor { tenantId: string; userId: string; ip?: string | undefined }
export interface StudioRowIn { line: number; row: Record<string, unknown>; extraWarnings?: string[] | undefined }
export interface PreviewRow { line: number; name: string; status: "create" | "update" | "exists" | "error"; error: string | null; warnings: string[] }

const isTarget = (t: string): t is ImportTarget => (IMPORT_TARGETS as readonly string[]).includes(t);

async function runImporter(tx: Tx, actor: Actor, target: ImportTarget, rows: StudioRowIn[], dryRun: boolean, allowUnbalanced = false) {
  const raw = rows.map((r) => r.row);
  if (target === "parties") { const r = await importParties(tx, actor, raw as unknown as PartyRow[], dryRun); return { results: r.results, extra: {} as Record<string, unknown> }; }
  if (target === "items") { const r = await importItems(tx, actor, raw as unknown as ItemRow[], dryRun); return { results: r.results, extra: { journalId: r.openingJournalId } }; }
  // `allowUnbalanced` is the caller saying it has seen `totals.resultingDifference` on the preview and
  // means to leave the openings out anyway. The preview is a dry run, so it never refuses either way.
  if (target === "opening_balances") { const r = await importOpeningBalances(tx, actor, raw as unknown as OpeningRow[], dryRun, undefined, { allowUnbalanced }); return { results: r.results, extra: { totals: r.totals } }; }
  const r = await importOpeningStock(tx, actor, raw as unknown as OpeningStockRow[], dryRun);
  return { results: r.results, extra: { journalId: r.journalId } };
}

export async function previewImport(tx: Tx, actor: Actor, input: { target: string; rows: StudioRowIn[] }) {
  if (!isTarget(input.target)) throw badRequest("invalid_target");
  const target = input.target;
  const { results, extra } = await runImporter(tx, actor, target, input.rows, true);
  const rows: PreviewRow[] = results.map((x, i) => ({
    line: input.rows[i]!.line, name: x.name, status: x.status, error: x.error ?? null,
    warnings: x.status === "error" ? [] : [...rowWarnings(target, input.rows[i]!.row), ...(input.rows[i]!.extraWarnings ?? [])] as WarningCode[],
  }));
  const count = (s: PreviewRow["status"]) => rows.filter((r) => r.status === s).length;
  return {
    target, rows,
    summary: { total: rows.length, create: count("create"), update: count("update"), exists: count("exists"), error: count("error"), warnings: rows.reduce((n, r) => n + r.warnings.length, 0) },
    totals: (extra.totals as { debit: string; credit: string; difference: string } | undefined) ?? null,
  };
}

/**
 * The rows of a table that anything else points at, with the tables that point at each, found from the foreign keys themselves so a table added later
 * is covered too.
 */
async function referencedIds(tx: Tx, table: "accounts" | "items", ids: string[]) {
  const safe = ids.filter((i) => /^[0-9a-f-]{36}$/i.test(i));
  const used = new Map<string, Set<string>>();
  if (!safe.length) return used;
  const fks = await tx.execute<{ tbl: string; col: string }>(sql`
    select c.conrelid::regclass::text as tbl, a.attname as col from pg_constraint c join pg_attribute a on a.attrelid = c.conrelid and a.attnum = any(c.conkey)
    where c.contype = 'f' and c.confrelid = ${table}::regclass and cardinality(c.conkey) = 1`);
  const list = sql.raw(`'{${safe.join(",")}}'::uuid[]`);
  for (const fk of fks) {
    if (fk.tbl === table) continue;
    const rows = await tx.execute<{ id: string }>(sql`select distinct ${sql.identifier(fk.col)}::text as id from ${sql.raw(fk.tbl)} where ${sql.identifier(fk.col)} = any(${list})`);
    for (const r of rows) used.set(r.id, (used.get(r.id) ?? new Set<string>()).add(fk.tbl));
  }
  return used;
}

/** The tables the opening stock journal itself writes to. Stock history is kept for good (the stock book cannot be edited), so these are what an item can still be pointed at by after its opening stock is cancelled. */
const STOCK_BOOK_TABLES = new Set(["stock_journal_lines", "stock_ledger", "stock_lots", "bin_stock", "bin_stock_moves"]);

export async function commitImport(tx: Tx, actor: Actor, input: { target: string; rows: StudioRowIn[]; skipErrors?: boolean | undefined; fileName?: string | undefined; templateId?: string | undefined; allowUnbalanced?: boolean | undefined }) {
  const pre = await previewImport(tx, actor, { target: input.target, rows: input.rows });
  const target = pre.target;
  const errors = pre.rows.filter((r) => r.status === "error");
  if (errors.length && !input.skipErrors) throw conflict("fix_errors_first");
  const keep = pre.rows.map((r, i) => (r.status === "error" ? -1 : i)).filter((i) => i >= 0);
  if (!pre.rows.some((r) => r.status === "create" || r.status === "update")) throw badRequest("nothing_to_import");
  const company = await resolveCompany(tx);
  if (input.templateId) {
    const [tpl] = await tx.select({ id: tables.importTemplates.id }).from(tables.importTemplates).where(and(eq(tables.importTemplates.id, input.templateId), eq(tables.importTemplates.companyId, company.id)));
    if (!tpl) throw badRequest("unknown_template");
  }
  const todo = keep.map((i) => input.rows[i]!);
  const named = (status: PreviewRow["status"]) => keep.filter((i) => pre.rows[i]!.status === status).map((i) => String(input.rows[i]!.row.name ?? "").trim().toLowerCase());
  // What is needed to take the batch back is read before the import changes anything.
  const snapshot: Record<string, unknown> = {};
  if (target === "opening_balances") {
    const accts = await tx.select({ id: tables.accounts.id, name: tables.accounts.name, opening: tables.accounts.openingBalance }).from(tables.accounts).where(eq(tables.accounts.companyId, company.id));
    const want = new Set(named("update"));
    snapshot.accounts = accts.filter((a) => want.has(a.name.toLowerCase())).map((a) => ({ id: a.id, name: a.name, before: a.opening }));
  }
  const { extra } = await runImporter(tx, actor, target, todo, false, input.allowUnbalanced ?? false);
  if (target === "parties" || target === "items") {
    const want = named("create");
    if (target === "parties") snapshot.accountIds = (await tx.select({ id: tables.accounts.id, name: tables.accounts.name }).from(tables.accounts).where(eq(tables.accounts.companyId, company.id))).filter((a) => want.includes(a.name.toLowerCase())).map((a) => a.id);
    else snapshot.itemIds = (await tx.select({ id: tables.items.id, name: tables.items.name }).from(tables.items).where(eq(tables.items.companyId, company.id))).filter((a) => want.includes(a.name.toLowerCase())).map((a) => a.id);
  }
  if (extra.journalId) snapshot.journalId = extra.journalId;
  if (target === "opening_balances") {
    // The value written, so an undo can tell whether the ledger was changed again afterwards.
    const written = new Map(todo.map((r) => [String(r.row.name ?? "").trim().toLowerCase(), money(dec(String(r.row.debit ?? "0").replace(/[₹,\s]/g, "") || "0").minus(String(r.row.credit ?? "0").replace(/[₹,\s]/g, "") || "0"))]));
    snapshot.accounts = (snapshot.accounts as { id: string; name: string; before: string }[]).map((a) => ({ ...a, value: written.get(a.name.toLowerCase()) ?? null }));
  }
  const rejected = errors.map((e) => ({ row: e.line, name: e.name, error: e.error ?? "error", values: input.rows[pre.rows.indexOf(e)]!.row }));
  const [batch] = await tx.insert(tables.importBatches).values({
    tenantId: actor.tenantId, companyId: company.id, target, templateId: input.templateId ?? null, fileName: input.fileName?.slice(0, 200) ?? null, rowsTotal: pre.rows.length,
    createdCount: pre.summary.create, updatedCount: pre.summary.update, skippedCount: pre.summary.exists, rejectedCount: errors.length, warningsCount: pre.summary.warnings,
    rejected, snapshot, createdBy: actor.userId,
  }).returning();
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "create", entity: "import_batch", entityId: batch!.id, after: { target, created: pre.summary.create, updated: pre.summary.update, rejected: errors.length, file: input.fileName ?? null }, ip: actor.ip });
  return { id: batch!.id, target, summary: { ...pre.summary, rejected: errors.length }, totals: pre.totals };
}

const batchView = (b: typeof tables.importBatches.$inferSelect, by: string | null, latest: boolean) => ({
  id: b.id, target: b.target, fileName: b.fileName, status: b.status, rowsTotal: b.rowsTotal, created: b.createdCount, updated: b.updatedCount, skipped: b.skippedCount, rejected: b.rejectedCount,
  warnings: b.warningsCount, by, at: b.createdAt.toISOString(), undoneAt: b.undoneAt?.toISOString() ?? null, undoReason: b.undoReason, canUndo: b.status === "committed" && latest,
});

export async function listBatches(tx: Tx) {
  const company = await resolveCompany(tx);
  const rows = await tx.select({ b: tables.importBatches, by: tables.users.name }).from(tables.importBatches).leftJoin(tables.users, eq(tables.users.id, tables.importBatches.createdBy))
    .where(eq(tables.importBatches.companyId, company.id)).orderBy(desc(tables.importBatches.createdAt)).limit(100);
  const latest = new Map<string, string>();
  for (const { b } of rows) if (b.status === "committed" && !latest.has(b.target)) latest.set(b.target, b.id);
  return rows.map(({ b, by }) => batchView(b, by, latest.get(b.target) === b.id));
}

async function loadBatch(tx: Tx, id: string) {
  const [b] = await tx.select().from(tables.importBatches).where(eq(tables.importBatches.id, id)).for("update");
  if (!b) throw notFound();
  return b;
}

/** Which kind of import a batch was, for the route to check the right to undo it. */
export async function batchTarget(tx: Tx, id: string) {
  const [b] = await tx.select({ target: tables.importBatches.target }).from(tables.importBatches).where(eq(tables.importBatches.id, id));
  if (!b) throw notFound();
  return b.target as ImportTarget;
}

export async function rejectedRowsCsv(tx: Tx, id: string) {
  const [b] = await tx.select().from(tables.importBatches).where(eq(tables.importBatches.id, id));
  if (!b) throw notFound();
  return { name: `import-rejected-${b.target}`, csv: toCsv(rejectedCsvRows(b.rejected)) };
}

/**
 * Takes the latest batch of its kind back, when that is safe: parties and items go only if nothing refers to them any more, opening balances go back to what
 * they were only if nobody changed them since, and opening stock is a journal cancelled as one. Items that came with opening stock have that journal cancelled
 * too; the stock book keeps its history, so those items are archived and renamed (and freed of their code and barcode) rather than deleted, as long as nothing
 * but that journal ever moved them. Anything else is refused with the reason, and nothing is changed.
 */
export async function undoBatch(tx: Tx, actor: Actor, id: string, reason: string) {
  if (!reason.trim()) throw badRequest("reason_required");
  const b = await loadBatch(tx, id);
  if (b.status !== "committed") throw conflict("already_undone");
  // Taking an import back rewrites the opening position (balances, stock, the parties that carried them), so it follows the same freeze as making one.
  await assertOpeningOpen(tx, b.companyId);
  const [latest] = await tx.select({ id: tables.importBatches.id }).from(tables.importBatches)
    .where(and(eq(tables.importBatches.companyId, b.companyId), eq(tables.importBatches.target, b.target), eq(tables.importBatches.status, "committed"))).orderBy(desc(tables.importBatches.createdAt)).limit(1);
  if (latest?.id !== b.id) throw conflict("not_latest_batch");
  const snap = b.snapshot as { accountIds?: string[]; itemIds?: string[]; journalId?: string; accounts?: { id: string; before: string; value: string | null }[] };
  const outcome = { removed: 0, archived: 0 };
  if (b.target === "parties") {
    const ids = snap.accountIds ?? [];
    if ((await referencedIds(tx, "accounts", ids)).size) throw conflict("undo_not_safe");
    if (ids.length) await tx.delete(tables.accounts).where(and(eq(tables.accounts.companyId, b.companyId), inArray(tables.accounts.id, ids)));
    outcome.removed = ids.length;
  } else if (b.target === "items") {
    const ids = snap.itemIds ?? [];
    if (snap.journalId) await cancelStockJournal(tx, actor, snap.journalId, `Import undone: ${reason.trim()}`);
    const refs = await referencedIds(tx, "items", ids);
    const keep: string[] = [];
    for (const [itemId, from] of refs) {
      // Only the opening stock journal may have touched the item; any other document or movement means it is in use.
      if (!snap.journalId || [...from].some((t) => !STOCK_BOOK_TABLES.has(t))) throw conflict("undo_not_safe");
      keep.push(itemId);
    }
    if (keep.length) {
      const [other] = await tx.execute<{ n: number }>(sql`select count(*)::int as n from stock_ledger where item_id = any(${sql.raw(`'{${keep.join(",")}}'::uuid[]`)}) and not (source_type = 'stock_journal' and source_id = ${snap.journalId}::uuid)`);
      if (other && other.n > 0) throw conflict("undo_not_safe");
      // Archived, and renamed so the same names can be imported again; the code and barcode are freed for the same reason.
      await tx.execute(sql`update items set archived = true, sku = null, barcode = null, short_code = null, name = left(name, 60) || ' (import undone ' || ${new Date().toISOString().slice(0, 10)} || ' ' || left(id::text, 4) || ')' where id = any(${sql.raw(`'{${keep.join(",")}}'::uuid[]`)})`);
    }
    const gone = ids.filter((i) => !refs.has(i));
    if (gone.length) await tx.delete(tables.items).where(and(eq(tables.items.companyId, b.companyId), inArray(tables.items.id, gone)));
    outcome.removed = gone.length; outcome.archived = keep.length;
  } else if (b.target === "opening_balances") {
    const list = snap.accounts ?? [];
    const now = list.length ? await tx.select({ id: tables.accounts.id, opening: tables.accounts.openingBalance }).from(tables.accounts).where(inArray(tables.accounts.id, list.map((a) => a.id))) : [];
    if (list.some((a) => { const cur = now.find((n) => n.id === a.id); return !cur || a.value === null || !dec(cur.opening).eq(a.value); })) throw conflict("changed_since_import");
    for (const a of list) await tx.update(tables.accounts).set({ openingBalance: a.before }).where(eq(tables.accounts.id, a.id));
  } else {
    if (!snap.journalId) throw conflict("undo_not_safe");
    await cancelStockJournal(tx, actor, snap.journalId, `Import undone: ${reason.trim()}`);
  }
  await tx.update(tables.importBatches).set({ status: "undone", undoneBy: actor.userId, undoneAt: new Date(), undoReason: reason.trim().slice(0, 300) }).where(eq(tables.importBatches.id, id));
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "import_batch", entityId: id, before: { status: "committed" }, after: { status: "undone", reason: reason.trim(), ...outcome }, ip: actor.ip });
  return outcome;
}

// ---- Saved mappings -----------------------------------------------------------------------------------------------------

export async function listImportTemplates(tx: Tx, target?: string) {
  const company = await resolveCompany(tx);
  if (target && !isTarget(target)) throw badRequest("invalid_target");
  const rows = await tx.select().from(tables.importTemplates).where(and(eq(tables.importTemplates.companyId, company.id), ...(target ? [eq(tables.importTemplates.target, target)] : []))).orderBy(asc(tables.importTemplates.name));
  return rows.map((t) => ({ id: t.id, name: t.name, target: t.target, source: t.source as ImportSource, mapping: t.mapping, defaultType: t.defaultType }));
}

/** Saves a mapping under a name; saving the same name again for the same kind of import replaces the earlier one. */
export async function saveImportTemplate(tx: Tx, actor: Actor, input: { name: string; target: string; source: string; mapping: Record<string, string>; defaultType?: string | null | undefined }) {
  if (!isTarget(input.target)) throw badRequest("invalid_target");
  if (!(IMPORT_SOURCES as readonly string[]).includes(input.source)) throw badRequest("invalid_source");
  const name = input.name.trim();
  if (!name) throw badRequest("name_required");
  const company = await resolveCompany(tx);
  const [row] = await tx.insert(tables.importTemplates).values({
    tenantId: actor.tenantId, companyId: company.id, name, target: input.target, source: input.source, mapping: input.mapping, defaultType: input.defaultType ?? null, createdBy: actor.userId,
  }).onConflictDoUpdate({ target: [tables.importTemplates.companyId, tables.importTemplates.target, tables.importTemplates.name], set: { source: input.source, mapping: input.mapping, defaultType: input.defaultType ?? null } }).returning();
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "import_template", entityId: row!.id, after: { name, target: input.target }, ip: actor.ip });
  return { id: row!.id };
}

export async function deleteImportTemplate(tx: Tx, actor: Actor, id: string) {
  const [t] = await tx.select().from(tables.importTemplates).where(eq(tables.importTemplates.id, id));
  if (!t) throw notFound();
  await tx.delete(tables.importTemplates).where(eq(tables.importTemplates.id, id));
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "delete", entity: "import_template", entityId: id, before: { name: t.name, target: t.target }, ip: actor.ip });
}
