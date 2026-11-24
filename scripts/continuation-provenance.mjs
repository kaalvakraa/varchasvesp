// Records what this continuation pass changed relative to the fingerprinted tree in release-provenance.json (files differing or new), plus the artifact hashes
// and test results given on the command line. Static: it reads files and git, runs no tests. Run: node scripts/continuation-provenance.mjs
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
const sha = (b) => createHash("sha256").update(b).digest("hex");
const git = (...a) => execFileSync("git", ["-c", "core.safecrlf=false", ...a], { encoding: "utf8", maxBuffer: 1 << 28 });
const prev = JSON.parse(readFileSync("reports/panel-review-2026-11-22/release-provenance.json", "utf8"));
const before = new Map(prev.files.map((f) => [f.path, f.sha256]));
const names = [...new Set([...git("diff", "--name-only", "-z", "HEAD").split("\0"), ...git("ls-files", "--others", "--exclude-standard", "-z").split("\0")])]
  .filter((p) => /^(apps|packages|scripts)\//.test(p) && /\.(ts|tsx|js|mjs|mts|json|sql|dart|yaml|ps1)$/.test(p)).sort();
const files = []; const changed = []; const added = [];
for (const path of names) {
  let bytes; try { bytes = readFileSync(path); } catch { continue; }
  const h = sha(bytes); files.push({ path, sha256: h });
  if (!before.has(path)) added.push({ path, sha256: h }); else if (before.get(path) !== h) changed.push({ path, sha256: h });
}
const stage = "E:/varchasverp/.cache/demo-api-stage-20261123c/server/server.mjs";
const out = {
  generatedAt: new Date().toISOString(), branch: git("branch", "--show-current").trim(), baseline: git("rev-parse", "HEAD").trim(),
  previousFingerprint: prev.sourceFingerprint, sourceFingerprint: sha(JSON.stringify(files)), sourceFiles: files.length,
  changedSincePrevious: changed.length, addedSincePrevious: added.length, changed, added,
  artifacts: { stagedApi: sha(readFileSync(stage)), installedApi: sha(readFileSync("E:/Varchasv Demo/server/server.mjs")) },
  schema: JSON.parse(readFileSync("packages/db/migrations/meta/_journal.json", "utf8")).entries.at(-1).tag,
  tests: JSON.parse(process.argv[2] ?? "{}"),
};
if (out.artifacts.stagedApi !== out.artifacts.installedApi) throw new Error("Installed API does not equal the staged bundle");
writeFileSync("reports/panel-review-2026-11-22/continuation-provenance.json", JSON.stringify(out, null, 1) + "\n");
console.log(JSON.stringify({ sourceFingerprint: out.sourceFingerprint, changed: out.changedSincePrevious, added: out.addedSincePrevious, parity: "installed equals staged" }));
