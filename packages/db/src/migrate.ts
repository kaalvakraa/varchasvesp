import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { sql } from "drizzle-orm";
import { migrate } from "drizzle-orm/postgres-js/migrator";
import { createDb } from "./index.js";
import { applyOnlineMigrations } from "./online-migrations.js";

// Migrations run as the database owner; the app itself connects as varchasv_app (RLS enforced). There is no default: a
// compiled-in owner credential would be known to anyone who can read this file, and that role bypasses row-level security.
const url = process.env.DATABASE_OWNER_URL;
if (!url) throw new Error("DATABASE_OWNER_URL is required: migrations run as the database owner (see .env.example).");
const folder = fileURLToPath(new URL("../migrations", import.meta.url));
const { db, close } = createDb(url, { max: 1 });

// DEV-010: before anything runs, every pending migration that throws data away (scripts/lint-migrations.mjs says which
// statements count) needs a way back: its down migration in migrations/down/, or a backup snapshot taken just before,
// named in MIGRATION_BACKUP_SNAPSHOT (a file name, a snapshot id: whatever finds it again). Otherwise nothing is run.
type Lint = {
  BASELINE: number;
  pendingMigrations: (journal: unknown, lastAppliedWhen: string | null) => { idx: number; tag: string }[];
  hasDownMigration: (folder: string, file: string) => boolean;
  destructiveGate: (pending: { tag: string; sql: string; hasDown: boolean }[], backupSnapshot: string | undefined) => { ok: boolean; byDown: string[]; byBackup: string[]; uncovered: string[] };
};
const lint = (await import(new URL("../scripts/lint-migrations.mjs", import.meta.url).href)) as Lint;
const [applied] = await db.execute<{ last: string | null }>(sql`
  select case when to_regclass('drizzle.__drizzle_migrations') is null then null
    else (select max(created_at)::text from drizzle.__drizzle_migrations) end as last`).catch(() => [{ last: null }]);
const journal = JSON.parse(readFileSync(`${folder}/meta/_journal.json`, "utf8"));
const pending = lint.pendingMigrations(journal, applied?.last ?? null)
  .filter((e) => e.idx > lint.BASELINE && existsSync(`${folder}/${e.tag}.sql`))
  .map((e) => ({ tag: e.tag, sql: readFileSync(`${folder}/${e.tag}.sql`, "utf8"), hasDown: lint.hasDownMigration(folder, `${e.tag}.sql`) }));
const gate = lint.destructiveGate(pending, process.env.MIGRATION_BACKUP_SNAPSHOT);
if (!gate.ok) {
  await close();
  throw new Error(`Refusing to run destructive migrations without a way back: ${gate.uncovered.join(", ")}. Take a backup and name it in MIGRATION_BACKUP_SNAPSHOT, or add migrations/down/<file>.`);
}
if (gate.byBackup.length) console.log(`destructive migrations covered by the backup snapshot named in MIGRATION_BACKUP_SNAPSHOT: ${gate.byBackup.join(", ")}`);

await migrate(db, { migrationsFolder: folder });
// DEV-011: steps that cannot run in the migrator's transaction (CREATE INDEX CONCURRENTLY, VALIDATE CONSTRAINT).
const online = await applyOnlineMigrations(db, fileURLToPath(new URL("../migrations/online", import.meta.url)));
await close();
console.log(online.length ? `migrations applied; online steps: ${online.join(", ")}` : "migrations applied");
