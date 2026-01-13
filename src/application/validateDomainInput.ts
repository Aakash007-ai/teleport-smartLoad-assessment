import { Truck } from "../domain/models/Truck";
import { Order } from "../domain/models/Order";
import { ValidationError } from "../shared/errors";

export function validateDomainInput(truck: Truck, orders: Order[]) {
  if (truck.maxWeightLbs <= 0 || truck.maxVolumeCuft <= 0) {
    throw new ValidationError("Invalid truck capacity");
  }

  for (const o of orders) {
    if (!Number.isInteger(o.payoutCents) || o.payoutCents < 0) {
      throw new ValidationError(`Invalid payout for order ${o.id}`);
    }

    if (o.weightLbs <= 0 || o.volumeCuft <= 0) {
      throw new ValidationError(`Invalid dimensions for order ${o.id}`);
    }

    if (isNaN(o.pickupDate.getTime()) || isNaN(o.deliveryDate.getTime())) {
      throw new ValidationError(`Invalid dates for order ${o.id}`);
    }

    if (o.pickupDate > o.deliveryDate) {
      throw new ValidationError(
        `pickup_date after delivery_date for order ${o.id}`
      );
    }
  }
}
