import { Order } from "./Order";

export interface LoadPlan {
  orders: Order[];

  totalPayoutCents: number;
  totalWeightLbs: number;
  totalVolumeCuft: number;
}
