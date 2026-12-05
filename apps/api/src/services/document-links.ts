import { randomBytes } from "node:crypto";
import { tables, type Tx } from "@varchasv/db";
import { hashToken } from "../lib/session.js";
import { badRequest } from "../lib/errors.js";

type LinkTarget = { kind: "pos_bill" | "statement"; docId: string } | { kind: "invoice"; docId: string; recipient: string };

export const hideDocumentTokens = (text: string) => text.replace(/\/b\/[A-Za-z0-9_-]{32}(?![A-Za-z0-9_-])/g, "/b/[hidden]");

export async function createDocumentLink(tx: Tx, actor: { tenantId: string; userId: string | null }, companyId: string, target: LinkTarget, webOrigin: string, ttlMs?: number) {
  const origin = URL.parse(webOrigin);
  if (!origin || !["http:", "https:"].includes(origin.protocol) || origin.username || origin.password) throw badRequest("invalid_share_origin");
  const token = randomBytes(24).toString("base64url");
  const days = target.kind === "invoice" ? 7 : 90;
  const expiresAt = new Date(Date.now() + (ttlMs ?? days * 86_400_000));
  const [link] = await tx.insert(tables.sharedDocuments).values({
    tenantId: actor.tenantId, companyId, kind: target.kind, docId: target.docId, tokenHash: hashToken(token), expiresAt,
    createdBy: actor.userId, recipient: target.kind === "invoice" ? target.recipient : null,
  }).returning({ id: tables.sharedDocuments.id });
  return { id: link!.id, url: new URL(`/b/${token}`, origin).href };
}
