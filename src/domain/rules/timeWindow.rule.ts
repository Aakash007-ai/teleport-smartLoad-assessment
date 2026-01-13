import { Order } from "../models/Order";

export function compatibleTimeWindows(orders: Order[]): boolean {
  return orders.every((o) => o.pickupDate <= o.deliveryDate);
}
