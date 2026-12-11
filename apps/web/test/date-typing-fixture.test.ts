import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { formatDateText, isZeroAmount, parseDateText } from "../lib/field-format";

// DEV-025: the same cases run on the phone (apps/mobile/test/shared_fixtures_test.dart).
const f = JSON.parse(readFileSync(fileURLToPath(new URL("../../../spec/fixtures/date-typing.json", import.meta.url)), "utf8")) as {
  today: string;
  parse: { text: string; expect: string | null }[];
  display: { iso: string; expect: string }[];
  zero: { text: string; expect: boolean }[];
};

describe("shared date typing fixtures", () => {
  it.each(f.parse.map((c) => [JSON.stringify(c.text), c] as const))("parses %s", (_n, c) => {
    expect(parseDateText(c.text, f.today)).toBe(c.expect);
  });
  it.each(f.display.map((c) => [c.iso, c] as const))("shows %s", (_n, c) => {
    expect(formatDateText(c.iso)).toBe(c.expect);
  });
  it.each(f.zero.map((c) => [JSON.stringify(c.text), c] as const))("zero text %s", (_n, c) => {
    expect(isZeroAmount(c.text)).toBe(c.expect);
  });
});
