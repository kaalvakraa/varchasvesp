/**
 * Routes anyone may call without signing in: sign-in itself, invitations and password resets by
 * one-time token, and stateless helpers that touch no business data. Every other route must answer
 * 401 to an anonymous caller (test/security.test.ts checks all of them).
 */
export const PUBLIC_ROUTES = new Set([
  "GET /",
  "GET /health",
  "POST /auth/signup",
  // DEV-019: finishing a sign-up from the link mailed to the address; by one-time token that expires.
  "POST /auth/signup/confirm",
  "POST /auth/login",
  "POST /auth/logout",
  "POST /auth/password/forgot",
  "POST /auth/password/reset",
  "GET /invitations/lookup/:token",
  "POST /invitations/accept",
  "GET /meta/states",
  "POST /tools/gstin",
  "POST /tools/gst",
  // A shared catalogue: read-only, by an unguessable token that expires (services/catalogue.ts).
  "GET /public/catalogue/:token",
  "GET /public/catalogue/:token/files/:fileId",
  // A bill, invoice or statement sent on WhatsApp: read-only, by an unguessable token that expires (services/sharing.ts).
  "GET /public/documents/:token",
  // A supplier answering a request for quotation on their own link: an unguessable token that expires, covers one request for one supplier, shows only that request's
  // lines and the supplier's own answers, and can be used to answer once (services/rfq.ts). Both calls are rate limited.
  "GET /public/rfq/:token",
  "POST /public/rfq/:token",
  // An attendance machine pushing punches (ZKTeco ADMS protocol). It carries no login: the serial number of a registered machine says which
  // business it belongs to, an unknown serial stores nothing, and only punches for people the business has enrolled change any attendance.
  // A serial is printed on the machine, so it identifies but does not authenticate (QA-D-002): a machine can be pinned to the address it
  // pushes from (attendance_devices.allowed_ip), and every stored batch is audited with its address. Pinning is opt-in per machine.
  "GET /iclock/cdata",
  "POST /iclock/cdata",
  "GET /iclock/getrequest",
  "POST /iclock/devicecmd",
  // A messaging provider calling back with delivery receipts and STOP replies. Each call is signed with a shared secret (services/commwebhooks.ts);
  // with no secret configured the endpoints refuse everything, and a valid call can only mark a known message delivered or failed, or opt a number out.
  "GET /webhooks/whatsapp",
  "POST /webhooks/whatsapp",
  "POST /webhooks/sms",
]);
