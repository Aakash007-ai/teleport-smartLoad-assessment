import { FastifyInstance, FastifyRequest, FastifyReply } from "fastify";
import { OptimizeLoadService } from "../../application/optimizeLoad.service";
import { OptimizerEngine } from "../../domain/optimizer/optimizer.engine";
import { Truck } from "../../domain/models/Truck";
import { Order } from "../../domain/models/Order";

import { validateRawRequest } from "../../shared/validation";
import { validateDomainInput } from "../../application/validateDomainInput";
import { ValidationError, PayloadTooLargeError } from "../../shared/errors";

type OptimizeRequest = {
  Body: {
    truck: {
      id: string;
      max_weight_lbs: number;
      max_volume_cuft: number;
    };
    orders: Array<{
      id: string;
      payout_cents: number;
      weight_lbs: number;
      volume_cuft: number;
      origin: string;
      destination: string;
      pickup_date: string;
      delivery_date: string;
      is_hazmat: boolean;
    }>;
  };
};

export async function optimizeController(app: FastifyInstance) {
  const optimizerEngine = new OptimizerEngine();
  const service = new OptimizeLoadService(optimizerEngine);

  app.post(
    "/api/v1/load-optimizer/optimize",
    async (request: FastifyRequest<OptimizeRequest>, reply: FastifyReply) => {
      try {
        validateRawRequest(request.body);

        const truck: Truck = {
          id: request.body.truck.id,
          maxWeightLbs: request.body.truck.max_weight_lbs,
          maxVolumeCuft: request.body.truck.max_volume_cuft,
        };

        const orders: Order[] = request.body.orders.map((o) => ({
          id: o.id,
          payoutCents: o.payout_cents,
          weightLbs: o.weight_lbs,
          volumeCuft: o.volume_cuft,
          origin: o.origin,
          destination: o.destination,
          pickupDate: new Date(o.pickup_date),
          deliveryDate: new Date(o.delivery_date),
          isHazmat: o.is_hazmat,
        }));

        validateDomainInput(truck, orders);

        const plan = service.optimize(truck, orders);

        return reply.code(200).send({
          truck_id: truck.id,
          selected_order_ids: plan.orders.map((o) => o.id),
          total_payout_cents: plan.totalPayoutCents,
          total_weight_lbs: plan.totalWeightLbs,
          total_volume_cuft: plan.totalVolumeCuft,
          utilization_weight_percent:
            (plan.totalWeightLbs / truck.maxWeightLbs) * 100,
          utilization_volume_percent:
            (plan.totalVolumeCuft / truck.maxVolumeCuft) * 100,
        });
      } catch (err: any) {
        return reply.code(400).send({ error: err.message });
      }
    }
  );
}
