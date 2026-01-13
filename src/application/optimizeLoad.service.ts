import { Truck } from "../domain/models/Truck";
import { Order } from "../domain/models/Order";
import { LoadPlan } from "../domain/models/LoadPlan";

import { sameRoute } from "../domain/rules/route.rule";
import { hazmatCompatible } from "../domain/rules/hazmat.rule";
import { compatibleTimeWindows } from "../domain/rules/timeWindow.rule";
import { respectsCapacity } from "../domain/rules/capacity.rule";

import { OptimizerEngine } from "../domain/optimizer/optimizer.engine";
import { DomainInvariantError } from "../shared/errors";

export class OptimizeLoadService {
  constructor(private readonly optimizerEngine: OptimizerEngine) {}

  public optimize(truck: Truck, orders: Order[]): LoadPlan {
    // 1️⃣ Filter individually infeasible orders
    const filteredOrders = orders.filter(
      (o) =>
        o.weightLbs <= truck.maxWeightLbs && o.volumeCuft <= truck.maxVolumeCuft
    );

    if (filteredOrders.length === 0) {
      return this.emptyPlan();
    }

    // 2️⃣ Compatibility rules (hard constraints)
    if (
      !sameRoute(filteredOrders) ||
      !hazmatCompatible(filteredOrders) ||
      !compatibleTimeWindows(filteredOrders)
    ) {
      return this.emptyPlan();
    }

    // 3️⃣ Optimize
    const plan = this.optimizerEngine.findBestPlan(truck, filteredOrders);

    // 4️⃣ Defensive safety check
    // if (!respectsCapacity(truck, plan)) {
    //   throw new Error("Optimizer returned an invalid plan");
    // }
    if (!respectsCapacity(truck, plan)) {
      throw new DomainInvariantError("Optimizer violated capacity constraints");
    }

    return plan;
  }

  private emptyPlan(): LoadPlan {
    return {
      orders: [],
      totalPayoutCents: 0,
      totalWeightLbs: 0,
      totalVolumeCuft: 0,
    };
  }
}
