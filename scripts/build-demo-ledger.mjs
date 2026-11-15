// Update the ledger alone without replacing unrelated installed demo features.
import { readFile, readdir, copyFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { createHash } from "node:crypto";
import vm from "node:vm";
import ts from "typescript";
import { build, transform } from "esbuild";
const target = process.argv[2];
if (!target) throw Error("Usage: node scripts/build-demo-ledger.mjs <demo-folder> [--apply]");
const root = path.resolve(target), dir = path.join(root, "web/apps/web/.next/server/chunks/ssr"), plans = [];
const compile = async (entry, external = []) => (await build({ entryPoints: [entry], bundle: true, write: false, format: "cjs", platform: "node", target: "es2022", jsx: "automatic", external, logLevel: "silent" })).outputFiles[0].text;
const bindings = {
  "react/jsx-runtime": "a.i(907997)", "next/link": "a.i(395936).default",
  "next-intl/server": "({getFormatter:a.i(757425).getFormatter,getLocale:a.i(897584).getLocale,getTranslations:a.i(332776).getTranslations})",
  "@/lib/format": "a.i(887067)", "@/lib/server-api": "a.i(516490)", "../ui": "a.i(972034)",
};
const code = (await compile("apps/web/app/(app)/reports/ledger/[id]/page.tsx", Object.keys(bindings))).replace(/require\("([^"]+)"\)/g, (_, name) => {
  if (!bindings[name]) throw Error(`Unknown ledger dependency ${name}`);
  return bindings[name];
});
const full = path.join(dir, "[root-of-the-server]__01m2rrb._.js"), original = await readFile(full, "utf8");
const ast = ts.createSourceFile(full, original, ts.ScriptTarget.Latest, true, ts.ScriptKind.JS);
let factory;
function visit(node) {
  if (ts.isArrayLiteralExpression(node)) for (let i = 0; i < node.elements.length - 1; i++) {
    if (node.elements[i].getText(ast) === "975934" && ts.isArrowFunction(node.elements[i + 1])) factory = node.elements[i + 1];
  }
  ts.forEachChild(node, visit);
}
visit(ast);
if (!factory) throw Error("Unknown installed ledger factory");
plans.push({ full, original, patched: original.slice(0, factory.getStart(ast)) + `a=>{const module={exports:{}};\n${code}\na.s(["default",0,module.exports.default]);}` + original.slice(factory.end) });
const serverFile = path.join(root, "server/server.mjs"), server = await readFile(serverFile, "utf8");
const source = await readFile("apps/api/src/routes/accounting.ts", "utf8");
const begin = source.indexOf('app.get("/reports/ledger/:accountId"'), finish = source.indexOf("\n  });", begin) + 6;
if (begin < 0 || finish < begin) throw Error("Missing source ledger route");
const route = (await transform(source.slice(begin, finish), { loader: "ts", target: "es2022" })).code.replace(/\bapp\./g, "app2.").replace(/\bz\./g, "external_exports.").replace(/\bdb\b/g, "db2").replace(/\bledgerCsv\(/g, "__ledgerStatementExport.ledgerCsv(");
const marker = "// BEGIN:ledger-statement-route", endMarker = "// END:ledger-statement-route";
const start = server.includes(marker) ? server.indexOf(marker) : server.indexOf('app2.get("/reports/ledger/:accountId"');
const end = server.includes(marker) ? server.indexOf(endMarker, start) + endMarker.length : server.indexOf("\n  });", start) + 6;
if (start < 0 || end < start) throw Error("Unknown installed ledger route");
const helper = await compile("packages/domain/src/ledger-statement.ts");
plans.push({ full: serverFile, original: server, patched: server.slice(0, start) + `${marker}\nvar __ledgerStatementExport=(()=>{const module={exports:{}};\n${helper}\nreturn module.exports;})();\n${route}\n${endMarker}` + server.slice(end) });
const additions = JSON.parse(await readFile("packages/i18n/recon-balance.keys.json", "utf8"));
for (const file of await readdir(dir)) {
  const match = /^packages_i18n_messages_([a-z]+)_json_.*\.js$/.exec(file);
  if (!match) continue;
  const full = path.join(dir, file), original = await readFile(full, "utf8");
  if (!/^module.exports=\[\d+,\(a,b,c\)=>\{b.exports=JSON.parse\('/.test(original)) throw Error(`Unknown locale ${file}`);
  const box = { exports: [] }, holder = { exports: {} };
  vm.runInNewContext(original, { module: box }, { timeout: 1000 });
  box.exports[1](null, holder, null);
  const source = JSON.parse(await readFile(`packages/i18n/messages/${match[1]}.json`, "utf8")), messages = holder.exports;
  messages.ledger.view = source.ledger.view;
  messages.recon.balance = source.recon.balance;
  for (const key of Object.keys(additions.en.recon.errors)) messages.recon.errors[key] = source.recon.errors[key];
  const json = JSON.stringify(messages).replace(/\\/g, "\\\\").replace(/'/g, "\\'").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
  plans.push({ full, original, patched: `module.exports=[${box.exports[0]},(a,b,c)=>{b.exports=JSON.parse('${json}')}];\n` });
}
// Parse every output before making any installed-file changes.
for (const plan of plans) await transform(plan.patched, { loader: "js", target: "es2022" });
for (const { full, original, patched } of plans) {
  if (original === patched) continue;
  const digest = createHash("sha256").update(original).digest("hex").slice(0, 12);
  console.log(`${process.argv.includes("--apply") ? "Updating" : "Would update"} ${full}`);
  if (process.argv.includes("--apply")) { await copyFile(full, `${full}.ledger-backup-${digest}`); await writeFile(full, patched, "utf8"); }
}
