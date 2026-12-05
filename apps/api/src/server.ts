import { env } from "./env.js";
import { createRuntime } from "./runtime.js";
import { sealAllTenants } from "./services/auditchain.js";
import { runDueBackups } from "./services/backups.js";
import { runDueScheduledChanges } from "./services/scheduledchanges.js";
import { runDueReports } from "./services/reportbuilder.js";
import { demoPush, demoSms } from "./integrations/channels.js";
import { messenger } from "./integrations/messaging.js";
import { runDueComms } from "./services/comms.js";
import { runDueReminders } from "./services/commreminders.js";
import { runDueConsigneeStatements } from "./services/consignment.js";
import { runLapsedHoldSweep } from "./services/reservations.js";
import { runDueChecks } from "./services/checkruns.js";

const { app, db, mailer, close } = await createRuntime();

// Scheduled reports: once a minute, send whatever is due (one pass at a time).
let busy = false;
let draining = false;
// Each job is run on its own: one job failing (a provider, a partial delivery, a bad record) is logged and the rest still run, so unrelated scheduled work is not lost.
const job = async (name: string, run: () => Promise<number | void>) => {
  try {
    const n = await run();
    if (n) app.log.info({ [name]: n }, `${name} run`);
  } catch (err) {
    app.log.error({ err, job: name }, "scheduled job failed");
  }
};
const scheduler = setInterval(async () => {
  if (busy) return;
  busy = true;
  const hourIST = new Date(Date.now() + 330 * 60_000).getUTCHours();
  try {
    await job("scheduledReports", () => runDueReports(db, mailer));
    await job("scheduledChanges", () => runDueScheduledChanges(db));
    await job("stockHoldsReleased", () => runLapsedHoldSweep(db));
    // The record checks run once a night, in the 3 o'clock hour (Indian time); a business already run in the last day is skipped.
    if (hourIST === 3) await job("recordChecks", () => runDueChecks(db));
    await job("scheduledBackups", () => runDueBackups(db, mailer));
    // Reminders go out in the 10 o'clock hour (Indian time); each carries a key, so a run twice in the hour sends nothing twice.
    if (hourIST === 10) await job("remindersQueued", () => runDueReminders(db));
    await job("consigneeStatements", () => runDueConsigneeStatements(db, mailer));
    await job("auditSealed", () => sealAllTenants(db));
  } finally {
    busy = false;
  }
}, 60_000);

const outbox = setInterval(async () => {
  if (draining) return;
  draining = true;
  try { await job("messagesSent", () => runDueComms(db, { whatsapp: messenger, sms: demoSms, push: demoPush, email: mailer })); }
  finally { draining = false; }
}, 5_000);

const shutdown = async () => {
  clearInterval(scheduler);
  clearInterval(outbox);
  await app.close();
  await close();
  process.exit(0);
};
process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

await app.listen({ port: env.API_PORT, host: env.API_HOST });
