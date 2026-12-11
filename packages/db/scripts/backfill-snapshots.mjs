#!/usr/bin/env node
// DEV-013 (owner decision, 8 Dec 2026): every migration in meta/_journal.json should have its drizzle snapshot
// (meta/NNNN_snapshot.json), the schema as it stood right after that migration. drizzle-kit generate diffs the schema
// against the newest snapshot, so a missing or stale one can make the next generated migration recreate or drop things.
//
// Where the source data exists, the missing snapshot is rebuilt from it:
//   - a migration committed to git together with the schema it produced (the commit that added the .sql file has that
//     migration as the last entry of its journal): the snapshot is generated from packages/db/src at that commit;
//   - the last migration in the journal: generated from the schema in the working tree.
// Everything else is marked legacy in meta/_legacy.json, with the reason (its schema state was never recorded, for
// example because it was committed together with later migrations). The id/prevId chain of the snapshots links each
// snapshot to the one before it; a legacy entry is skipped by the chain, and an existing snapshot whose predecessor is
// now filled in is relinked to it (only its prevId changes).
//
// Safe to run any number of times, on any checkout: it reads git (log, show, ls-tree; it never writes to git), writes
// only meta/*_snapshot.json files that do not exist yet, the prevId of an existing snapshot when a gap before it is
// filled, and meta/_legacy.json. It touches no database. drizzle-kit ignores meta files whose names start with "_".
//
//   node packages/db/scripts/backfill-snapshots.mjs            write
//   node packages/db/scripts/backfill-snapshots.mjs --dry-run  only print the plan
//   node packages/db/scripts/backfill-snapshots.mjs --meta <dir>   work on a copy of the meta folder
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
export const PKG = resolve(here, "..");
export const ROOT = resolve(PKG, "../..");
const SRC = "packages/db/src";
const MIGRATIONS = "packages/db/migrations";

export const snapshotName = (idx) => `${String(idx).padStart(4, "0")}_snapshot.json`;

/**
 * Decides, for every journal entry without a snapshot, where its schema can come from. Pure: `addedIn(tag)` gives the
 * commit that added migrations/<tag>.sql (or null), `lastTagAt(commit)` the last journal entry at that commit.
 */
export function planBackfill(entries, hasSnapshot, addedIn, lastTagAt) {
  const last = entries[entries.length - 1];
  const plan = [];
  for (const e of entries) {
    if (hasSnapshot(e.idx)) continue;
    if (e === last) { plan.push({ idx: e.idx, tag: e.tag, source: "worktree" }); continue; }
    const commit = addedIn(e.tag);
    if (!commit) { plan.push({ idx: e.idx, tag: e.tag, legacy: "not committed to git, and not the newest migration: the schema right after it was never recorded" }); continue; }
    const lastThere = lastTagAt(commit);
    if (lastThere === e.tag) plan.push({ idx: e.idx, tag: e.tag, source: commit });
    else plan.push({ idx: e.idx, tag: e.tag, legacy: `committed (${commit.slice(0, 10)}) together with later migrations (up to ${lastThere ?? "unknown"}), so the schema right after it was never recorded` });
  }
  return plan;
}

const git = (args) => execFileSync("git", args, { cwd: ROOT, encoding: "utf8", maxBuffer: 256 * 1024 * 1024 });

export function gitAddedIn(tag) {
  const out = git(["log", "--diff-filter=A", "--format=%H", "--", `${MIGRATIONS}/${tag}.sql`]).trim().split("\n").filter(Boolean);
  return out.length ? out[out.length - 1] : null;
}

export function gitLastTagAt(commit) {
  try {
    const j = JSON.parse(git(["show", `${commit}:${MIGRATIONS}/meta/_journal.json`]));
    return j.entries.at(-1)?.tag ?? null;
  } catch { return null; }
}

/** The module namespace of packages/db/src/schema.ts at a commit (or in the working tree), loaded with tsx. */
let tsxOn = false;
async function importTs(file) {
  // tsx registered once for the process (its scoped tsImport cannot follow the schema files' circular imports).
  if (!tsxOn) { (await import("tsx/esm/api")).register(); tsxOn = true; }
  return import(pathToFileURL(file).href);
}

/** Where a commit's schema files are put to be loaded: inside the package, so drizzle-orm resolves to the installed copy
 * (not under node_modules, where Node refuses to load TypeScript). Removed after every run. */
export const CACHE = join(PKG, ".snapshot-backfill");

export async function loadSchema(source, cacheRoot = CACHE) {
  if (source === "worktree") return importTs(join(PKG, "src", "schema.ts"));
  // Under the repository's node_modules, so drizzle-orm resolves to the installed copy.
  const dir = join(cacheRoot, source);
  if (!existsSync(join(dir, "schema.ts"))) {
    for (const f of git(["ls-tree", "-r", "--name-only", source, "--", SRC]).trim().split("\n").filter((x) => x.endsWith(".ts"))) {
      const to = join(dir, relative(SRC, f));
      mkdirSync(dirname(to), { recursive: true });
      writeFileSync(to, git(["show", `${source}:${f}`]));
    }
  }
  return importTs(join(dir, "schema.ts"));
}

export async function snapshotOf(source, prevId) {
  const { generateDrizzleJson } = await import("drizzle-kit/api");
  // id and prevId first, as drizzle-kit generate writes them.
  const { id, prevId: prev, ...rest } = generateDrizzleJson(await loadSchema(source), prevId);
  return { id, prevId: prev, ...rest };
}

export async function backfill({ meta = join(PKG, "migrations", "meta"), dryRun = false, log = console.log, generate = snapshotOf, addedIn = gitAddedIn, lastTagAt = gitLastTagAt } = {}) {
  const journal = JSON.parse(readFileSync(join(meta, "_journal.json"), "utf8"));
  const entries = journal.entries;
  const read = (idx) => (existsSync(join(meta, snapshotName(idx))) ? JSON.parse(readFileSync(join(meta, snapshotName(idx)), "utf8")) : null);
  const plan = planBackfill(entries, (idx) => existsSync(join(meta, snapshotName(idx))), addedIn, lastTagAt);
  const byIdx = new Map(plan.map((p) => [p.idx, p]));
  const written = [], relinked = [], legacy = [];
  let prevId = "00000000-0000-0000-0000-000000000000";
  // The predecessor the first snapshot filled in since the last existing one was linked to: an existing snapshot that
  // still points there is relinked to the newest filled-in one, so no two snapshots claim the same predecessor.
  let filledFrom = null;
  for (const e of entries) {
    const p = byIdx.get(e.idx);
    if (!p) {
      const s = read(e.idx);
      if (!s) continue;
      if (filledFrom !== null && s.prevId === filledFrom) {
        s.prevId = prevId;
        relinked.push(e.idx);
        if (!dryRun) writeFileSync(join(meta, snapshotName(e.idx)), `${JSON.stringify(s, null, 2)}\n`);
      }
      prevId = s.id;
      filledFrom = null;
      continue;
    }
    if (p.legacy) { legacy.push({ idx: p.idx, tag: p.tag, reason: p.legacy }); continue; }
    try {
      const snap = dryRun ? { id: `dry-run-${p.idx}`, prevId } : await generate(p.source, prevId);
      if (!dryRun) writeFileSync(join(meta, snapshotName(p.idx)), `${JSON.stringify(snap, null, 2)}\n`);
      written.push({ idx: p.idx, tag: p.tag, from: p.source === "worktree" ? "working tree" : p.source.slice(0, 10) });
      if (filledFrom === null) filledFrom = prevId;
      prevId = snap.id;
    } catch (err) {
      legacy.push({ idx: p.idx, tag: p.tag, reason: `schema at ${p.source === "worktree" ? "the working tree" : p.source.slice(0, 10)} did not load: ${String(err?.message ?? err).slice(0, 160)}` });
    }
  }
  const manifest = {
    note: "DEV-013: journal entries with no drizzle snapshot because the schema right after them was never recorded. Written by scripts/backfill-snapshots.mjs; the snapshot chain (id/prevId) skips them.",
    entries: legacy.sort((a, b) => a.idx - b.idx),
  };
  if (!dryRun) writeFileSync(join(meta, "_legacy.json"), `${JSON.stringify(manifest, null, 2)}\n`);
  log(`snapshots written: ${written.length}${written.length ? ` (${written.map((w) => `${w.idx} from ${w.from}`).join(", ")})` : ""}`);
  if (relinked.length) log(`relinked to a filled-in predecessor: ${relinked.join(", ")}`);
  log(`marked legacy: ${legacy.length}${legacy.length ? ` (${legacy.map((l) => l.idx).join(", ")})` : ""}`);
  return { written, relinked, legacy };
}

/** Every journal entry has a snapshot or is listed in _legacy.json; prevIds are unique (drizzle-kit check). */
export function coverage(meta = join(PKG, "migrations", "meta")) {
  const journal = JSON.parse(readFileSync(join(meta, "_journal.json"), "utf8"));
  const legacyFile = join(meta, "_legacy.json");
  const legacy = new Set(existsSync(legacyFile) ? JSON.parse(readFileSync(legacyFile, "utf8")).entries.map((e) => e.idx) : []);
  const uncovered = journal.entries.filter((e) => !existsSync(join(meta, snapshotName(e.idx))) && !legacy.has(e.idx)).map((e) => e.idx);
  const seen = new Map(), collisions = [];
  for (const e of journal.entries) {
    if (!existsSync(join(meta, snapshotName(e.idx)))) continue;
    const s = JSON.parse(readFileSync(join(meta, snapshotName(e.idx)), "utf8"));
    if (seen.has(s.prevId)) collisions.push([seen.get(s.prevId), e.idx]);
    else seen.set(s.prevId, e.idx);
  }
  return { uncovered, collisions };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  const metaArg = args.indexOf("--meta");
  try {
    await backfill({ dryRun: args.includes("--dry-run"), ...(metaArg >= 0 ? { meta: resolve(args[metaArg + 1]) } : {}) });
  } finally {
    rmSync(CACHE, { recursive: true, force: true });
  }
}
