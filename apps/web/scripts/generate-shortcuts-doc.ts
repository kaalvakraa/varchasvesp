import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { BINDINGS } from "../lib/shortcuts/catalog";
import { renderShortcutsMarkdown } from "../lib/shortcuts/doc";

const target = join(import.meta.dirname, "..", "..", "..", "docs", "SHORTCUTS.md");
writeFileSync(target, renderShortcutsMarkdown(BINDINGS));
console.log(`wrote ${target}`);
