import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { sql } from "drizzle-orm";
import type { PostgresJsDatabase } from "drizzle-orm/postgres-js";

/**
 * DEV-011: online steps. drizzle's migrator runs every pending migration inside one transaction, where
 * CREATE INDEX CONCURRENTLY is not allowed. Files in migrations/online/ run after it, outside any transaction, one
 * statement at a time (split at `--> statement-breakpoint`), in name order, each file once (recorded in
 * varchasv_online_migrations). scripts/lint-migrations.mjs holds them to statements that are safe to run again.
 *
 * A concurrent index build that fails leaves an INVALID index behind, which IF NOT EXISTS would then skip for good.
 * So before each build an invalid index of that name is dropped (concurrently) and the build is run afresh.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function applyOnlineMigrations(db: PostgresJsDatabase<any>, folder: string): Promise<string[]> {
  if (!existsSync(folder)) return [];
  const files = readdirSync(folder).filter((f) => f.endsWith(".sql")).sort();
  if (!files.length) return [];
  await db.execute(sql`create table if not exists varchasv_online_migrations (name text primary key, applied_at timestamptz not null default now())`);
  const done = new Set((await db.execute<{ name: string }>(sql`select name from varchasv_online_migrations`)).map((r) => r.name));
  const applied: string[] = [];
  for (const f of files) {
    if (done.has(f)) continue;
    const steps = readFileSync(join(folder, f), "utf8").split("--> statement-breakpoint")
      .filter((s) => s.replace(/--[^\n]*/g, "").trim());
    for (const step of steps) {
      const index = /create\s+(?:unique\s+)?index\s+concurrently\s+if\s+not\s+exists\s+"?([a-z0-9_]+)"?/i.exec(step)?.[1];
      if (index) {
        const [invalid] = await db.execute(sql`select 1 from pg_class c join pg_index i on i.indexrelid = c.oid where c.relname = ${index} and not i.indisvalid`);
        if (invalid) await db.execute(sql.raw(`drop index concurrently if exists "${index}"`));
      }
      await db.execute(sql.raw(step));
    }
    await db.execute(sql`insert into varchasv_online_migrations (name) values (${f})`);
    applied.push(f);
  }
  return applied;
}
