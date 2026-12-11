/**
 * What a failure is allowed to put in the log (DEV-003).
 *
 * A 500 used to be logged as the error itself. Drizzle builds its message as "Failed query: <sql>\nparams:
 * <the bound values>" and keeps those values on a `params` property as well, so every value the statement
 * carried went into the log in full: a password hash, a sealed bank account, somebody's pay. The Postgres
 * error underneath adds `detail`, which quotes the offending value straight back ("Key (email)=(someone@
 * example.com) already exists").
 *
 * Support needs none of that. It needs which statement ran, which SQLSTATE came back, and which constraint
 * or column the server named — all of which are structure, not data. The statement itself is kept because it
 * is placeholders ($1, $2) and is how you find the code that ran.
 */

/** Keys whose value is a credential or a payload of values, whatever the error carrying them. */
const NEVER_LOG = /^(params|parameters|values|detail|where|hint|internalquery|query_params|token|tokens|password|passphrase|secret|apikey|api_key|authorization|cookie|body|text)$/i;

/** Keys whose value is a connection string or similar: named, never printed. */
const NEVER_LOG_SUFFIX = /(key|secret|token|password|url)$/i;

/** Fields a Postgres or Drizzle error carries that say what failed without saying what with. */
const SHAPE = ["constraint", "table", "column", "schema", "routine", "dataType", "severity"] as const;

export interface SafeError {
  name: string;
  msg: string;
  sqlState?: string;
  stack?: string;
  [field: string]: unknown;
}

/** Everything from "params:" onward, which is the bound values, and nothing of the statement itself. */
const stripParams = (message: string) => message.split(/\n?\s*params:/i)[0]!.trim();

export function safeError(err: unknown): SafeError {
  if (!(err instanceof Error)) return { name: "NonError", msg: typeof err === "string" ? stripParams(err) : String(err === null ? "null" : typeof err) };

  const out: SafeError = { name: err.name, msg: stripParams(err.message) };
  // A stack opens with the message it was built from, so the bound values are in there a second time. Keep
  // the frames, which are the useful part, and put back only the message that has already been cleaned.
  if (err.stack) {
    const frames = err.stack.split("\n").filter((l) => /^\s+at /.test(l)).slice(0, 12);
    out.stack = [`${err.name}: ${out.msg}`, ...frames].join("\n");
  }

  // The SQLSTATE and the named structure, from the error or from the driver error it wraps.
  for (const level of [err as unknown as Record<string, unknown>, (err as { cause?: unknown }).cause as Record<string, unknown> | undefined]) {
    if (!level || typeof level !== "object") continue;
    const code = level["code"];
    if (typeof code === "string" && out.sqlState === undefined) out.sqlState = code;
    for (const f of SHAPE) if (typeof level[f] === "string" && out[f] === undefined) out[f] = level[f];
  }

  // Anything else the error was given gets through only if its name does not mark it as a value or a
  // credential, and only as a scalar — an object or array is where a payload of values hides.
  for (const [k, v] of Object.entries(err as unknown as Record<string, unknown>)) {
    if (k === "code" || k === "cause" || k === "stack" || k === "message" || SHAPE.includes(k as (typeof SHAPE)[number])) continue;
    if (NEVER_LOG.test(k) || NEVER_LOG_SUFFIX.test(k)) { out[k] = "<redacted>"; continue; }
    if (v === null || ["string", "number", "boolean"].includes(typeof v)) out[k] = typeof v === "string" ? stripParams(v) : v;
    else out[k] = "<redacted>";
  }
  return out;
}
