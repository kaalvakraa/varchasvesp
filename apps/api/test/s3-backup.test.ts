import { createHash } from "node:crypto";
import { describe, expect, it } from "vitest";
import { putObject, retainUntil, retentionClass, s3ConfigFromEnv, signingKey, signV4 } from "../src/lib/s3.js";

// CS-007, owner decision of 8 Dec 2026: backups go to an S3-compatible bucket with object lock, encrypted before they
// leave the server; daily copies are kept 35 days, monthly copies 12 months, yearly copies 8 years (s.128(5) Companies
// Act; s.36 CGST). No AWS SDK: the request is signed here (Signature Version 4), so the signer is held to AWS's own
// published examples. Nothing here touches the network.
const EMPTY = createHash("sha256").update("").digest("hex");

describe("Signature Version 4", () => {
  it("reproduces AWS's S3 GET Object example (examplebucket, test.txt, Range bytes=0-9)", () => {
    const s = signV4({
      method: "GET", url: "https://examplebucket.s3.amazonaws.com/test.txt",
      headers: { range: "bytes=0-9", "x-amz-content-sha256": EMPTY },
      payloadHash: EMPTY, region: "us-east-1", service: "s3",
      accessKeyId: "AKIAIOSFODNN7EXAMPLE", secretAccessKey: "wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY",
      now: new Date("2013-05-24T00:00:00Z"),
    });
    expect(s.canonicalRequest).toBe([
      "GET", "/test.txt", "",
      "host:examplebucket.s3.amazonaws.com", "range:bytes=0-9", `x-amz-content-sha256:${EMPTY}`, "x-amz-date:20130524T000000Z", "",
      "host;range;x-amz-content-sha256;x-amz-date", EMPTY,
    ].join("\n"));
    expect(s.stringToSign).toBe("AWS4-HMAC-SHA256\n20130524T000000Z\n20130524/us-east-1/s3/aws4_request\n7344ae5b7ee6c3e7e6b0fe0640412a37625d1fbfff95c48bbb2dc43964946972");
    expect(s.signature).toBe("f0e8bdb87c964420e857bd35b5d6ed310bd44f0170aba48dd91039c6036bdb41");
    expect(s.authorization).toBe("AWS4-HMAC-SHA256 Credential=AKIAIOSFODNN7EXAMPLE/20130524/us-east-1/s3/aws4_request,SignedHeaders=host;range;x-amz-content-sha256;x-amz-date,Signature=f0e8bdb87c964420e857bd35b5d6ed310bd44f0170aba48dd91039c6036bdb41");
  });

  it("reproduces AWS's signing-key derivation example (IAM, 30 Aug 2015)", () => {
    expect(signingKey("wJalrXUtnFEMI/K7MDENG+bPxRfiCYEXAMPLEKEY", "20150830", "us-east-1", "iam").toString("hex"))
      .toBe("c4afb1cc5771d871763a393e44b703571b55cc28424d1a5e86da6ed3c154a4b9");
  });

  it("encodes the key once per path segment and sorts the query", () => {
    const s = signV4({
      method: "GET", url: "https://h.example/bucket/a%20b/c?z=1&a=x%2Fy", headers: {}, payloadHash: EMPTY, region: "r", service: "s3",
      accessKeyId: "A", secretAccessKey: "S", now: new Date("2026-01-01T00:00:00Z"),
    });
    expect(s.canonicalRequest.split("\n").slice(0, 3)).toEqual(["GET", "/bucket/a%20b/c", "a=x%2Fy&z=1"]);
  });
});

describe("retention", () => {
  const at = (iso: string) => new Date(iso);
  it("keeps a daily copy 35 days, a monthly copy 12 months and a yearly copy 8 years", () => {
    const now = at("2026-12-08T20:30:00Z");
    expect(retainUntil("daily", now).toISOString()).toBe("2027-01-12T20:30:00.000Z");
    expect(retainUntil("monthly", now).toISOString()).toBe("2027-12-08T20:30:00.000Z");
    expect(retainUntil("yearly", now).toISOString()).toBe("2034-12-08T20:30:00.000Z");
  });

  it("makes the first copy of a financial year the yearly one, the first of a month the monthly one, the rest daily", () => {
    // No copy yet: yearly.
    expect(retentionClass(at("2026-12-08T20:30:00Z"), {})).toBe("yearly");
    // A yearly copy this financial year (April 2026 to March 2027), none this month: monthly.
    expect(retentionClass(at("2026-12-08T20:30:00Z"), { yearly: at("2026-04-02T20:30:00Z") })).toBe("monthly");
    // Both already this month: daily.
    expect(retentionClass(at("2026-12-08T20:30:00Z"), { yearly: at("2026-04-02T20:30:00Z"), monthly: at("2026-12-01T20:30:00Z") })).toBe("daily");
    // The yearly copy was made this month: it counts as this month's too.
    expect(retentionClass(at("2026-04-09T20:30:00Z"), { yearly: at("2026-04-01T20:30:00Z") })).toBe("daily");
    // A new financial year starts on 1 April (Indian time): the copy at 00:30 IST on 1 April is the new year's.
    expect(retentionClass(at("2027-03-31T19:00:00Z"), { yearly: at("2026-04-02T20:30:00Z"), monthly: at("2027-03-01T20:30:00Z") })).toBe("yearly");
    // A last-year monthly copy does not count for this month.
    expect(retentionClass(at("2027-01-05T10:00:00Z"), { yearly: at("2026-04-02T20:30:00Z"), monthly: at("2026-12-01T20:30:00Z") })).toBe("monthly");
  });
});

describe("upload", () => {
  const cfg = { endpoint: "https://s3.example.test/", bucket: "books", region: "ap-south-1", accessKeyId: "AKIDEXAMPLE", secretAccessKey: "secret", prefix: "erp/" };

  it("puts the object with object lock, Content-MD5 and the payload hash, signed", async () => {
    const body = Buffer.from("sealed backup bytes");
    const sent: { url: string; init: { method: string; headers: Record<string, string>; body: Uint8Array } }[] = [];
    const fetch = (async (url: string, init: never) => { sent.push({ url, init }); return new Response("", { status: 200 }); }) as never;
    const until = new Date("2034-12-08T20:30:00Z");
    const r = await putObject(cfg, "t1/yearly/b 1.vbk", body, { retainUntil: until, now: new Date("2026-12-08T20:30:00Z"), fetch });
    expect(r.key).toBe("erp/t1/yearly/b 1.vbk");
    expect(sent).toHaveLength(1);
    const { url, init } = sent[0]!;
    expect(url).toBe("https://s3.example.test/books/erp/t1/yearly/b%201.vbk");
    expect(init.method).toBe("PUT");
    expect(init.headers["x-amz-object-lock-mode"]).toBe("COMPLIANCE");
    expect(init.headers["x-amz-object-lock-retain-until-date"]).toBe("2034-12-08T20:30:00.000Z");
    expect(init.headers["content-md5"]).toBe(createHash("md5").update(body).digest("base64"));
    expect(init.headers["x-amz-content-sha256"]).toBe(createHash("sha256").update(body).digest("hex"));
    expect(init.headers["x-amz-date"]).toBe("20261208T203000Z");
    expect(init.headers.authorization).toMatch(/^AWS4-HMAC-SHA256 Credential=AKIDEXAMPLE\/20261208\/ap-south-1\/s3\/aws4_request,SignedHeaders=content-md5;content-type;host;x-amz-content-sha256;x-amz-date;x-amz-object-lock-mode;x-amz-object-lock-retain-until-date,Signature=[0-9a-f]{64}$/);
    expect(Buffer.from(init.body).equals(body)).toBe(true);
  });

  it("fails loudly when the bucket refuses", async () => {
    const fetch = (async () => new Response("<Error/>", { status: 403 })) as never;
    await expect(putObject(cfg, "k", Buffer.from("x"), { retainUntil: new Date(), fetch })).rejects.toThrow("s3_put_failed_403");
  });

  it("is configured from the environment, all or nothing", () => {
    expect(s3ConfigFromEnv({})).toBeNull();
    const full = { BACKUP_S3_ENDPOINT: "https://s3.example.test", BACKUP_S3_BUCKET: "b", BACKUP_S3_REGION: "ap-south-1", BACKUP_S3_ACCESS_KEY_ID: "a", BACKUP_S3_SECRET_ACCESS_KEY: "s" };
    expect(s3ConfigFromEnv(full)).toMatchObject({ endpoint: "https://s3.example.test", bucket: "b", prefix: "" });
    expect(() => s3ConfigFromEnv({ ...full, BACKUP_S3_SECRET_ACCESS_KEY: "" })).toThrow("BACKUP_S3_SECRET_ACCESS_KEY");
  });
});
