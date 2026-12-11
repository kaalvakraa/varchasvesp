import { createHash, createHmac } from "node:crypto";

/**
 * CS-007: an S3-compatible bucket with object lock, for backups and the daily audit anchor. There is no AWS SDK in this
 * project, so a PutObject is signed here with AWS Signature Version 4 (node:crypto) and sent with fetch. Path-style
 * addressing (endpoint/bucket/key), which every S3-compatible store accepts.
 *
 * Configured from the environment, all or nothing:
 *   BACKUP_S3_ENDPOINT, BACKUP_S3_BUCKET, BACKUP_S3_REGION, BACKUP_S3_ACCESS_KEY_ID, BACKUP_S3_SECRET_ACCESS_KEY,
 *   and optionally BACKUP_S3_PREFIX (a folder inside the bucket). The bucket must have object lock enabled.
 */
export interface S3Config { endpoint: string; bucket: string; region: string; accessKeyId: string; secretAccessKey: string; prefix?: string | undefined }

const S3_VARS = ["BACKUP_S3_ENDPOINT", "BACKUP_S3_BUCKET", "BACKUP_S3_REGION", "BACKUP_S3_ACCESS_KEY_ID", "BACKUP_S3_SECRET_ACCESS_KEY"] as const;

/** The bucket, or null when none is configured. A partial configuration is refused rather than half-used. */
export function s3ConfigFromEnv(e: Record<string, string | undefined> = process.env): S3Config | null {
  const set = S3_VARS.filter((k) => (e[k] ?? "").trim() !== "");
  if (!set.length) return null;
  const missing = S3_VARS.filter((k) => !set.includes(k));
  if (missing.length) throw new Error(`backup bucket partly configured: set ${missing.join(", ")}`);
  const prefix = (e.BACKUP_S3_PREFIX ?? "").trim().replace(/^\/+/, "");
  return {
    endpoint: e.BACKUP_S3_ENDPOINT!.trim(), bucket: e.BACKUP_S3_BUCKET!.trim(), region: e.BACKUP_S3_REGION!.trim(),
    accessKeyId: e.BACKUP_S3_ACCESS_KEY_ID!.trim(), secretAccessKey: e.BACKUP_S3_SECRET_ACCESS_KEY!.trim(),
    prefix: prefix && !prefix.endsWith("/") ? `${prefix}/` : prefix,
  };
}

const sha256hex = (data: string | Buffer) => createHash("sha256").update(data).digest("hex");
const hmac = (key: string | Buffer, data: string) => createHmac("sha256", key).update(data, "utf8").digest();

/** RFC 3986 percent-encoding, as SigV4 wants it (unreserved: A-Z a-z 0-9 - _ . ~). */
export const uriEncode = (s: string) => encodeURIComponent(s).replace(/[!'()*]/g, (c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`);

/** kSigning = HMAC(HMAC(HMAC(HMAC("AWS4" + secret, date), region), service), "aws4_request"). */
export function signingKey(secretAccessKey: string, date: string, region: string, service: string): Buffer {
  return hmac(hmac(hmac(hmac(`AWS4${secretAccessKey}`, date), region), service), "aws4_request");
}

export interface SignInput {
  method: string;
  /** The URL with its path already percent-encoded once per segment (as `objectUrl` builds it). */
  url: string;
  /** Headers to sign besides host and x-amz-date, which are added. */
  headers: Record<string, string>;
  payloadHash: string;
  region: string;
  service: string;
  accessKeyId: string;
  secretAccessKey: string;
  now: Date;
}

/** Signature Version 4: the canonical request, the string to sign and the Authorization header. */
export function signV4(input: SignInput) {
  const url = new URL(input.url);
  const amzDate = input.now.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const date = amzDate.slice(0, 8);
  const headers: Record<string, string> = { host: url.host };
  for (const [k, v] of Object.entries(input.headers)) headers[k.toLowerCase()] = String(v).trim().replace(/\s+/g, " ");
  headers["x-amz-date"] = amzDate;
  const names = Object.keys(headers).sort();
  const signedHeaders = names.join(";");
  const query = [...url.searchParams.entries()].map(([k, v]) => [uriEncode(k), uriEncode(v)] as const)
    .sort(([a, x], [b, y]) => (a < b ? -1 : a > b ? 1 : x < y ? -1 : x > y ? 1 : 0)).map(([k, v]) => `${k}=${v}`).join("&");
  const canonicalRequest = [
    input.method.toUpperCase(), url.pathname || "/", query,
    ...names.map((n) => `${n}:${headers[n]}`), "",
    signedHeaders, input.payloadHash,
  ].join("\n");
  const scope = `${date}/${input.region}/${input.service}/aws4_request`;
  const stringToSign = ["AWS4-HMAC-SHA256", amzDate, scope, sha256hex(canonicalRequest)].join("\n");
  const signature = createHmac("sha256", signingKey(input.secretAccessKey, date, input.region, input.service)).update(stringToSign, "utf8").digest("hex");
  const authorization = `AWS4-HMAC-SHA256 Credential=${input.accessKeyId}/${scope},SignedHeaders=${signedHeaders},Signature=${signature}`;
  return { amzDate, canonicalRequest, stringToSign, signature, signedHeaders, authorization, headers };
}

export type Fetch = (url: string, init: { method: string; headers: Record<string, string>; body: Uint8Array }) => Promise<{ ok: boolean; status: number }>;

/**
 * Uploads one object under a COMPLIANCE-mode object lock until `retainUntil`: nobody, the account owner included, can
 * delete or overwrite that version before then. Sends Content-MD5 (the bucket checks the bytes arrived whole) and the
 * SHA-256 of the body (signed). Throws "s3_put_failed_<status>" when the bucket does not accept it.
 */
export async function putObject(cfg: S3Config, key: string, body: Buffer, opts: { retainUntil: Date; contentType?: string; now?: Date; fetch?: Fetch }) {
  const fullKey = `${cfg.prefix ?? ""}${key}`;
  const url = `${cfg.endpoint.replace(/\/+$/, "")}/${uriEncode(cfg.bucket)}/${fullKey.split("/").map(uriEncode).join("/")}`;
  const payloadHash = sha256hex(body);
  const headers: Record<string, string> = {
    "content-type": opts.contentType ?? "application/octet-stream",
    "content-md5": createHash("md5").update(body).digest("base64"),
    "x-amz-content-sha256": payloadHash,
    "x-amz-object-lock-mode": "COMPLIANCE",
    "x-amz-object-lock-retain-until-date": opts.retainUntil.toISOString(),
  };
  const signed = signV4({ method: "PUT", url, headers, payloadHash, region: cfg.region, service: "s3", accessKeyId: cfg.accessKeyId, secretAccessKey: cfg.secretAccessKey, now: opts.now ?? new Date() });
  const send = opts.fetch ?? (globalThis.fetch as unknown as Fetch);
  const { host: _host, ...sendHeaders } = signed.headers;
  const res = await send(url, { method: "PUT", headers: { ...sendHeaders, authorization: signed.authorization }, body: new Uint8Array(body) });
  if (!res.ok) throw new Error(`s3_put_failed_${res.status}`);
  return { key: fullKey, url, retainUntil: opts.retainUntil };
}

// ---- retention (CS-007): daily 35 days, monthly 12 months, yearly 8 years -------------------------------------------

export type RetentionClass = "daily" | "monthly" | "yearly";

/** The lock end for an object of each class, from when it was made. Eight years for the books: s.128(5) Companies Act. */
export function retainUntil(cls: RetentionClass, now: Date): Date {
  const d = new Date(now.getTime());
  if (cls === "daily") d.setUTCDate(d.getUTCDate() + 35);
  else if (cls === "monthly") d.setUTCMonth(d.getUTCMonth() + 12);
  else d.setUTCFullYear(d.getUTCFullYear() + 8);
  return d;
}

/** The date in India (IST, UTC+5:30), which is what "this month" and "this financial year" mean for the business. */
const indiaDate = (d: Date) => new Date(d.getTime() + 330 * 60_000).toISOString().slice(0, 10);
const financialYear = (isoDate: string) => {
  const y = Number(isoDate.slice(0, 4));
  return Number(isoDate.slice(5, 7)) >= 4 ? y : y - 1;
};

/**
 * Which class a new copy belongs to, given when the last yearly and monthly copies were made: the first copy of a
 * financial year (April to March) is the yearly one, the first of a calendar month the monthly one (a yearly copy
 * counts as its month's), and the rest are daily.
 */
export function retentionClass(now: Date, last: { yearly?: Date | null; monthly?: Date | null }): RetentionClass {
  const today = indiaDate(now);
  if (!last.yearly || financialYear(indiaDate(last.yearly)) !== financialYear(today)) return "yearly";
  const month = today.slice(0, 7);
  if ([last.yearly, last.monthly].some((d) => d && indiaDate(d).slice(0, 7) === month)) return "daily";
  return "monthly";
}
