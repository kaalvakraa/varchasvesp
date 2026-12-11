import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { markTourSeen, tourAlreadySeen, tourSeenKey, type TourStore } from "../lib/tour-seen";

// QA-B-012, owner decision of 8 Dec 2026: the first-visit tour shows once per user and can be skipped. There is no per-user preferences
// store on the server, so "seen" is kept in this browser's storage under a key for the user.
const memory = (): TourStore & { data: Map<string, string> } => {
  const data = new Map<string, string>();
  return { data, getItem: (k) => data.get(k) ?? null, setItem: (k, v) => void data.set(k, v) };
};
const broken: TourStore = { getItem: () => { throw new Error("blocked"); }, setItem: () => { throw new Error("blocked"); } };

describe("first-visit tour: show once per user", () => {
  it("shows for a new user and not again once they have finished or skipped it", () => {
    const s = memory();
    expect(tourAlreadySeen("user-a", s)).toBe(false);
    markTourSeen("user-a", s);
    expect(tourAlreadySeen("user-a", s)).toBe(true);
  });

  it("keeps each user's answer separate on a shared browser", () => {
    const s = memory();
    markTourSeen("user-a", s);
    expect(tourAlreadySeen("user-b", s)).toBe(false);
    expect(tourSeenKey("user-a")).not.toBe(tourSeenKey("user-b"));
    expect([...s.data.keys()]).toEqual([tourSeenKey("user-a")]);
  });

  it("ignores the old browser-wide flag, which said nothing about who saw it", () => {
    const s = memory();
    s.setItem("varchasv_tour_seen", "1");
    expect(tourAlreadySeen("user-a", s)).toBe(false);
  });

  it("does not break when storage is blocked (a private window): the tour may show again, nothing throws", () => {
    expect(tourAlreadySeen("user-a", broken)).toBe(false);
    expect(() => markTourSeen("user-a", broken)).not.toThrow();
  });
});

describe("the tour is wired per user and skippable", () => {
  const read = (rel: string) => readFileSync(join(__dirname, "..", rel), "utf8");
  it("starts from the shell only when this user has not seen it, and records it for this user", () => {
    const shell = read("components/Shell.tsx");
    expect(shell).toContain("tourAlreadySeen(userId)");
    expect(shell).toMatch(/startTourSteps\(SHELL_TOUR_STEPS, userId\)/);
  });
  it("points at the main navigation areas, a few steps only, and every way out marks it seen", () => {
    const shell = read("components/Shell.tsx");
    const targets = [...shell.matchAll(/target: "([a-z]+)"/g)].map((m) => m[1]);
    expect(targets).toEqual(["rail", "business", "goto", "create", "assistant"]);
    expect(read("components/nav/ModuleRail.tsx")).toContain('data-tour="rail"');
    const tour = read("components/Tour.tsx");
    expect(tour).toContain("onSkip={finish}");
    expect(tour).toMatch(/function finish\(\) \{\s*if \(seenBy\) markTourSeen\(seenBy\);/);
  });
});
