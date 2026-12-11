import { describe, expect, it } from "vitest";
import { LogMailer } from "../src/lib/mailer.js";

// With no mail server configured the log mailer stands in for delivery. It used to write the whole
// message body to the log, so password reset links and payslip figures were left in plain text in
// the application log. It records that a message went out, not what was in it.

describe("the log mailer keeps message bodies out of the log", () => {
  it("logs the recipient and subject but not the body", async () => {
    const lines: string[] = [];
    const mailer = new LogMailer((msg) => lines.push(msg));

    await mailer.send({
      to: "meena@example.test",
      subject: "Reset your password",
      text: "Open https://books.example.test/reset-password/super-secret-token-value to choose a new password.",
    });

    expect(lines).toHaveLength(1);
    expect(lines[0]).toContain("meena@example.test");
    expect(lines[0]).toContain("Reset your password");
    expect(lines[0]).not.toContain("super-secret-token-value");
    expect(lines[0]).not.toContain("reset-password");
  });

  it("still keeps the whole message in memory, which the tests read", async () => {
    const mailer = new LogMailer(() => {});
    await mailer.send({ to: "a@example.test", subject: "Payslip", text: "Net pay 42,000.00" });

    expect(mailer.sent.at(-1)).toMatchObject({ to: "a@example.test", text: "Net pay 42,000.00" });
  });
});
