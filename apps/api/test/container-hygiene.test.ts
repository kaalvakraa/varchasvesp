import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

// DEV-021: the image runs as a non-root user, from a pinned base, in stages, with no secret in any layer. Read from the
// files themselves: the image is built in CI, not here.
const root = new URL("../../../", import.meta.url);
const dockerfile = readFileSync(new URL("Dockerfile", root), "utf8");
const ignore = readFileSync(new URL(".dockerignore", root), "utf8").split(/\r?\n/).map((l) => l.trim());
const code = dockerfile.split(/\r?\n/).filter((l) => !l.trim().startsWith("#"));

describe("container image", () => {
  it("pins the base image to an exact Node 24 release and its digest", () => {
    const image = /^ARG NODE_IMAGE=(\S+)$/m.exec(dockerfile)?.[1];
    expect(image).toMatch(/^node:24\.\d+\.\d+-bookworm-slim@sha256:[0-9a-f]{64}$/);
    for (const from of code.filter((l) => /^FROM /i.test(l))) expect(from).toMatch(/^FROM \$\{NODE_IMAGE\} AS \w+|^FROM (deps|build) AS \w+/);
  });

  it("is multi-stage and its last stage runs as a non-root user", () => {
    const stages = code.filter((l) => /^FROM /i.test(l));
    expect(stages.length).toBeGreaterThan(2);
    const last = code.slice(code.lastIndexOf(stages.at(-1)!));
    expect(last.filter((l) => /^USER /.test(l)).at(-1)).toBe("USER node");
    // Production dependencies only, and no sources copied wholesale into the runtime.
    expect(dockerfile).toMatch(/npm ci --omit=dev/);
    expect(last.join("\n")).not.toMatch(/COPY --from=build[^\n]* \/app \/app/);
  });

  it("keeps environment files and keys out of the build context and the image", () => {
    expect(code.join("\n")).not.toMatch(/\.env/);
    expect(ignore).toEqual(expect.arrayContaining(["**/.env", "**/.env.*", "**/*.pem", "**/*.key"]));
    expect(ignore).not.toContain("!.env.example");
  });
});
