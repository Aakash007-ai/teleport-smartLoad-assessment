import { Truck } from "../models/Truck";
import { Order } from "../models/Order";
import { LoadPlan } from "../models/LoadPlan";

type DPResult = {
  payout: number;
  mask: number;
};

export class OptimizerEngine {
  private memo = new Map<string, DPResult>();
  private orders: Order[] = [];

  public findBestPlan(truck: Truck, orders: Order[]): LoadPlan {
    this.memo.clear();
    this.orders = orders;

    const result = this.solve(0, truck.maxWeightLbs, truck.maxVolumeCuft);

    return this.buildPlanFromMask(result.mask);
  }

  /**
   * Top-down DP with memoization
   */
  private solve(index: number, remWeight: number, remVolume: number): DPResult {
    if (index === this.orders.length) {
      return { payout: 0, mask: 0 };
    }

    const key = `${index}|${remWeight}|${remVolume}`;
    const cached = this.memo.get(key);
    if (cached) return cached;

    const current = this.orders[index];

    // Option 1: skip
    let best = this.solve(index + 1, remWeight, remVolume);

    // Option 2: include (capacity pruning)
    if (current.weightLbs <= remWeight && current.volumeCuft <= remVolume) {
      const include = this.solve(
        index + 1,
        remWeight - current.weightLbs,
        remVolume - current.volumeCuft
      );

      const payoutWithCurrent = current.payoutCents + include.payout;

      if (payoutWithCurrent > best.payout) {
        best = {
          payout: payoutWithCurrent,
          mask: include.mask | (1 << index),
        };
      }
    }

    this.memo.set(key, best);
    return best;
  }

  /**
   * Converts bitmask → LoadPlan
   */
  private buildPlanFromMask(mask: number): LoadPlan {
    let totalWeight = 0;
    let totalVolume = 0;
    let totalPayout = 0;
    const selected: Order[] = [];

    for (let i = 0; i < this.orders.length; i++) {
      if ((mask & (1 << i)) !== 0) {
        const o = this.orders[i];
        selected.push(o);
        totalWeight += o.weightLbs;
        totalVolume += o.volumeCuft;
        totalPayout += o.payoutCents;
      }
    }

    return {
      orders: selected,
      totalWeightLbs: totalWeight,
      totalVolumeCuft: totalVolume,
      totalPayoutCents: totalPayout,
    };
  }
}
