export interface Order {
  id: string;
  payoutCents: number;
  weightLbs: number;
  volumeCuft: number;
  origin: string;
  destination: string;
  pickupDate: Date;
  deliveryDate: Date;
  isHazmat: boolean;
}
