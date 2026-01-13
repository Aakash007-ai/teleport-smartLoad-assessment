import { Order } from "../models/Order";

export function sameRoute(orders: Order[]): boolean {
  if (orders.length === 0) return true;

  const { origin, destination } = orders[0];

  return orders.every(
    (o) => o.origin === origin && o.destination === destination
  );
}
