# SmartLoad Optimization API

SmartLoad is a stateless optimization microservice that computes the **most profitable combination of shipments**
a truck can legally and safely carry, subject to capacity and compatibility constraints.

The service is designed to model a real-world logistics optimization engine and is implemented with
production-grade architecture, validation, and performance guarantees.

---

## How to run

```bash
git clone <your-repo>
cd <folder>
docker compose up --build
# → Service will be available at http://localhost:8080
```

## Health check

curl http://localhost:8080/actuator/health # or /healthz if you use
Go/Node

None

## Example request

curl -X POST http://localhost:8080/api/v1/load-optimizer/optimize \
-H "Content-Type: application/json" \
-d @sample-request.json

```

```
