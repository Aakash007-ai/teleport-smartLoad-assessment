import Fastify from "fastify";
import { optimizeController } from "./http/optimize.controller";
import { healthController } from "./http/health.controller";

const app = Fastify({ logger: true });

healthController(app);
optimizeController(app);

app.listen({ port: 8080, host: "0.0.0.0" }, (err) => {
  if (err) {
    app.log.error(err);
    process.exit(1);
  }
});
