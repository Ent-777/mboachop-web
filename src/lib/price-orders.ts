import { formatFcfa } from "./money.ts";
import { loadShop, type Loaded } from "./load-shop.ts";
import { priceIndex, totals } from "../basket/totals.ts";
import type { OrderStatus } from "../model/orders.ts";

export interface PricedOrder {
  created: string;
  status: OrderStatus;
  total: number;
}

export async function priceOrders(
  fetchFn: typeof fetch = fetch,
): Promise<Loaded<PricedOrder[]>> {
  const shop = await loadShop(fetchFn);
  if (!shop.ok) return shop; // the same failure, passed on
  const prices = priceIndex(shop.data.products);
  const rows = shop.data.orders.map(({ created, status, items }) => {
    const basket = items.map((i) => ({
      productId: i.product_id,
      quantity: i.quantity,
    }));
    return { created, status, total: totals(basket, prices).total };
  });
  rows.sort((a, b) => a.created.localeCompare(b.created)); // UTC Z sorts
  return { ok: true, data: rows };
}

export const row = (o: PricedOrder): string =>
  `${o.created}  ${o.status.padEnd(10)} ${formatFcfa(o.total)}`;
