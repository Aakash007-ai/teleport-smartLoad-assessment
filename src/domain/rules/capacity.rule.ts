import { Truck } from "../models/Truck";
import { LoadPlan } from "../models/LoadPlan";

export function respectsCapacity(truck: Truck, plan: LoadPlan): boolean {
  return (
    plan.totalWeightLbs <= truck.maxWeightLbs &&
    plan.totalVolumeCuft <= truck.maxVolumeCuft
  );
}
