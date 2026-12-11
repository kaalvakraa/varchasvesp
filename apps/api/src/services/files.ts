import { createHash } from "node:crypto";
import { eq } from "drizzle-orm";
import { tables, type Tx } from "@varchasv/db";
import { badRequest, notFound } from "../lib/errors.js";
import { resolveCompany } from "./accounting.js";

interface Actor { tenantId: string; userId: string | null; ip?: string | undefined }

export const FILE_TYPES = ["image/jpeg", "image/png", "image/webp", "application/pdf"] as const;
export const VOICE_FILE_TYPES = ["audio/ogg", "audio/mpeg", "audio/mp4"] as const;
export const MAX_FILE_BYTES = 5 * 1024 * 1024;

/** Stores an uploaded receipt or bill (sent as base64). Only images and PDFs up to 5 MB. */
export async function saveFile(tx: Tx, actor: Actor, input: { name: string; contentType: string; base64: string }) {
  return storeFile(tx, actor, { name: input.name, contentType: input.contentType, data: Buffer.from(input.base64, "base64") });
}

export async function storeFile(tx: Tx, actor: Actor, input: { name: string; contentType: string; data: Buffer }, voice = false) {
  if (!((voice ? VOICE_FILE_TYPES : FILE_TYPES) as readonly string[]).includes(input.contentType)) throw badRequest("file_type");
  const data = input.data;
  if (!data.length) throw badRequest("file_empty");
  if (data.length > MAX_FILE_BYTES) throw badRequest("file_too_large");
  const magic = data.subarray(0, 4).toString("hex");
  const ok = input.contentType === "application/pdf" ? data.subarray(0, 4).toString() === "%PDF"
    : input.contentType === "image/png" ? magic === "89504e47"
    : input.contentType === "image/jpeg" ? magic.startsWith("ffd8ff")
    : input.contentType === "audio/ogg" ? magic === "4f676753"
    : input.contentType === "audio/mpeg" ? magic.startsWith("494433") || (data[0] === 0xff && (data[1]! & 0xe0) === 0xe0)
    : input.contentType === "audio/mp4" ? data.subarray(4, 8).toString() === "ftyp"
    : data.subarray(8, 12).toString() === "WEBP";
  if (!ok) throw badRequest("file_type");
  const company = await resolveCompany(tx);
  const [row] = await tx.insert(tables.files).values({
    tenantId: actor.tenantId, companyId: company.id, name: input.name.slice(0, 200), contentType: input.contentType, size: data.length,
    sha256: createHash("sha256").update(data).digest("hex"), data, createdBy: actor.userId,
  }).returning({ id: tables.files.id, name: tables.files.name, contentType: tables.files.contentType, size: tables.files.size });
  return row!;
}

export async function getFile(tx: Tx, id: string) {
  const [f] = await tx.select().from(tables.files).where(eq(tables.files.id, id));
  if (!f) throw notFound();
  return f;
}
