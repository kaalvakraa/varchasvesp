// Surgical Part A delivery. Dry-run by default; never rebuild unrelated demo modules.
import { readFile, readdir, writeFile, copyFile, rename } from "node:fs/promises";
import path from "node:path";
import { createHash } from "node:crypto";
import ts from "typescript";
import { build, transform } from "esbuild";

const target = process.argv[2];
if (!target || target.startsWith("--")) throw Error("Usage: node scripts/build-demo-part-a.mjs <demo-folder> [--apply]");
const next = path.join(path.resolve(target), "web/apps/web/.next");
const apply = process.argv.includes("--apply"), plans = new Map(), renames = new Map(), counts = {};
const hash = text => createHash("sha256").update(text).digest("hex").slice(0, 12);
const receiptFile = path.join(next, "part-a-delivery.json");
const watched = ["scripts/build-demo-part-a.mjs", "apps/web/components/PhoneTables.tsx", "apps/web/components/reports/ReportsMenu.tsx", "apps/web/app/globals.css", ...["accounts/GstJvForm", "hr/SalaryEditor", "sales/SalesForm", "sales/DeliveryForm", "purchase/PurchaseForm", "purchase/ReceiptForm", "pos/Billing", "pos/Checkout"].map(f => `apps/web/components/${f}.tsx`)];
const sourceHash = hash((await Promise.all(watched.map(f => readFile(f, "utf8")))).join("\n"));
const receipt = await readFile(receiptFile, "utf8").then(JSON.parse).catch(e => { if (e.code !== "ENOENT") throw e; return null; });
if (receipt) {
  for (const [relative, digest] of receipt.files) if (hash(await readFile(path.join(next, relative), "utf8")) !== digest) throw Error(`Installed file changed: ${relative}`);
  if (process.argv.includes("--restore-baseline")) {
    if (!apply) throw Error("Baseline restoration requires --apply");
    const restores = [];
    for (const [relative] of receipt.files) {
      const full = path.resolve(next, relative);
      if (!full.startsWith(path.resolve(next) + path.sep)) throw Error("Invalid recorded path");
      if (path.basename(full).includes("-parta-")) continue;
      const backups = (await readdir(path.dirname(full))).filter(f => f.startsWith(path.basename(full) + ".parta-backup-"));
      if (backups.length !== 1) throw Error(`Ambiguous baseline for ${relative}`);
      restores.push([path.join(path.dirname(full), backups[0]), full]);
    }
    for (const [from, to] of restores) await copyFile(from, to);
    await rename(receiptFile, receiptFile + ".backup-" + hash(JSON.stringify(receipt)));
    console.log("Restored verified Part A baseline; retained all generated assets and backups.");
    process.exit(0);
  }
  if (receipt.sourceHash !== sourceHash) throw Error("Part A source has changed since deployment; review and restore the recorded baseline before reapplying.");
  console.log("Part A already synchronized; source and installed hashes verified.");
  process.exit(0);
}
async function walk(dir) {
  const result = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    if (e.name.includes("backup") || e.name === "cache") continue;
    const full = path.join(dir, e.name);
    if (e.isDirectory()) result.push(...await walk(full)); else result.push(full);
  }
  return result;
}
function ast(text) { return ts.createSourceFile("asset.js", text, ts.ScriptTarget.Latest, true, ts.ScriptKind.JS); }
function collect(tree, predicate) { const out = []; function visit(n) { if (predicate(n)) out.push(n); ts.forEachChild(n, visit); } visit(tree); return out; }
function edit(text, edits) {
  edits.sort((a, b) => b.start - a.start);
  let boundary = text.length;
  for (const e of edits) { if (e.end > boundary) throw Error("Overlapping surgical changes"); text = text.slice(0, e.start) + e.text + text.slice(e.end); boundary = e.start; }
  return text;
}
const phoneSource = await readFile("apps/web/components/PhoneTables.tsx", "utf8");
const phoneCode = (await transform(phoneSource.replace(/^import .*$/m, "").replace("export function PhoneTables", "function PhoneTables"), { loader: "tsx", target: "es2022" })).code.replace(/^"use client";\s*/, "");
const imports = ["react/jsx-runtime", "clsx", "next/link", "next/navigation", "next-intl", "react"];
const menuCode = (await build({ entryPoints: ["apps/web/components/reports/ReportsMenu.tsx"], bundle: true, write: false, format: "cjs", platform: "browser", target: "es2022", jsx: "automatic", external: imports, logLevel: "silent" })).outputFiles[0].text;
const sourceFiles = ["accounts/GstJvForm", "hr/SalaryEditor", "sales/SalesForm", "pos/Billing", "pos/Checkout"];
const sources = (await Promise.all(sourceFiles.map(f => readFile(`apps/web/components/${f}.tsx`, "utf8")))).join("\n");
const replacements = [
  ["gst", "grid grid-cols-[1fr_1fr_8rem_2rem] items-end gap-2", "grid grid-cols-2 items-end gap-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_8rem_2rem]", "gstjv"],
  ["salary", "mt-2 flex items-center justify-between", "mt-2 flex flex-wrap items-center justify-between gap-3", "hr.salary.gross"],
  ["sales", "flex items-center gap-2", "flex flex-wrap items-center gap-2", "sales.earlyPayPct"],
  ["shift", "flex items-center gap-2", "flex flex-wrap items-center gap-2", "pos.billing.countedCash"],
  ["payment", "grid grid-cols-[96px_1fr_1fr_auto] items-center gap-1.5", "pos-payment-row grid grid-cols-2 items-center gap-1.5 sm:grid-cols-[96px_minmax(0,1fr)_minmax(0,1fr)_auto]", "pos.billing.payments"],
];
for (const [, , value] of replacements) if (!sources.includes(value)) throw Error(`Source changed: missing ${value}`);
const allFiles = await walk(next);
for (const full of allFiles) {
  if (!full.endsWith(".js") || !/[\\/]chunks[\\/]/.test(full) || full.includes("-parta-")) continue;
  const original = await readFile(full, "utf8");
  if (!/data-phone|ReportsMenu|gstjv|hr.salary.gross|sales.earlyPay|pos.billing.countedCash|pos.billing.reference|max-lg:block/.test(original)) continue;
  const tree = ast(original), changes = [], client = full.includes(`${path.sep}static${path.sep}`), side = client ? "client" : "ssr";
  const hit = name => counts[`${side}:${name}`] = (counts[`${side}:${name}`] || 0) + 1;
  // PhoneTables is inlined into the shell; leave the containing shell factory untouched.
  for (const fn of collect(tree, n => ts.isFunctionDeclaration(n) && n.getText(tree).includes('document.querySelector("main")') && n.getText(tree).includes("data-phone"))) {
    const effect = fn.getText(tree).match(/\(0,([\w$]+)\.useEffect\)/);
    if (!effect || !fn.name) throw Error(`Unknown PhoneTables function in ${full}`);
    changes.push({ start: fn.getStart(tree), end: fn.end, text: phoneCode.replace(/\bPhoneTables\b/g, fn.name.text).replace(/\buseEffect\(/g, `${effect[1]}.useEffect(`) }); hit("phone");
  }
  for (const arr of collect(tree, ts.isArrayLiteralExpression)) for (let i = 0; i < arr.elements.length - 1; i++) {
    const id = arr.elements[i].getText(tree), fn = arr.elements[i + 1];
    if (!ts.isArrowFunction(fn) || !["51545", "446197"].includes(id)) continue;
    if (!fn.getText(tree).includes('"ReportsMenu"') || !fn.getText(tree).includes('"reportsMenu"')) throw Error(`Unknown ReportsMenu factory ${id}`);
    const runtime = fn.parameters[0].name.getText(tree);
    const ids = id === "51545" ? [843476,207670,522016,618566,948148,271645] : id === "446197" ? [187924,298621,238246,50944,415925,572131] : [907997,800717,664475,266923,300149,572131];
    const mapped = menuCode.replace(/require\("([^"]+)"\)/g, (_, name) => { const k = imports.indexOf(name); if (k < 0) throw Error(`Unknown menu import ${name}`); return `${runtime}.i(${ids[k]})${name === "clsx" || name === "next/link" ? ".default" : ""}`; });
    changes.push({ start: fn.getStart(tree), end: fn.end, text: `${runtime}=>{const module={exports:{}};${mapped}\n${runtime}.s(["ReportsMenu",0,module.exports.ReportsMenu]);}` }); hit("menu");
  }
  for (const [name, before, after, signature] of replacements) {
    for (const n of collect(tree, n => ts.isStringLiteral(n) && n.text === before)) {
      const obj = n.parent.parent;
      if (!ts.isObjectLiteralExpression(obj) || !obj.getText(tree).includes(signature)) continue;
      changes.push({ start: n.getStart(tree), end: n.end, text: JSON.stringify(after) }); hit(name);
    }
  }
  for (const n of collect(tree, n => ts.isStringLiteral(n) || ts.isTemplateHead(n))) {
    const raw = n.getText(tree);
    if (ts.isStringLiteral(n) && n.text.includes("max-lg:-mx-4") && n.text.includes("max-lg:sticky")) {
      changes.push({ start: n.getStart(tree), end: n.end, text: JSON.stringify(n.text.replace("max-lg:-mx-4 ", "")) }); hit("salesActions");
    }
    if (raw.includes("px-2 py-1.5 max-lg:order-1 ") && !raw.includes("max-lg:col-span-2")) {
      changes.push({ start: n.getStart(tree), end: n.end, text: raw.replace("max-lg:order-1 ", "max-lg:order-1 max-lg:col-span-2 ") }); hit("quantity");
    }
  }
  for (const obj of collect(tree, ts.isObjectLiteralExpression)) {
    const responsive = obj.properties.find(p => ts.isPropertyAssignment(p) && p.name.getText(tree) === "className" && p.initializer.getText(tree).includes("max-lg:block"));
    const call = obj.parent;
    if (responsive && ts.isCallExpression(call) && call.arguments[0]?.getText(tree) === '"table"') hit("manualTablePresent");
    if (responsive && ts.isCallExpression(call) && call.arguments[0]?.getText(tree) === '"table"' && !obj.properties.some(p => p.name?.getText(tree) === '"data-no-stack"')) {
      changes.push({ start: responsive.end, end: responsive.end, text: ',"data-no-stack":true' }); hit("manualTable");
    }
    const prop = obj.properties.find(p => ts.isPropertyAssignment(p) && p.name.getText(tree) === "placeholder" && p.initializer.getText(tree).includes('"pos.billing.reference"'));
    const amountLabel = obj.properties.find(p => ts.isPropertyAssignment(p) && p.name.getText(tree) === '"aria-label"' && p.initializer.getText(tree).includes('"pos.billing.amount"'));
    const focus = obj.properties.find(p => ts.isPropertyAssignment(p) && p.name.getText(tree) === "onFocus");
    if (amountLabel && focus && focus.getText(tree).includes("Math.max")) {
      changes.push({ start: focus.getStart(tree), end: focus.end, text: "onFocus:void 0" }); hit("paymentFocus");
    }
    if (!prop || obj.properties.some(p => p.name?.getText(tree) === '"aria-label"')) continue;
    changes.push({ start: prop.end, end: prop.end, text: `,"aria-label":${prop.initializer.getText(tree)}` }); hit("reference");
  }
  if (!changes.length) continue;
  const patched = edit(original, changes);
  await transform(patched, { loader: "js", target: "es2022" });
  if (client) {
    const asset = full.replace(/\.js$/, `-parta-${hash(patched)}.js`);
    renames.set(path.basename(full), path.basename(asset)); plans.set(asset, { original: await readFile(asset, "utf8").catch(e => { if(e.code !== "ENOENT") throw e; return null; }), patched });
  } else plans.set(full, { original, patched });
}
for (const side of ["client", "ssr"]) for (const name of ["phone", "menu", "gst", "salary", "sales", "shift", "payment", "quantity", "reference"]) if (!counts[`${side}:${name}`]) throw Error(`Unknown installed build: no ${side}:${name} patch found`);
for (const side of ["client", "ssr"]) if ((counts[`${side}:manualTablePresent`] || 0) < 5 || !counts[`${side}:paymentFocus`]) throw Error(`Unknown installed responsive/payment build: ${JSON.stringify(counts)}`);

// Only the new report rules and two new responsive grid utilities are needed.
const cssSource = await readFile("apps/web/app/globals.css", "utf8");
const start = cssSource.indexOf(".reports-menu-toggle {"), end = cssSource.indexOf("/* Any screen printed", start);
if (start < 0 || end < 0) throw Error("Missing source reports CSS boundaries");
const extra = cssSource.slice(start, end) + '\n@media (min-width:640px){.sm\\:grid-cols-\\[minmax\\(0\\,1fr\\)_minmax\\(0\\,1fr\\)_8rem_2rem\\]{grid-template-columns:minmax(0,1fr) minmax(0,1fr) 8rem 2rem}.sm\\:grid-cols-\\[96px_minmax\\(0\\,1fr\\)_minmax\\(0\\,1fr\\)_auto\\]{grid-template-columns:96px minmax(0,1fr) minmax(0,1fr) auto}}\n';
let cssCount = 0;
for (const full of allFiles.filter(f => f.endsWith(".css") && !f.includes("-parta-") && f.includes(`${path.sep}static${path.sep}`))) {
  const original = await readFile(full, "utf8");
  if (!original.includes("table[data-stack]")) continue;
  const patched = original + "\n/* Part A phone layouts */\n" + extra;
  const asset = full.replace(/\.css$/, `-parta-${hash(patched)}.css`);
  renames.set(path.basename(full), path.basename(asset)); plans.set(asset, { original: await readFile(asset, "utf8").catch(e => {if(e.code !== "ENOENT") throw e; return null;}), patched }); cssCount++;
}
if (!cssCount) throw Error("Unknown installed global stylesheet");
// Update all route manifests, prerendered payloads and runtime chunk references.
for (const full of allFiles.filter(f => /\.(?:js|json|html|rsc|txt|meta)$/.test(f) && !f.includes("-parta-"))) {
  if (renames.has(path.basename(full))) continue; // retain old immutable assets unchanged
  const original = await readFile(full, "utf8"), current = plans.get(full)?.patched ?? original;
  let patched = current;
  for (const [before, after] of renames) patched = patched.split(before).join(after);
  if (patched !== current) plans.set(full, { original, patched });
}
// Validate every JS output and preflight every existing file before the first write.
for (const [full, plan] of plans) if (full.includes("-parta-")) for (const [before, after] of renames) plan.patched = plan.patched.split(before).join(after);
for (const [full, plan] of plans) if (full.endsWith(".js")) await transform(plan.patched, { loader: "js", target: "es2022" });
console.log(JSON.stringify({ mode: apply ? "apply" : "dry-run", patches: counts, cacheSafeAssets: [...renames], files: plans.size }, null, 2));
for (const [full, { original, patched }] of plans) {
  if (original === patched) continue;
  const actual = await readFile(full, "utf8").catch(e => { if(e.code !== "ENOENT") throw e; return null; });
  if (actual !== original) throw Error(`Concurrent change detected: ${full}`);
}
for (const [full, { original, patched }] of plans) {
  if (original === patched) continue;
  console.log(`${apply ? "Updating" : "Would update"} ${full}`);
  if (apply) { if (original !== null) await copyFile(full, `${full}.parta-backup-${hash(original)}`); await writeFile(full, patched, "utf8"); }
}
if (apply) await writeFile(receiptFile, JSON.stringify({ sourceHash, files: [...plans].map(([full, plan]) => [path.relative(next, full), hash(plan.patched)]) }, null, 2) + "\n");


