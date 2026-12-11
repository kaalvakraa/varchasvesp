import { mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterAll, describe, expect, it } from "vitest";
// @ts-expect-error a plain Node script without type declarations
import { backfill, CACHE, coverage, gitAddedIn, gitLastTagAt, planBackfill, PKG, snapshotOf } from "../scripts/backfill-snapshots.mjs";

// DEV-013: every journal entry has its drizzle snapshot, rebuilt where the schema right after it was recorded (in git
// with it, or the working tree for the newest), and the rest are marked legacy. The chain of snapshot ids stays whole.
type Entry = { idx: number; tag: string };
const entries = (...idx: number[]): Entry[] => idx.map((i) => ({ idx: i, tag: `${String(i).padStart(4, "0")}_m${i}` }));

afterAll(() => rmSync(CACHE, { recursive: true, force: true }));

describe("deciding where each missing snapshot comes from", () => {
  it("uses the commit that recorded the schema right after a migration, the working tree for the newest, and marks the rest legacy", () => {
    const es = entries(1, 2, 3, 4, 5, 6);
    const added: Record<string, string | null> = { "0002_m2": "c2", "0003_m3": "c34", "0004_m4": "c34", "0005_m5": null };
    const lastAt: Record<string, string> = { c2: "0002_m2", c34: "0004_m4" };
    const plan = planBackfill(es, (i: number) => i === 1, (tag: string) => added[tag] ?? null, (c: string) => lastAt[c] ?? null);
    expect(plan.map((p: { idx: number; source?: string; legacy?: string }) => [p.idx, p.source ?? "legacy"])).toEqual([[2, "c2"], [3, "legacy"], [4, "c34"], [5, "legacy"], [6, "worktree"]]);
    expect(plan[1].legacy).toMatch(/together with later migrations \(up to 0004_m4\)/);
    expect(plan[3].legacy).toMatch(/not committed/);
  });
});

describe("writing the snapshots", () => {
  const meta = mkdtempSync(join(tmpdir(), "snapmeta-"));
  const write = (idx: number, s: object) => writeFileSync(join(meta, `${String(idx).padStart(4, "0")}_snapshot.json`), JSON.stringify(s, null, 2));
  const read = (idx: number) => JSON.parse(readFileSync(join(meta, `${String(idx).padStart(4, "0")}_snapshot.json`), "utf8"));
  writeFileSync(join(meta, "_journal.json"), JSON.stringify({ entries: entries(1, 2, 3, 4, 5) }));
  write(1, { id: "a1", prevId: "00000000-0000-0000-0000-000000000000", tables: {} });
  write(3, { id: "a3", prevId: "a1", tables: { t: 1 } }); // 2 is missing; 3 points past it
  const opts = {
    meta, log: () => {},
    addedIn: (tag: string) => ({ "0002_m2": "c2", "0004_m4": "c45" } as Record<string, string>)[tag] ?? null,
    lastTagAt: (c: string) => ({ c2: "0002_m2", c45: "0005_m5" } as Record<string, string>)[c] ?? null,
    generate: async (source: string, prevId: string) => ({ id: `gen-${source}`, prevId, tables: {} }),
  };

  it("fills the gaps it can, relinks the snapshot after a filled gap, skips legacy entries in the chain and lists them", async () => {
    const r = await backfill(opts);
    expect(r.written.map((w: { idx: number }) => w.idx)).toEqual([2, 5]);
    expect(r.relinked).toEqual([3]);
    expect(read(2)).toMatchObject({ id: "gen-c2", prevId: "a1" });
    expect(read(3)).toEqual({ id: "a3", prevId: "gen-c2", tables: { t: 1 } });
    expect(read(5)).toMatchObject({ id: "gen-worktree", prevId: "a3" });
    const legacy = JSON.parse(readFileSync(join(meta, "_legacy.json"), "utf8"));
    expect(legacy.entries).toEqual([{ idx: 4, tag: "0004_m4", reason: expect.stringMatching(/together with later migrations/) }]);
    expect(coverage(meta)).toEqual({ uncovered: [], collisions: [] });
  });

  it("changes nothing when run again", async () => {
    const before = readdirSync(meta).sort().map((f) => [f, readFileSync(join(meta, f), "utf8")]);
    const r = await backfill(opts);
    expect(r.written).toEqual([]);
    expect(r.relinked).toEqual([]);
    expect(readdirSync(meta).sort().map((f) => [f, readFileSync(join(meta, f), "utf8")])).toEqual(before);
  });
});

describe("the method reproduces the snapshots drizzle-kit wrote", () => {
  it("rebuilds 0148's snapshot from the schema committed with it, identical apart from its id", async () => {
    const journal = JSON.parse(readFileSync(join(PKG, "migrations/meta/_journal.json"), "utf8"));
    const e = journal.entries.find((x: Entry) => x.idx === 148);
    const commit = gitAddedIn(e.tag);
    expect(gitLastTagAt(commit)).toBe(e.tag);
    const have = JSON.parse(readFileSync(join(PKG, "migrations/meta/0148_snapshot.json"), "utf8"));
    const made = await snapshotOf(commit, have.prevId);
    expect(Object.keys(made).slice(0, 2)).toEqual(["id", "prevId"]);
    expect({ ...made, id: have.id }).toEqual(have);
  }, 120_000);
});

describe("this repository", () => {
  it("has a snapshot or a legacy mark for every journal entry, and no two snapshots claim the same predecessor", () => {
    // After adding a migration by hand: node packages/db/scripts/backfill-snapshots.mjs
    expect(coverage()).toEqual({ uncovered: [], collisions: [] });
  });
});
