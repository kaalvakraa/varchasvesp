import "server-only";
import type { Terminal } from "@/components/pos/Billing";
import type { PosItem, PosSettings } from "@/components/pos/Checkout";
import { customers } from "./masters";
import { serverApi } from "./server-api";

/** What the billing and table screens need: counters, sellable items, POS settings and customers for on-account sales. */
export async function posData() {
  const [terminals, items, settings, custs] = await Promise.all([
    serverApi<Terminal[]>("/pos/terminals"), serverApi<PosItem[]>("/items"), serverApi<PosSettings>("/pos/settings"), customers(),
  ]);
  return { terminals, items: items.filter((i) => !i.archived), settings, customers: custs.map(({ id, name, nameHi }) => ({ id, name, nameHi })) };
}
