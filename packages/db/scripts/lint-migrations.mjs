#!/usr/bin/env node
// DEV-011. Migrations run inside one transaction (drizzle's migrator), so a plain CREATE INDEX blocks writes to its
// table for the whole build, and an ADD CONSTRAINT ... CHECK scans the table under that lock. From migration 0212 on:
//
//  - an index on a table that already exists goes in migrations/online/ as CREATE INDEX CONCURRENTLY IF NOT EXISTS
//    (online steps run after the migrations, outside any transaction: see src/online-migrations.ts);
//  - a CHECK on a table that already exists is added NOT VALID, and validated in an online step
//    (ALTER TABLE ... VALIDATE CONSTRAINT takes only a light lock).
//
// A table created in the same migration is empty, so its indexes and checks need neither. Migrations up to the
// baseline are left as they are: they have already run everywhere.
//
// DEV-010 (below, `destructiveStatements`): a new migration that throws data away needs a down migration or a backup.
//
// Usage: node packages/db/scripts/lint-migrations.mjs   (exit 1 and a list of problems, or "migrations ok")
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

export const BASELINE = 211;

const strip = (sql) => sql.replace(/--[^\n]*/g, "").replace(/\/\*[\s\S]*?\*\//g, "");
const statements = (sql) => strip(sql).split(/;|-->\s*statement-breakpoint/).map((s) => s.replace(/\s+/g, " ").trim()).filter(Boolean);
const name = (raw) => raw.replace(/"/g, "").replace(/^public\./i, "").toLowerCase();

/** Problems in one ordinary (transactional) migration. */
export function lintTransactional(sql) {
  const list = statements(sql);
  const created = new Set(list.map((s) => /^create table (?:if not exists )?("?[\w.]+"?)/i.exec(s)?.[1]).filter(Boolean).map(name));
  const problems = [];
  for (const s of list) {
    const index = /^create (?:unique )?index (concurrently )?.*? on (?:only )?("?[\w.]+"?)/i.exec(s);
    if (index && !created.has(name(index[2]))) problems.push(`index on existing table ${name(index[2])}: put it in migrations/online/ as CREATE INDEX CONCURRENTLY IF NOT EXISTS`);
    const check = /^alter table (?:only )?(?:if exists )?("?[\w.]+"?) .*\badd constraint "?\w+"? check\b/i.exec(s);
    if (check && !created.has(name(check[1])) && !/\bnot valid\s*$/i.test(s)) problems.push(`CHECK on existing table ${name(check[1])} without NOT VALID: add it NOT VALID and VALIDATE it in an online step`);
  }
  return problems;
}

/** Problems in one online step: only statements that are safe outside a transaction and safe to run again. */
export function lintOnline(sql) {
  const allowed = [
    /^create (?:unique )?index concurrently if not exists /i,
    /^drop index concurrently if exists /i,
    /^alter table (?:only )?"?[\w.]+"? validate constraint "?\w+"?$/i,
  ];
  return statements(sql).filter((s) => !allowed.some((re) => re.test(s))).map((s) => `not allowed in an online step (use CREATE INDEX CONCURRENTLY IF NOT EXISTS, DROP INDEX CONCURRENTLY IF EXISTS or VALIDATE CONSTRAINT): ${s.slice(0, 80)}`);
}

// DEV-010. A statement that throws data away: a dropped table or column, a truncate, a delete of every row, a column type
// change (which rewrites, and can narrow, every value). Such a migration may only run when there is a way back:
//  - a down migration, migrations/down/<same file name>, that puts the shape back; or
//  - a backup snapshot taken just before, named in MIGRATION_BACKUP_SNAPSHOT when the migrations are run (src/migrate.ts
//    refuses to start otherwise). A file that relies on this says so with the comment `-- destructive: requires backup snapshot`.
const DESTRUCTIVE = [
  /^drop table\b/i,
  /^alter table\b.*\bdrop column\b/i,
  /^alter table (?:only )?(?:if exists )?"?[\w.]+"? drop (?!column\b|constraint\b|default\b|not null\b|identity\b|expression\b)/i,
  /^truncate\b/i,
  /^alter table\b.*\balter (?:column )?"?\w+"? (?:set data )?type\b/i,
];
export function destructiveStatements(sql) {
  return statements(sql).filter((s) => DESTRUCTIVE.some((re) => re.test(s)) || (/^delete from\b/i.test(s) && !/\bwhere\b/i.test(s)));
}
const BACKUP_DECLARED = /^--\s*destructive:\s*requires backup snapshot\b/im;
/** The down migration for a migration file, if there is a usable one (not empty once comments are taken out). */
export function hasDownMigration(folder, file) {
  const down = join(folder, "down", file);
  return existsSync(down) && statements(readFileSync(down, "utf8")).length > 0;
}

/**
 * Run-time gate: of the migrations about to run, every destructive one needs its down migration or the backup snapshot
 * named for this run. `pending` is [{ tag, sql, hasDown }].
 */
export function destructiveGate(pending, backupSnapshot) {
  const named = typeof backupSnapshot === "string" && backupSnapshot.trim() !== "";
  const byDown = [], byBackup = [], uncovered = [];
  for (const m of pending) {
    if (!destructiveStatements(m.sql).length) continue;
    if (m.hasDown) byDown.push(m.tag);
    else if (named) byBackup.push(m.tag);
    else uncovered.push(m.tag);
  }
  return { ok: uncovered.length === 0, byDown, byBackup, uncovered };
}

/** Journal entries the database has not run: drizzle's migrator applies those created after the newest one it has recorded. */
export function pendingMigrations(journal, lastAppliedWhen) {
  return journal.entries.filter((e) => lastAppliedWhen === null || lastAppliedWhen === undefined || Number(e.when) > Number(lastAppliedWhen));
}

export function lintFolder(folder) {
  const problems = [];
  for (const f of readdirSync(folder).filter((n) => /^\d{4}_.*\.sql$/.test(n)).sort()) {
    if (Number(f.slice(0, 4)) <= BASELINE) continue;
    const sql = readFileSync(join(folder, f), "utf8");
    for (const p of lintTransactional(sql)) problems.push(`${f}: ${p}`);
    const lost = destructiveStatements(sql);
    if (lost.length && !hasDownMigration(folder, f) && !BACKUP_DECLARED.test(sql))
      problems.push(`${f}: destructive (${lost[0].slice(0, 60)}): add migrations/down/${f}, or the comment "-- destructive: requires backup snapshot" (then MIGRATION_BACKUP_SNAPSHOT must name the backup when it runs)`);
  }
  const online = join(folder, "online");
  if (existsSync(online)) for (const f of readdirSync(online).filter((n) => n.endsWith(".sql")).sort()) {
    for (const p of lintOnline(readFileSync(join(online, f), "utf8"))) problems.push(`online/${f}: ${p}`);
  }
  return problems;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const problems = lintFolder(join(dirname(fileURLToPath(import.meta.url)), "..", "migrations"));
  for (const p of problems) console.error(p);
  if (problems.length) process.exit(1);
  console.log("migrations ok");
}
