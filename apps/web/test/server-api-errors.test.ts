import { beforeEach, describe, expect, it, vi } from "vitest";

// Every server page fetches through serverApi. It turned a 401 into a redirect to the sign-in page and threw
// everything else, so a record that is not there and a right the person does not hold both arrived at the
// reader as the same blank HTTP 500: a godown user typing a purchase URL could not tell which it was, and
// the API's own 404 was reported to the browser as a server fault.
//
// A missing record now gets the not-found page and the 404 status the API already said, and a missing right
// gets a page that says so. A real fault still throws, because a broken API must not read as "not found".

const notFound = vi.fn(() => { throw new Error("NEXT_NOT_FOUND"); });
const redirect = vi.fn((to: string) => { throw new Error(`NEXT_REDIRECT ${to}`); });

vi.mock("server-only", () => ({}));
vi.mock("next/headers", () => ({ cookies: async () => ({ toString: () => "vsid=a-session" }) }));
vi.mock("next/navigation", () => ({ notFound, redirect }));

const reply = (status: number, body: unknown = { error: "nope" }) =>
  vi.stubGlobal("fetch", vi.fn(async () => new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } })));

const load = async () => (await import("../lib/server-api")).serverApi<unknown>("/purchase/rfqs/abc");

beforeEach(() => { notFound.mockClear(); redirect.mockClear(); vi.resetModules(); });

describe("a server page reaching the API", () => {
  it("shows the not-found page when the record does not exist", async () => {
    reply(404, { error: "not_found" });
    await expect(load()).rejects.toThrow("NEXT_NOT_FOUND");
    expect(notFound).toHaveBeenCalled();
    expect(redirect).not.toHaveBeenCalled();
  });

  it("sends someone without the right to a page that says so", async () => {
    reply(403, { error: "forbidden" });
    await expect(load()).rejects.toThrow("NEXT_REDIRECT /no-access");
    expect(redirect).toHaveBeenCalledWith("/no-access");
  });

  it("still sends a signed-out visitor to the sign-in page", async () => {
    reply(401, { error: "unauthorized" });
    await expect(load()).rejects.toThrow("NEXT_REDIRECT /login");
    expect(redirect).toHaveBeenCalledWith("/login");
  });

  it("still throws on a real fault, so a broken API is not reported as a missing record", async () => {
    reply(500, { error: "oops" });
    await expect(load()).rejects.toThrow(/API request failed with 500/);
    expect(notFound).not.toHaveBeenCalled();
    expect(redirect).not.toHaveBeenCalled();
  });

  it("returns the body when the call succeeds", async () => {
    reply(200, { id: "abc" });
    await expect(load()).resolves.toEqual({ id: "abc" });
  });
});
