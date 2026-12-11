import { randomBytes } from "node:crypto";
import { and, eq, gt, isNull, ne, sql } from "drizzle-orm";
import type { FastifyInstance, FastifyReply } from "fastify";
import { z } from "zod";
import { tables, tenantsForUser, withTenant, type Db, type Tx } from "@varchasv/db";
import { isValidStateCode } from "@varchasv/domain";
import { READY_LOCALES } from "@varchasv/i18n/locales";
import { demoOpen, env, secureCookies } from "../env.js";
import { audit } from "../lib/audit.js";
import { grantStepUp } from "../lib/stepup.js";
import { conflict, forbidden, HttpError, unauthorized } from "../lib/errors.js";
import { hashPassword, needsRehash, verifyPassword } from "../lib/password.js";
import type { Mailer } from "../lib/mailer.js";
import { SESSION_COOKIE, createSession, hashToken } from "../lib/session.js";
import { requireTenant } from "../plugins/auth.js";
import { checkBusinessInput, signup } from "../services/onboarding.js";
import { calendarDate } from "../lib/validation.js";

const Locale = z.string().refine((l) => READY_LOCALES.includes(l), "unsupported_locale");

const SignupBody = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.email().max(200),
  password: z.string().min(8).max(200),
  businessName: z.string().trim().min(2).max(150),
  stateCode: z.string().refine(isValidStateCode, "invalid_state"),
  gstin: z.string().trim().max(15).optional().transform((v) => (v ? v : undefined)),
  industry: z.enum(["general", "apparel", "trading", "manufacturing", "retail", "services"]).optional(),
  locale: Locale.optional(),
  booksFrom: calendarDate().optional(),
});

const LoginBody = z.object({
  email: z.email(),
  password: z.string().min(1).max(200),
  /** The offline app has no cookie jar; it asks for the session token in the response body. */
  client: z.enum(["web", "app"]).default("web"),
});

// Checked against when the email is unknown, so a login costs the same time either way.
const dummyHashPromise = hashPassword("timing-equaliser");

const RESET_TTL_MINUTES = 60;
const SIGNUP_TTL_HOURS = 24;
const NewPassword = z.string().min(8).max(200);

/**
 * CS-005: a password change or reset is recorded in every business the user belongs to, in the same transaction as
 * the change. Only that it happened and how; never the hash. The tenant setting is transaction-local, so it is set
 * per business before each row (audit_log is row-level secured).
 */
async function auditCredential(tx: Tx, userId: string, how: "changed" | "reset", ip: string) {
  const rows = await tx.execute<{ tenant_id: string }>(sql`select tenant_id from user_tenants(${userId})`);
  for (const r of rows) {
    await tx.execute(sql`select set_config('app.tenant_id', ${r.tenant_id}, true)`);
    await audit(tx, { tenantId: r.tenant_id, userId, action: "update", entity: "user", entityId: userId, after: { password: how }, ip });
  }
}

export async function authRoutes(app: FastifyInstance, { db, mailer }: { db: Db; mailer: Mailer }) {
  const setCookie = (reply: FastifyReply, token: string, expires: Date) =>
    reply.setCookie(SESSION_COOKIE, token, { path: "/", httpOnly: true, sameSite: "lax", secure: secureCookies, expires });

  /**
   * DEV-019 (owner decision, 8 Dec 2026): sign-up must not tell anyone whether an address already has an account. The
   * answer is the same for both (202, no session), and both cost the same work (the password is hashed and one email is
   * sent either way). A new address is mailed a link that finishes the sign-up (/auth/signup/confirm); nothing is
   * created until it is opened, so an address cannot be squatted and no password typed here can sign in before then.
   * A known address is mailed a note telling its real owner that someone tried, and how to sign in or reset the password;
   * the account itself is not touched. What was typed is still checked first: that says nothing about who has an account.
   */
  app.post("/auth/signup", { config: { rateLimit: { max: 10, timeWindow: "1 hour" } } }, async (req, reply) => {
    const body = SignupBody.parse(req.body);
    checkBusinessInput(body);
    const email = body.email.trim();
    const passwordHash = await hashPassword(body.password);
    const [user] = await db.select({ name: tables.users.name, email: tables.users.email }).from(tables.users).where(sql`lower(${tables.users.email}) = lower(${email})`).limit(1);
    if (user) {
      await mailer.send({
        to: user.email,
        subject: "Someone tried to sign up with your email address",
        text: `Hello ${user.name},

Someone just tried to create a Varchasv account with this email address. It already has an account, so nothing was created and nothing about your account changed.

If it was you, sign in at ${env.WEB_ORIGIN}/login. If you have forgotten your password, choose a new one at ${env.WEB_ORIGIN}/forgot-password.

If it was not you, you can ignore this email.`,
      });
    } else {
      const token = randomBytes(32).toString("base64url");
      const { password: _password, ...details } = body;
      await db.insert(tables.signupRequests).values({ tokenHash: hashToken(token), email, passwordHash, details, expiresAt: new Date(Date.now() + SIGNUP_TTL_HOURS * 3_600_000) });
      await mailer.send({
        to: email,
        subject: "Confirm your email to finish signing up for Varchasv",
        text: `Hello ${body.name},

To finish creating ${body.businessName} on Varchasv, confirm this is your email address by opening:
${env.WEB_ORIGIN}/signup/confirm/${token}

The link works once and expires in ${SIGNUP_TTL_HOURS} hours. If you did not ask for this, ignore this email and nothing will be created.`,
      });
    }
    return reply.code(202).send({ ok: true, next: "check_email" });
  });

  /** Finishes a sign-up from the emailed link: makes the user and the business, and signs them in. The link works once. */
  app.post("/auth/signup/confirm", { config: { rateLimit: { max: 10, timeWindow: "5 minutes" } } }, async (req, reply) => {
    const { token } = z.object({ token: z.string().min(20).max(100) }).parse(req.body);
    const tokenHash = hashToken(token);
    const [pending] = await db.update(tables.signupRequests).set({ usedAt: new Date() })
      .where(and(eq(tables.signupRequests.tokenHash, tokenHash), isNull(tables.signupRequests.usedAt), gt(tables.signupRequests.expiresAt, new Date())))
      .returning();
    if (!pending) throw new HttpError(400, "invalid_or_expired_link");
    let result;
    try {
      result = await signup(db, { ...(pending.details as Omit<z.infer<typeof SignupBody>, "password">), email: pending.email }, pending.passwordHash);
    } catch (e) {
      // Not made after all: the link may be used again once the cause is put right.
      await db.update(tables.signupRequests).set({ usedAt: null }).where(eq(tables.signupRequests.tokenHash, tokenHash));
      if (e instanceof HttpError) throw e;
      // The address gained an account between the request and the click. Whoever holds the link controls the mailbox,
      // so saying so here reveals nothing to a stranger.
      if ((e as { cause?: { code?: string } }).cause?.code === "23505" || (e as { code?: string }).code === "23505") throw conflict("email_taken");
      throw e;
    }
    const s = await createSession(db, result.userId, result.tenantId, { userAgent: req.headers["user-agent"], ip: req.ip });
    setCookie(reply, s.token, s.expiresAt);
    return reply.code(201).send({ tenantId: result.tenantId, companyId: result.companyId });
  });

  app.post("/auth/login", { config: { rateLimit: { max: 10, timeWindow: "5 minutes" } } }, async (req, reply) => {
    const body = LoginBody.parse(req.body);
    const [user] = await db
      .select()
      .from(tables.users)
      .where(sql`lower(${tables.users.email}) = lower(${body.email.trim()})`)
      .limit(1);
    const ok = await verifyPassword(body.password, user?.passwordHash ?? (await dummyHashPromise));
    if (!user || !ok) throw new HttpError(401, "invalid_credentials");
    // QA-D-012: an account still on the older, cheaper hash is moved to the current cost now that the password is known.
    // Only if the row still holds the hash just checked, so a password changed meanwhile is never overwritten.
    if (needsRehash(user.passwordHash)) {
      const upgraded = await hashPassword(body.password);
      await db.update(tables.users).set({ passwordHash: upgraded }).where(and(eq(tables.users.id, user.id), eq(tables.users.passwordHash, user.passwordHash)));
    }

    const memberships = await tenantsForUser(db, user.id);
    const tenantId = memberships[0]?.tenantId ?? null;
    const s = await createSession(db, user.id, tenantId, { userAgent: req.headers["user-agent"], ip: req.ip });
    if (tenantId) {
      await withTenant(db, tenantId, (tx) => audit(tx, { tenantId, userId: user.id, action: "login", entity: "user", entityId: user.id, ip: req.ip }));
    }
    if (body.client === "app") return { tenants: memberships, tenantId, token: s.token, expiresAt: s.expiresAt, user: { id: user.id, name: user.name, email: user.email } };
    setCookie(reply, s.token, s.expiresAt);
    return { tenants: memberships, tenantId };
  });

  // Open demo only: sign in as the configured demo account with no password, so a public demo site needs no
  // login screen. Disabled (404) unless DEMO_OPEN=true, which a real deployment never sets.
  app.post("/auth/demo", { config: { rateLimit: { max: 60, timeWindow: "1 minute" } } }, async (req, reply) => {
    if (!demoOpen) throw new HttpError(404, "not_found");
    const [user] = await db
      .select()
      .from(tables.users)
      .where(sql`lower(${tables.users.email}) = lower(${env.DEMO_EMAIL.trim()})`)
      .limit(1);
    if (!user) throw new HttpError(503, "demo_unavailable");
    const memberships = await tenantsForUser(db, user.id);
    const tenantId = memberships[0]?.tenantId ?? null;
    const s = await createSession(db, user.id, tenantId, { userAgent: req.headers["user-agent"], ip: req.ip });
    setCookie(reply, s.token, s.expiresAt);
    return { tenants: memberships, tenantId };
  });

  app.post("/auth/logout", async (req, reply) => {
    if (req.auth) await db.delete(tables.sessions).where(eq(tables.sessions.tokenHash, req.auth.sessionHash));
    reply.clearCookie(SESSION_COOKIE, { path: "/" });
    return { ok: true };
  });

  app.get("/auth/me", async (req) => {
    if (!req.auth) throw unauthorized();
    const tenants = await tenantsForUser(db, req.auth.user.id);
    return {
      user: req.auth.user,
      tenantId: req.auth.tenantId,
      role: req.auth.role,
      permissions: [...req.auth.permissions].sort(),
      warehouseScope: req.auth.warehouseScope,
      tenants,
    };
  });

  // "My Menu": the screens this user pinned in this business, in their order (null: the app's default set).
  app.get("/me/menu", async (req) => {
    const auth = requireTenant(req);
    const [m] = await withTenant(db, auth.tenantId, (tx) => tx.select({ menu: tables.memberships.menu }).from(tables.memberships).where(eq(tables.memberships.userId, auth.user.id)));
    return { items: m?.menu ?? null };
  });
  app.put("/me/menu", async (req) => {
    const auth = requireTenant(req);
    const { items } = z.object({ items: z.array(z.string().regex(/^\/[a-z0-9/?=&_-]{1,119}$/, "invalid_link")).max(48).nullable() }).parse(req.body);
    const menu = items ? [...new Set(items)] : null;
    await withTenant(db, auth.tenantId, (tx) => tx.update(tables.memberships).set({ menu }).where(eq(tables.memberships.userId, auth.user.id)));
    return { items: menu };
  });

  app.post("/auth/switch", async (req) => {
    if (!req.auth) throw unauthorized();
    const { tenantId } = z.object({ tenantId: z.uuid() }).parse(req.body);
    const tenants = await tenantsForUser(db, req.auth.user.id);
    if (!tenants.some((t) => t.tenantId === tenantId)) throw forbidden("not_a_member");
    await db.update(tables.sessions).set({ tenantId }).where(eq(tables.sessions.tokenHash, req.auth.sessionHash));
    return { tenantId };
  });

  app.patch("/auth/me", async (req) => {
    if (!req.auth) throw unauthorized();
    const body = z.object({ name: z.string().trim().min(2).max(100).optional(), locale: Locale.optional() }).parse(req.body);
    await db.update(tables.users).set(body).where(eq(tables.users.id, req.auth.user.id));
    return { ok: true };
  });

  /** Lock screen: checks the signed-in user's password without changing anything. Rate limited like a login. */
  app.post("/auth/unlock", { config: { rateLimit: { max: 10, timeWindow: "5 minutes" } } }, async (req) => {
    if (!req.auth) throw unauthorized();
    const { password } = z.object({ password: z.string().min(1).max(200) }).parse(req.body);
    const [user] = await db.select({ hash: tables.users.passwordHash }).from(tables.users).where(eq(tables.users.id, req.auth.user.id));
    if (!user || !(await verifyPassword(password, user.hash))) throw new HttpError(400, "wrong_password");
    return { ok: true };
  });

  /** Confirms the password for a few minutes so high-risk actions (reopening a month, approving a write-down, revoking a device) will go through. */
  app.post("/auth/step-up", { config: { rateLimit: { max: 10, timeWindow: "5 minutes" } } }, async (req) => {
    if (!req.auth) throw unauthorized();
    const { password } = z.object({ password: z.string().min(1).max(200) }).parse(req.body);
    const [user] = await db.select({ hash: tables.users.passwordHash }).from(tables.users).where(eq(tables.users.id, req.auth.user.id));
    if (!user || !(await verifyPassword(password, user.hash))) throw new HttpError(400, "wrong_password");
    const until = await grantStepUp(db, req.auth.sessionHash);
    return { ok: true, until: until.toISOString() };
  });

  /** Change password while signed in; every other session of this user is signed out. */
  app.post("/auth/password", { config: { rateLimit: { max: 10, timeWindow: "5 minutes" } } }, async (req) => {
    if (!req.auth) throw unauthorized();
    const body = z.object({ current: z.string().min(1).max(200), next: NewPassword }).parse(req.body);
    const [user] = await db.select({ hash: tables.users.passwordHash }).from(tables.users).where(eq(tables.users.id, req.auth.user.id));
    if (!user || !(await verifyPassword(body.current, user.hash))) throw new HttpError(400, "wrong_password");
    const passwordHash = await hashPassword(body.next);
    const { id: userId } = req.auth.user, { sessionHash } = req.auth;
    await db.transaction(async (tx) => {
      await tx.update(tables.users).set({ passwordHash }).where(eq(tables.users.id, userId));
      await tx.delete(tables.sessions).where(and(eq(tables.sessions.userId, userId), ne(tables.sessions.tokenHash, sessionHash)));
      await auditCredential(tx, userId, "changed", req.ip);
    });
    return { ok: true };
  });

  /** Emails a one-time reset link. Answers the same whether or not the address has an account. */
  app.post("/auth/password/forgot", { config: { rateLimit: { max: 5, timeWindow: "15 minutes" } } }, async (req) => {
    const { email } = z.object({ email: z.email().max(200) }).parse(req.body);
    const [user] = await db.select().from(tables.users).where(sql`lower(${tables.users.email}) = lower(${email.trim()})`).limit(1);
    if (user) {
      const token = randomBytes(32).toString("base64url");
      await db.insert(tables.passwordResets).values({ tokenHash: hashToken(token), userId: user.id, expiresAt: new Date(Date.now() + RESET_TTL_MINUTES * 60_000) });
      const link = `${env.WEB_ORIGIN}/reset-password/${token}`;
      await mailer.send({
        to: user.email,
        subject: "Reset your Varchasv password",
        text: `Hello ${user.name},

Someone asked to reset the password for this email address. To choose a new password, open:
${link}

The link works once and expires in ${RESET_TTL_MINUTES} minutes. If you didn't ask for this, ignore this email; your password stays the same.`,
      });
    }
    return { ok: true };
  });

  /** Sets a new password from a reset link, then signs the user out everywhere. */
  app.post("/auth/password/reset", { config: { rateLimit: { max: 10, timeWindow: "5 minutes" } } }, async (req) => {
    const body = z.object({ token: z.string().min(20).max(100), password: NewPassword }).parse(req.body);
    const tokenHash = hashToken(body.token);
    // Hashed before the transaction so the link's row is not held locked through a slow hash, and so a
    // good token and a spent one cost the same time.
    const passwordHash = await hashPassword(body.password);
    const spent = await db.transaction(async (tx) => {
      // Claiming the link is the same statement that checks it, and the returned row is what says this
      // request won it. Reading first and updating after let several requests arriving together each
      // believe the link was unused, so all of them set a password and answered ok.
      const [reset] = await tx.update(tables.passwordResets).set({ usedAt: new Date() })
        .where(and(eq(tables.passwordResets.tokenHash, tokenHash), isNull(tables.passwordResets.usedAt), gt(tables.passwordResets.expiresAt, new Date())))
        .returning();
      if (!reset) return false;
      await tx.update(tables.users).set({ passwordHash }).where(eq(tables.users.id, reset.userId));
      // Using one link spends every outstanding link for this user.
      await tx.update(tables.passwordResets).set({ usedAt: new Date() }).where(and(eq(tables.passwordResets.userId, reset.userId), isNull(tables.passwordResets.usedAt)));
      await tx.delete(tables.sessions).where(eq(tables.sessions.userId, reset.userId));
      await auditCredential(tx, reset.userId, "reset", req.ip);
      return true;
    });
    if (!spent) throw new HttpError(400, "invalid_or_expired_link");
    return { ok: true };
  });
}
