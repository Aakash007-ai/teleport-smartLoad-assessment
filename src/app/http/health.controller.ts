import { FastifyInstance } from "fastify";

export async function healthController(app: FastifyInstance) {
  app.get("/healthz", async (_req, reply) => {
    return reply.code(200).send({ status: "ok" });
  });
}
