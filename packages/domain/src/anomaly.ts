/**
 * Anomaly helpers: rules and plain statistics only, so every finding can be explained in a sentence. A finding is a prompt to look,
 * never a verdict that the books are wrong.
 */

/** Mean and sample standard deviation of a list of numbers. */
export function meanStd(values: readonly number[]): { mean: number; std: number; n: number } {
  const n = values.length;
  if (n === 0) return { mean: 0, std: 0, n: 0 };
  const mean = values.reduce((s, v) => s + v, 0) / n;
  if (n < 2) return { mean, std: 0, n };
  const variance = values.reduce((s, v) => s + (v - mean) ** 2, 0) / (n - 1);
  return { mean, std: Math.sqrt(variance), n };
}

/**
 * Whether a new amount is far above what the history says is usual: more than `z` standard deviations above the mean, with enough
 * history (`minSamples`) to say anything and a spread above zero. Returns how many deviations above it is, or null.
 */
export function outlierScore(amount: number, history: readonly number[], opts: { z?: number; minSamples?: number } = {}): number | null {
  const z = opts.z ?? 3;
  const { mean, std, n } = meanStd(history);
  if (n < (opts.minSamples ?? 8) || std <= 0) return null;
  const score = (amount - mean) / std;
  return score > z ? Math.round(score * 10) / 10 : null;
}

/** The trailing digits of a document number: PAY/26-27/00012 gives 12. Null when it does not end in digits. */
export function numberTail(number: string): number | null {
  const m = /(\d+)$/.exec(number);
  return m ? Number(m[1]) : null;
}

/**
 * Numbers missing from a series: every value between the lowest and the highest that is not present. A series of fewer than two
 * numbers has no gaps to find, and a gap wider than `maxGap` is reported as one range (a series that started somewhere else).
 */
export function seriesGaps(numbers: readonly string[], maxGap = 20): { from: number; to: number }[] {
  const tails = [...new Set(numbers.map(numberTail).filter((n): n is number => n !== null))].sort((a, b) => a - b);
  const gaps: { from: number; to: number }[] = [];
  for (let i = 1; i < tails.length; i++) {
    const prev = tails[i - 1]!, cur = tails[i]!;
    if (cur - prev > 1) gaps.push({ from: prev + 1, to: Math.min(cur - 1, prev + maxGap) });
  }
  return gaps;
}

/** Whole days an entry was recorded after the date it carries (negative when recorded before it). */
export function recordingLagDays(entryDate: string, recordedOn: string): number {
  return Math.round((Date.parse(`${recordedOn}T00:00:00Z`) - Date.parse(`${entryDate}T00:00:00Z`)) / 86_400_000);
}
