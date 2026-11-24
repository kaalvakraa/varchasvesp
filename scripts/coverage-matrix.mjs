// Generates the Phase 0/1 coverage matrix from source: one row per API route file, with entry points, permissions, owning services, tables written, tests that
// mention its paths, and a review status that is "inventory only" unless a review is recorded in coverage-reviews.json. Static analysis: it proves nothing about
// behaviour and a row marked "inventory only" has NOT been reviewed. Run: node scripts/coverage-matrix.mjs
import { readFileSync, readdirSync, writeFileSync, existsSync } from "node:fs";
import { execSync } from "node:child_process";
import { createHash } from "node:crypto";

const root = new URL("../", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");
const api = root + "apps/api/";
const outDir = root + "reports/panel-review-2026-11-22/";
const read = (p) => readFileSync(p, "utf8");
const schemaFiles = ["packages/db/src/schema.ts", "packages/db/src/schema-accounting.ts", "packages/db/src/schema-comms.ts"];
const ident2table = new Map();
for (const f of schemaFiles) for (const m of read(root + f).matchAll(/export const (\w+)\s*=\s*pgTable\(\s*"([a-z0-9_]+)"/g)) ident2table.set(m[1], m[2]);
const tableNames = new Set(ident2table.values());

const writesOf = (src) => {
  const w = new Set();
  for (const m of src.matchAll(/\.(insert|update|delete)\(\s*(?:schema\.|tables\.)?(\w+)\s*\)/g)) { const t = ident2table.get(m[2]); if (t) w.add(t); }
  for (const m of src.matchAll(/\b(?:insert\s+into|update|delete\s+from)\s+(?:only\s+)?(?:public\.)?"?([a-z_][a-z0-9_]*)"?\s*(?:\(|set\b|where\b)/gi)) if (tableNames.has(m[1].toLowerCase())) w.add(m[1].toLowerCase());
  return w;
};

const services = Object.fromEntries(readdirSync(api + "src/services").filter((n) => n.endsWith(".ts")).map((n) => [n.replace(/\.ts$/, ""), read(api + "src/services/" + n)]));
const tests = Object.fromEntries(readdirSync(api + "test").filter((n) => n.endsWith(".test.ts")).map((n) => [n, read(api + "test/" + n)]));
const reviews = existsSync(outDir + "coverage-reviews.json") ? JSON.parse(read(outDir + "coverage-reviews.json")) : {};

const rows = [];
for (const f of readdirSync(api + "src/routes").filter((n) => n.endsWith(".ts")).sort()) {
  const src = read(api + "src/routes/" + f);
  const entries = [...src.matchAll(/app\.(get|post|put|patch|delete)\(\s*"([^"]+)"(?:,\s*\{[^}]*?(?:can|canAny)\("([^"]+)"\)[^}]*\})?/g)].map((m) => ({ method: m[1].toUpperCase(), url: m[2], permission: m[3] ?? null }));
  const permissions = [...new Set([...src.matchAll(/\bcan(?:Any)?\("([a-zA-Z.]+)"\)/g)].map((m) => m[1]))];
  const used = [...new Set([...src.matchAll(/from "\.\.\/services\/([\w-]+)\.js"/g)].map((m) => m[1]))].filter((s) => services[s] !== undefined);
  const written = new Set(writesOf(src));
  for (const s of used) for (const t of writesOf(services[s])) written.add(t);
  const directWrites = [...writesOf(src)];
  const prefixes = [...new Set(entries.map((e) => e.url.split("/").filter(Boolean).slice(0, 2).join("/")))].filter((p) => p.length > 2);
  const testHits = Object.entries(tests).filter(([, s]) => prefixes.some((p) => s.includes(`"/${p}`) || s.includes(`\`/${p}`))).map(([n]) => n);
  const mutating = entries.filter((e) => e.method !== "GET").length;
  rows.push({
    routeFile: f, routes: entries.length, mutatingRoutes: mutating, permissions, services: used,
    tablesWritten: [...written].sort(), directRouteWrites: directWrites.sort(),
    testsMentioningPaths: testHits.length, testFiles: testHits.slice(0, 12),
    staticCoverage: "route inventory, permission list, service and write-table map (generated)",
    executedCoverage: testHits.length ? `${testHits.length} test file(s) mention these paths; route-wide malformed-input sweep (test/route-malformed-input.test.ts) and security sweep (test/security.test.ts) call every route` : "route-wide sweeps only (malformed-input, security); no feature test names these paths",
    reviewStatus: reviews[f]?.status ?? "inventory only (not reviewed)",
    findingIds: reviews[f]?.findings ?? [],
    evidence: reviews[f]?.evidence ?? null,
    note: reviews[f]?.note ?? null,
  });
}

const rev = execSync("git rev-parse HEAD", { cwd: root }).toString().trim();
const dirty = execSync("git status --porcelain", { cwd: root }).toString().split("\n").filter((l) => l && !l.startsWith("??")).length;
const fingerprint = createHash("sha256").update(execSync("git diff HEAD", { cwd: root, maxBuffer: 1 << 28 })).digest("hex");
const summary = {
  generatedAt: new Date().toISOString(), baseline: rev, modifiedTrackedFiles: dirty, diffFingerprint: fingerprint,
  routeFiles: rows.length, routes: rows.reduce((a, r) => a + r.routes, 0), mutatingRoutes: rows.reduce((a, r) => a + r.mutatingRoutes, 0),
  tables: tableNames.size, serviceFiles: Object.keys(services).length, testFiles: Object.keys(tests).length,
  reviewed: rows.filter((r) => !r.reviewStatus.startsWith("inventory")).length,
  rowsWithoutNamedTests: rows.filter((r) => !r.testsMentioningPaths).map((r) => r.routeFile),
  rowsWritingTablesDirectlyFromRoute: rows.filter((r) => r.directRouteWrites.length).map((r) => `${r.routeFile}: ${r.directRouteWrites.join(", ")}`),
};
writeFileSync(outDir + "coverage-matrix.json", JSON.stringify({ summary, rows }, null, 1));
const md = ["# Coverage matrix (generated)", "", "Generated by `scripts/coverage-matrix.mjs` from source. Static analysis: a row proves an inventory exists, not that the feature was reviewed. Review status comes only from `coverage-reviews.json`.", "",
  "```json", JSON.stringify(summary, null, 1), "```", "",
  "| Route file | Routes (mutating) | Permissions | Services | Tables written (via services) | Named tests | Review status | Findings |", "|---|---|---|---|---|---|---|---|",
  ...rows.map((r) => `| ${r.routeFile} | ${r.routes} (${r.mutatingRoutes}) | ${r.permissions.join(", ") || "none declared"} | ${r.services.join(", ")} | ${r.tablesWritten.join(", ")} | ${r.testsMentioningPaths} | ${r.reviewStatus} | ${r.findingIds.join(", ")} |`)];
writeFileSync(outDir + "coverage-matrix.md", md.join("\n"));
console.log(JSON.stringify(summary, null, 1));
