import { Order } from "../models/Order";

export function hazmatCompatible(orders: Order[]): boolean {
  const hasHazmat = orders.some((o) => o.isHazmat);
  const hasNonHazmat = orders.some((o) => !o.isHazmat);

  // either all hazmat or all non-hazmat
  return !(hasHazmat && hasNonHazmat);
}
