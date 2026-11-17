import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { withTenant, type Db } from "@varchasv/db";
import { requireTenant } from "../plugins/auth.js";
import { QUEUE_PROFILES, profileFor, workQueue } from "../services/workqueues.js";

/** Work waiting for a kind of person. Open to any signed-in member: each item is shown only if the caller may open the screen it links to. */
export async function workQueueRoutes(app: FastifyInstance, { db }: { db: Db }) {
  app.get("/work-queues/mine", async (req) => {
    const auth = requireTenant(req);
    return withTenant(db, auth.tenantId, (tx) => workQueue(tx, profileFor(auth.role), auth.permissions, undefined, auth.user.id));
  });
  app.get("/work-queues/:role", async (req) => {
    const auth = requireTenant(req);
    const { role } = z.object({ role: z.enum(QUEUE_PROFILES) }).parse(req.params);
    return withTenant(db, auth.tenantId, (tx) => workQueue(tx, role, auth.permissions, undefined, auth.user.id));
  });
}
