import { dec } from "@varchasv/domain";

type Num = ReturnType<typeof dec>;

/**
 * A small calculator for number boxes: 12*4+3 and (100+18)/2 work, with + - * / ( ) and a leading minus. It is a hand written
 * parser (no eval, no Function), uses exact decimal arithmetic, and refuses anything else, division by zero included.
 */
export function evaluateExpression(text: string, decimals = 2): string | null {
  if (/[0-9.]\s+[0-9.]/.test(text)) return null; // "5 5" is not 55
  const src = text.replace(/[₹,\s]/g, "").replace(/[x×]/gi, "*").replace(/÷/g, "/");
  if (!src || src.length > 80) return null;
  let i = 0;
  let ok = true;
  const peek = () => src[i];
  function number(): Num | null {
    const m = /^(\d+(\.\d*)?|\.\d+)/.exec(src.slice(i));
    if (!m) return null;
    i += m[0].length;
    return dec(m[0].endsWith(".") ? m[0].slice(0, -1) : m[0]);
  }
  function factor(depth: number): Num | null {
    if (depth > 20) return null;
    const c = peek();
    if (c === "-") { i++; const v = factor(depth + 1); return v ? v.neg() : null; }
    if (c === "+") { i++; return factor(depth + 1); }
    if (c === "(") {
      i++;
      const v = expr(depth + 1);
      if (!v || peek() !== ")") return null;
      i++;
      return v;
    }
    return number();
  }
  function term(depth: number): Num | null {
    let v = factor(depth);
    while (v && (peek() === "*" || peek() === "/")) {
      const op = src[i++];
      const r = factor(depth);
      if (!r) return null;
      if (op === "/" && r.isZero()) { ok = false; return null; }
      v = op === "*" ? v.times(r) : v.div(r);
    }
    return v;
  }
  function expr(depth: number): Num | null {
    let v = term(depth);
    while (v && (peek() === "+" || peek() === "-")) {
      const op = src[i++];
      const r = term(depth);
      if (!r) return null;
      v = op === "+" ? v.plus(r) : v.minus(r);
    }
    return v;
  }
  const result = expr(0);
  if (!ok || !result || i !== src.length) return null;
  return result.toDecimalPlaces(decimals, 4).toFixed(decimals);
}

/** True when the text is more than a number: it has an operator after the first character, or a bracket. A leading minus alone is a negative number, not a calculation. */
export function hasOperator(raw: string): boolean {
  return /[+*/()×÷]/.test(raw.replace(/^\s*[+-]/, "")) || /[0-9)]\s*[-x]/i.test(raw);
}

/** The characters worth keeping while a calculation is typed. */
export function cleanExpression(raw: string): string {
  return raw.replace(/[^0-9.+\-*/()×÷x\s,₹]/gi, "");
}
