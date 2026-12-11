import { describe, expect, it } from "vitest";
import { LogMailer } from "../src/lib/mailer.js";
import { safeError } from "../src/lib/logsafe.js";

// DEV-003. A 500 used to be logged as `req.log.error(err)`. Drizzle builds its message as
// "Failed query: <sql>\nparams: <the bound values>" and keeps those values on a `params` property too, so
// every value the statement carried — a password hash, a sealed bank account, somebody's pay — went into the
// log in full. The Postgres error underneath adds `detail`, which quotes the offending value back
// ("Key (email)=(someone@example.com) already exists").
//
// What the log needs is the shape of the failure: which statement, which SQLSTATE, which constraint. None of
// that requires a single value.

/** A DrizzleQueryError as drizzle-orm/errors.js builds it, wrapping a node-postgres error. */
function drizzleError() {
  const pg = Object.assign(new Error(`duplicate key value violates unique constraint "accounts_tenant_name_uq"`), {
    code: "23505", constraint: "accounts_tenant_name_uq", table: "accounts", schema: "public", routine: "_bt_check_unique",
    detail: "Key (tenant_id, name)=(67b50261-acc0-4347-baaa-8d2c896ea73f, Hold Default Supplier) already exists.",
  });
  const query = "insert into accounts (tenant_id, name, bank) values ($1, $2, $3)";
  const params = ["67b50261-acc0-4347-baaa-8d2c896ea73f", "Hold Default Supplier", '{"accountNumber":"1111222233"}'];
  return Object.assign(new Error(`Failed query: ${query}\nparams: ${params}`), { query, params, cause: pg });
}

const text = (v: unknown) => JSON.stringify(v);

describe("what a failed statement is allowed to put in the log", () => {
  it("keeps no bound value, from the message, the property or the cause", () => {
    const safe = text(safeError(drizzleError()));

    expect(safe).not.toContain("1111222233");
    expect(safe).not.toContain("Hold Default Supplier");
    expect(safe).not.toContain("67b50261");
    expect(safe).not.toContain("params:");
    expect(safe).not.toContain("Key (tenant_id");
  });

  it("keeps what the failure actually was", () => {
    const safe = safeError(drizzleError());

    expect(safe).toMatchObject({ sqlState: "23505", constraint: "accounts_tenant_name_uq", table: "accounts" });
    // The statement itself is placeholders only, so it stays: it is how you find the code that ran.
    expect(safe.msg).toContain("insert into accounts");
    expect(safe.msg).not.toContain("params");
  });

  it("passes an ordinary error through with its message and stack", () => {
    const safe = safeError(new TypeError("cannot read properties of undefined"));

    expect(safe).toMatchObject({ name: "TypeError", msg: "cannot read properties of undefined" });
    expect(safe.stack).toContain("logsafe.test");
  });

  it("redacts a value that arrives as a token or a password, whatever the shape", () => {
    const safe = text(safeError(Object.assign(new Error("boom"), {
      token: "ZmFrZS1yZXNldC10b2tlbi0zMi1jaGFycw", password: "correct horse battery", passphrase: "x", DATABASE_URL: "postgres://u:p@h/db",
    })));

    expect(safe).not.toContain("ZmFrZS1yZXNldC10b2tlbi0zMi1jaGFycw");
    expect(safe).not.toContain("correct horse battery");
    expect(safe).not.toContain("postgres://");
  });

  it("survives what is thrown that is not an error at all", () => {
    expect(safeError("just a string")).toMatchObject({ name: "NonError" });
    expect(safeError(null)).toMatchObject({ name: "NonError" });
  });
});

describe("what a mail is allowed to put in the log", () => {
  // The other half of DEV-003: with SMTP_URL unset — the documented default in .env.example — every mail was
  // written to the log in full. That meant live password-reset links (a credential for 60 minutes) and
  // payslips, which carry someone's net pay and deductions, sitting in plain text for anyone with log access.
  it("names the recipient and the subject, and keeps the body out", async () => {
    const lines: string[] = [];
    const mailer = new LogMailer((m) => lines.push(m));
    const token = "ZmFrZS1yZXNldC10b2tlbi0zMi1jaGFycw";

    await mailer.send({ to: "clerk@example.com", subject: "Reset your password", text: `Open https://erp.example.com/reset/${token} within 60 minutes.` });
    await mailer.send({ to: "worker@example.com", subject: "Payslip for March", text: "Net pay: Rs 42,318.00\n  Income tax (TDS): Rs 1,250.00" });

    const logged = lines.join("\n");
    expect(logged).toContain("clerk@example.com");
    expect(logged).toContain("Reset your password");
    expect(logged).not.toContain(token);
    expect(logged).not.toContain("42,318");
    expect(logged).not.toContain("Net pay");
    // The whole message is still there for the tests that assert on what was sent.
    expect(mailer.sent.at(-1)!.text).toContain("Net pay");
  });
});
