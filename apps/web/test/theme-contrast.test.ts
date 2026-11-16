import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "vitest";

const root = join(__dirname, "..");
const css = readFileSync(join(root, "app/globals.css"), "utf8").replace(/\r\n/g, "\n");

/** The custom properties declared in the block that starts with `opener`, for example `:root {`. */
function tokens(opener: string): Record<string, string> {
  const start = css.indexOf(opener);
  if (start < 0) throw new Error(`${opener} not found in globals.css`);
  const body = css.slice(start + opener.length, css.indexOf("\n}", start));
  const out: Record<string, string> = {};
  for (const m of body.matchAll(/--([a-z0-9-]+):\s*([^;]+);/g)) out[m[1]!] = m[2]!.trim();
  return out;
}

const light = tokens(":root {");
const dark = { ...light, ...tokens(':root[data-theme="dark"] {') };

function rgb(hex: string): [number, number, number] {
  const h = hex.replace("#", "");
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255) as [number, number, number];
}
function luminance(hex: string): number {
  const [r, g, b] = rgb(hex).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)) as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function ratio(a: string, b: string): number {
  const [x, y] = [luminance(a), luminance(b)];
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}
const hex = (set: Record<string, string>, name: string): string => {
  const v = set[name];
  if (!v || !/^#[0-9a-fA-F]{6}$/.test(v)) throw new Error(`--${name} is not a plain hex colour (${v})`);
  return v;
};

// Text token on the ground it is set on. Body text needs 4.5:1.
const PAIRS: Array<[string, string]> = [
  ["text", "bg"], ["text", "surface"], ["text", "surface-2"],
  ["text-secondary", "surface"], ["text-secondary", "surface-2"],
  ["muted", "bg"], ["muted", "surface"], ["muted", "surface-2"], ["muted", "surface-3"],
  ["faint", "surface"], ["faint", "surface-2"],
  ["primary", "bg"], ["primary", "surface"],
  ["on-primary", "primary"],
  ["danger", "surface"], ["on-danger", "danger"],
  ["success", "surface"], ["accent", "surface"],
  ["rail-text", "rail"], ["rail-muted", "rail"], ["rail-text", "rail-active"],
];

for (const [name, set] of [["light", light], ["dark", dark]] as const) {
  test(`${name} theme: text tokens meet 4.5:1 on the grounds they are used on`, () => {
    const failures = PAIRS.map(([fg, bg]) => ({ fg, bg, r: ratio(hex(set, fg), hex(set, bg)) })).filter((p) => p.r < 4.5);
    expect(failures.map((f) => `${f.fg} on ${f.bg} = ${f.r.toFixed(2)}`)).toEqual([]);
  });
}

test("the navy shell keeps white text readable in both themes", () => {
  for (const set of [light, dark]) expect(ratio("#ffffff", hex(set, "navy"))).toBeGreaterThanOrEqual(7);
});

test("the solid blue behind white button text is the same in both themes", () => {
  const m = css.match(/@utility bg-grad-primary \{\s*background-color:\s*(#[0-9a-fA-F]{6})/);
  expect(m).not.toBeNull();
  expect(ratio("#ffffff", m![1]!)).toBeGreaterThanOrEqual(4.5);
});

// The guard that would have caught the merge that dropped the shell and hero backgrounds.
function sources(dir: string, acc: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    if (name === "node_modules" || name === ".next") continue;
    const p = join(dir, name);
    if (statSync(p).isDirectory()) sources(p, acc);
    else if (p.endsWith(".tsx")) acc.push(p);
  }
  return acc;
}

test("every custom utility a screen uses is defined in globals.css", () => {
  const defined = new Set([...css.matchAll(/@utility ([a-z0-9-]+)/g)].map((m) => m[1]!));
  const used = new Set<string>();
  for (const file of [...sources(join(root, "app")), ...sources(join(root, "components"))]) {
    const text = readFileSync(file, "utf8");
    for (const m of text.matchAll(/\b(glass-shell|glass-strong|bg-grad-primary|bg-grad-brand|text-grad-brand|neu-inset|neu-pressed|neu-sm)\b/g)) used.add(m[1]!);
  }
  expect([...used].filter((u) => !defined.has(u))).toEqual([]);
});

test("every colour the Tailwind theme points at is a declared token", () => {
  const declared = new Set(Object.keys(light));
  const missing = [...css.matchAll(/--color-[a-z0-9-]+:\s*var\(--([a-z0-9-]+)\)/g)].map((m) => m[1]!).filter((t) => !declared.has(t));
  expect(missing).toEqual([]);
});
