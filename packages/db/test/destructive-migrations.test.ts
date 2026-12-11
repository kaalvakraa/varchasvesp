import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
// @ts-expect-error a plain Node script without type declarations
import { destructiveStatements, destructiveGate, lintFolder, pendingMigrations } from "../scripts/lint-migrations.mjs";

// DEV-010: a migration that throws data away (a dropped table or column, a truncate, a delete of every row, a column
// type change) may only run when there is a way back: a down migration that restores the shape, or a backup snapshot
// taken just before, named when the migrations are run.
describe("destructive migrations", () => {
  it("finds every kind of destructive statement, and nothing else", () => {
    expect(destructiveStatements(`DROP TABLE "kots", "pos_orders" CASCADE;`)).toHaveLength(1);
    expect(destructiveStatements(`ALTER TABLE "pos_bills" DROP COLUMN "header_discount";`)).toHaveLength(1);
    expect(destructiveStatements(`ALTER TABLE pos_bills DROP IF EXISTS header_discount;`)).toHaveLength(1);
    expect(destructiveStatements(`TRUNCATE sync_changes;`)).toHaveLength(1);
    expect(destructiveStatements(`DELETE FROM "items";`)).toHaveLength(1);
    expect(destructiveStatements(`ALTER TABLE "items" ALTER COLUMN "rate" TYPE numeric(14,2);`)).toHaveLength(1);
    expect(destructiveStatements(`ALTER TABLE "items" ALTER COLUMN "rate" SET DATA TYPE numeric(14,2);`)).toHaveLength(1);

    expect(destructiveStatements(`DELETE FROM "items" WHERE "archived";`)).toEqual([]);
    expect(destructiveStatements(`ALTER TABLE "items" DROP CONSTRAINT "x";`)).toEqual([]);
    expect(destructiveStatements(`ALTER TABLE "items" ALTER COLUMN "rate" DROP DEFAULT;`)).toEqual([]);
    expect(destructiveStatements(`ALTER TABLE "items" ALTER COLUMN "rate" DROP NOT NULL;`)).toEqual([]);
    expect(destructiveStatements(`DROP INDEX IF EXISTS "x"; DROP FUNCTION f(); DROP TRIGGER t ON items; DROP POLICY p ON items;`)).toEqual([]);
    expect(destructiveStatements(`-- DROP TABLE "items";\nALTER TABLE "items" ADD COLUMN "x" int;`)).toEqual([]);
  });

  const folder = (files: Record<string, string>) => {
    const dir = mkdtempSync(join(tmpdir(), "mig-"));
    for (const [name, body] of Object.entries(files)) {
      mkdirSync(join(dir, name, ".."), { recursive: true });
      writeFileSync(join(dir, name), body);
    }
    return dir;
  };

  it("lint: a new destructive migration needs a down migration or must say it needs a backup", () => {
    const bare = folder({ "0300_drop_old.sql": `DROP TABLE "old_things";` });
    expect(lintFolder(bare).join("\n")).toMatch(/0300_drop_old\.sql: destructive/);

    const withDown = folder({ "0300_drop_old.sql": `DROP TABLE "old_things";`, "down/0300_drop_old.sql": `CREATE TABLE "old_things" ("id" uuid);` });
    expect(lintFolder(withDown)).toEqual([]);

    const declared = folder({ "0300_drop_old.sql": `-- destructive: requires backup snapshot\nDROP TABLE "old_things";` });
    expect(lintFolder(declared)).toEqual([]);

    // An empty down file is no way back.
    const emptyDown = folder({ "0300_drop_old.sql": `DROP TABLE "old_things";`, "down/0300_drop_old.sql": `-- nothing\n` });
    expect(lintFolder(emptyDown)).toHaveLength(1);

    // Migrations up to the baseline have run everywhere already and are not re-judged.
    expect(lintFolder(folder({ "0040_remove_food_features.sql": `DROP TABLE "kots";` }))).toEqual([]);
  });

  it("run time: a pending destructive migration without a down migration needs a backup snapshot named", () => {
    const pending = [
      { tag: "0300_drop_old", sql: `DROP TABLE "old_things";`, hasDown: false },
      { tag: "0301_add_col", sql: `ALTER TABLE "x" ADD COLUMN "y" int;`, hasDown: false },
      { tag: "0302_retype", sql: `ALTER TABLE "x" ALTER COLUMN "y" TYPE bigint;`, hasDown: true },
    ];
    const refused = destructiveGate(pending, undefined);
    expect(refused.ok).toBe(false);
    expect(refused.uncovered).toEqual(["0300_drop_old"]);
    expect(destructiveGate(pending, "   ").ok).toBe(false);

    const covered = destructiveGate(pending, "pg_dump varchasv-2026-12-08T0200.dump");
    expect(covered).toMatchObject({ ok: true, uncovered: [], byBackup: ["0300_drop_old"], byDown: ["0302_retype"] });

    expect(destructiveGate(pending.slice(1), undefined)).toMatchObject({ ok: true, byDown: ["0302_retype"] });
  });

  it("works out which journal entries have not run yet", () => {
    const journal = { entries: [{ idx: 1, tag: "0001_a", when: 100 }, { idx: 2, tag: "0002_b", when: 200 }, { idx: 3, tag: "0003_c", when: 300 }] };
    expect(pendingMigrations(journal, 200).map((e: { tag: string }) => e.tag)).toEqual(["0003_c"]);
    expect(pendingMigrations(journal, null).map((e: { tag: string }) => e.tag)).toEqual(["0001_a", "0002_b", "0003_c"]);
  });
});
