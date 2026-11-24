import { AsyncLocalStorage } from "node:async_hooks";
import type {Db} from "@varchasv/db";

/** What is known about the request being served, available anywhere below it without passing it down. */
export interface PostingContext {
  tenantId: string; userId: string; permissions: Set<string>; ip: string; route: string;
  /** The reason sent with a document that is dated beyond the future-date window (header x-posting-date-override). */
  overrideReason?: string | undefined;
  /** Dates already written to the audit trail for this request, so a document with several postings is recorded once. */
  audited: Set<string>;
}
export const requestContext = new AsyncLocalStorage<{ requestId: string; posting?: PostingContext; providerDb?:Db; idempotencyKey?:string }>();
