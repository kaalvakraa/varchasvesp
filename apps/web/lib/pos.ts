import "server-only";
import type { Terminal } from "@/components/pos/Billing";
import type { PosSettings } from "@/components/pos/Checkout";
import type { Scheme } from "@varchasv/domain";
import { customers } from "./masters";
import type { PosIndexItem } from "./pos-catalogue";
import { serverApi } from "./server-api";

/**
 * What the billing and table screens need: counters, the light item index (codes, name and price; details and stock are fetched by page
 * for the items scanned or on screen, see lib/pos-catalogue.ts), POS settings (with the store schemes) and customers for on-account sales.
 */
export async function posData() {
  const [terminals, index, settings, schemes, custs] = await Promise.all([
    serverApi<Terminal[]>("/pos/terminals"), serverApi<PosIndexItem[]>("/pos/items/index"), serverApi<PosSettings>("/pos/settings"), serverApi<Scheme[]>("/pos/schemes"), customers(),
  ]);
  return { terminals, index, settings: { ...settings, schemes }, customers: custs.map(({ id, name, nameHi }) => ({ id, name, nameHi })) };
}
