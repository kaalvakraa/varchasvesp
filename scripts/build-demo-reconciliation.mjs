// Build reconciliation alone from source, preserving the installed demo's other modules.
import { readFile, readdir, copyFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { createHash } from "node:crypto";
import vm from "node:vm";
import { build, transform } from "esbuild";
const target = process.argv[2];
if (!target) throw Error("Usage: node scripts/build-demo-reconciliation.mjs <demo-folder> [--apply]");
const root = path.resolve(target), next = path.join(root, "web/apps/web/.next"), apply = process.argv.includes("--apply"), plans = [];
let clientAsset;
async function compile(entry, external = [], platform = "browser") {
  return (await build({ entryPoints: [entry], bundle: true, write: false, format: "cjs", platform, target: "es2022", jsx: "automatic", external, logLevel: "silent" })).outputFiles[0].text;
}
const webImports = ["react/jsx-runtime", "next/navigation", "next-intl", "react", "@/lib/client-api", "@/lib/error-text", "@/lib/format", "../ui"];
const webCode = await compile("apps/web/components/accounts/Reconciliation.tsx", webImports);
for (const [folder, id, runtime, ids] of [
  ["static/chunks", 848379, "e", [843476, 618566, 948148, 271645, 708802, 634779, 956324, 391739]],
  ["server/chunks/ssr", 992316, "a", [187924, 50944, 415925, 572131, 584819, 556344, 503444, 988914]],
]) {
  const dir = path.join(next, folder), candidates = [];
  for (const file of await readdir(dir)) {
    if (!file.endsWith(".js") || file.includes("-recon-")) continue;
    const original = await readFile(path.join(dir, file), "utf8");
    if (original.includes('"recon.reason"')) candidates.push({ file, original });
  }
  if (candidates.length !== 1) throw Error(`Expected one reconciliation module in ${dir}`);
  const { file, original } = candidates[0];
  if (!original.includes(`${id},${runtime}=>{`)) throw Error(`Unknown demo module: ${file}`);
  const mapped = webCode.replace(/require\("([^"]+)"\)/g, (_, name) => {
    const i = webImports.indexOf(name);
    if (i < 0) throw Error(`Unknown web dependency ${name}`);
    return `${runtime}.i(${ids[i]})`;
  });
  const body = `${runtime}=>{const module={exports:{}};\n${mapped}\n${runtime}.s(["Reconciliation",0,module.exports.Reconciliation]);}`;
  // Turbopack co-locates the format helper in this chunk. Retain that factory too.
  const tailMarker = `},${ids[6]},${runtime}=>{`;
  let reference = original;
  if (!reference.includes(tailMarker)) {
    for (const backup of await readdir(dir)) {
      if (!backup.startsWith(`${file}.recon-backup-`)) continue;
      const candidate = await readFile(path.join(dir, backup), "utf8");
      if (candidate.includes(tailMarker)) { reference = candidate; break; }
    }
  }
  if (!reference.includes(tailMarker)) throw Error(`Missing co-located format factory in ${file}`);
  const tail = reference.slice(reference.indexOf(tailMarker) + 1);
  const patched = folder.startsWith("static") ? `(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,${id},${body}${tail}` : `module.exports=[${id},${body}${tail}`;
  if (folder.startsWith("static")) {
    const hash = createHash("sha256").update(patched).digest("hex").slice(0, 12);
    const asset = file.replace(/\.js$/, `-recon-${hash}.js`);
    const full = path.join(dir, asset);
    const existing = await readFile(full, "utf8").catch((e) => { if (e.code !== "ENOENT") throw e; return ""; });
    plans.push({ full, original: existing, patched });
    clientAsset = asset;
  } else plans.push({ full: path.join(dir, file), original, patched });
}
// A new asset name prevents a previously opened browser from reusing its immutable cached chunk.
const manifestFile = path.join(next, "server/app/(app)/accounts/reconciliation/page_client-reference-manifest.js");
const manifest = await readFile(manifestFile, "utf8");
const assetPattern = /static\/chunks\/3bfr4vcyw0f_1(?:-recon-[a-f0-9]+)?\.js/g;
if (!assetPattern.test(manifest)) throw Error("Unknown reconciliation client manifest");
plans.push({ full: manifestFile, original: manifest, patched: manifest.replace(assetPattern, `static/chunks/${clientAsset}`) });
const balanceCode = await compile("packages/domain/src/recon-balance.ts", [], "node");
const bindings = {
  "drizzle-orm": "({and,asc,desc,eq,inArray,sql})", "@varchasv/db": "({tables:schema_exports})",
  "@varchasv/domain": "({DEFAULT_RULES,businessDate,dec,matchRecords,money,reconciliationBalance:__reconBalance})",
  "../lib/audit.js": "({audit})", "../lib/errors.js": "({badRequest,conflict,forbidden,notFound})",
  "./accounting.js": "({ledgerStatement,postVoucher,resolveCompany})", "./ledgerparameters.js": "({resolvePostingAccountId})",
};
const service = await compile("apps/api/src/services/recon.ts", ["node:crypto", ...Object.keys(bindings)], "node");
const serviceCode = service.replace(/require\("([^"]+)"\)/g, (original, name) => {
  if (name === "node:crypto") return original;
  if (!bindings[name]) throw Error(`Unknown service dependency ${name}`);
  return bindings[name];
});
const serverFile = path.join(root, "server/server.mjs"), server = await readFile(serverFile, "utf8");
const startMarker = "// apps/api/src/services/recon.ts", endMarker = "// apps/api/src/routes/recon.ts";
const start = server.indexOf(startMarker), end = server.indexOf(endMarker, start);
if (start < 0 || end < 0 || !server.includes("function ledgerStatement(")) throw Error("Unrecognized demo API build");
const init = "init_drizzle_orm();init_dist();init_dist3();init_audit();init_errors3();init_accounting();init_ledgerparameters();";
const replacement = `${startMarker}\n${init}\nvar __reconBalance=(()=>{const module={exports:{}};\n${balanceCode}\nreturn module.exports.reconciliationBalance;})();\nvar {REASON_CODES,KINDS:KINDS2,startRun,listRuns:listRuns3,getRun:getRun2,manualMatch,unmatch,annotate,requestWriteOff,decideWriteOff,closeRun}=(()=>{const module={exports:{}};\n${serviceCode}\nreturn module.exports;})();\n\n`;
let patchedServer = server.slice(0, start) + replacement + server.slice(end);
if (!patchedServer.includes("theirOpening: Money16.nullish(),")) {
  if (!patchedServer.includes("theirClosing: Money16.nullish(),")) throw Error("Unknown route validation");
  patchedServer = patchedServer.replace("theirClosing: Money16.nullish(),", "theirOpening: Money16.nullish(), theirClosing: Money16.nullish(),");
}
// Keep the optional per-business scheduler scope in sync too. Unscoped cron behavior is unchanged.
for (const [file, name] of [["scheduledchanges", "runDueScheduledChanges"], ["reportbuilder", "runDueReports"]]) {
  const source = await readFile(`apps/api/src/services/${file}.ts`, "utf8");
  const sourceStart = source.indexOf(`export async function ${name}(`);
  const originalStart = patchedServer.indexOf(`async function ${name}(`);
  const originalEnd = patchedServer.indexOf("\n// ", originalStart);
  if (sourceStart < 0 || originalStart < 0 || originalEnd < 0) throw Error(`Unknown scheduler boundary for ${name}`);
  const transformed = (await transform(source.slice(sourceStart).replace("export ", ""), { loader: "ts", target: "es2022" })).code.replace(/\btables\./g, "schema_exports.");
  patchedServer = patchedServer.slice(0, originalStart) + transformed + "\n" + patchedServer.slice(originalEnd);
}
plans.push({ full: serverFile, original: server, patched: patchedServer });
const localeDir = path.join(next, "server/chunks/ssr"), additions = JSON.parse(await readFile("packages/i18n/recon-balance.keys.json", "utf8"));
for (const file of await readdir(localeDir)) {
  const match = /^packages_i18n_messages_([a-z]+)_json_/.exec(file);
  if (!match || !file.endsWith(".js")) continue;
  const full = path.join(localeDir, file), original = await readFile(full, "utf8");
  if (!/^module.exports=\[\d+,\(a,b,c\)=>\{b.exports=JSON.parse\('/.test(original)) throw Error(`Unknown locale ${file}`);
  const box = { exports: [] }, holder = { exports: {} };
  vm.runInNewContext(original, { module: box }, { timeout: 1000 });
  box.exports[1](null, holder, null);
  const source = JSON.parse(await readFile(`packages/i18n/messages/${match[1]}.json`, "utf8")), messages = holder.exports;
  messages.recon.balance = source.recon.balance;
  for (const key of Object.keys(additions.en.recon.errors)) messages.recon.errors[key] = source.recon.errors[key];
  const json = JSON.stringify(messages).replace(/\\/g, "\\\\").replace(/'/g, "\\'").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
  plans.push({ full, original, patched: `module.exports=[${box.exports[0]},(a,b,c)=>{b.exports=JSON.parse('${json}')}];\n` });
}
// All build/version checks finish before the first installed file is changed.
for (const { full, original, patched } of plans) {
  if (original === patched) continue;
  const digest = createHash("sha256").update(original).digest("hex").slice(0, 12);
  console.log(`${apply ? "Updating" : "Would update"} ${full} (${digest})`);
  if (apply) { if (original) await copyFile(full, `${full}.recon-backup-${digest}`); await writeFile(full, patched, "utf8"); }
}
