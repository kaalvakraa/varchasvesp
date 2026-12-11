import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { sql } from "drizzle-orm";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { applyOnlineMigrations } from "../../../packages/db/src/online-migrations.js";
import { testApp } from "./helpers.js";

// DEV-011: an online step builds an index without the migrator's transaction (CONCURRENTLY), once, and recovers from
// a build that failed half way (an INVALID index that IF NOT EXISTS would otherwise skip for ever).
let t: Awaited<ReturnType<typeof testApp>>;
let folder: string;
const tag = `zz_online_${Date.now()}`;
const file = `9999_${tag}.sql`;
const indexValid = async () => (await t.ownerDb.db.execute<{ valid: boolean }>(sql`select i.indisvalid as valid from pg_class c join pg_index i on i.indexrelid = c.oid where c.relname = ${`${tag}_idx`}`))[0]?.valid;

beforeAll(async () => {
  t = await testApp();
  folder = mkdtempSync(join(tmpdir(), "online-"));
  await t.ownerDb.db.execute(sql.raw(`create table ${tag} (id int, n int)`));
  writeFileSync(join(folder, file), `-- a test step\nCREATE INDEX CONCURRENTLY IF NOT EXISTS "${tag}_idx" ON "${tag}" ("n");\n`);
});
afterAll(async () => {
  await t.ownerDb.db.execute(sql.raw(`drop table if exists ${tag}`));
  await t.ownerDb.db.execute(sql`delete from varchasv_online_migrations where name = ${file}`);
  rmSync(folder, { recursive: true, force: true });
  await t.close();
});

describe("online migration steps", () => {
  it("builds the index outside a transaction and records the step once", async () => {
    expect(await applyOnlineMigrations(t.ownerDb.db, folder)).toEqual([file]);
    expect(await indexValid()).toBe(true);
    expect(await applyOnlineMigrations(t.ownerDb.db, folder)).toEqual([]);
  });

  it("replaces an index left INVALID by a failed build instead of skipping it", async () => {
    await t.ownerDb.db.execute(sql`update pg_index set indisvalid = false where indexrelid = ${`${tag}_idx`}::regclass`);
    expect(await indexValid()).toBe(false);
    await t.ownerDb.db.execute(sql`delete from varchasv_online_migrations where name = ${file}`);
    expect(await applyOnlineMigrations(t.ownerDb.db, folder)).toEqual([file]);
    expect(await indexValid()).toBe(true);
  });

  it("does nothing when there is no online folder", async () => {
    expect(await applyOnlineMigrations(t.ownerDb.db, join(folder, "missing"))).toEqual([]);
  });
});
