import { PayloadTooLargeError, ValidationError } from "./errors";

export function validateRawRequest(body: any) {
  if (!body || typeof body !== "object") {
    throw new ValidationError("Invalid JSON payload");
  }

  if (!body.truck || !body.orders) {
    throw new ValidationError("truck and orders are required");
  }

  if (!Array.isArray(body.orders)) {
    throw new ValidationError("orders must be an array");
  }

  if (body.orders.length > 22) {
    throw new PayloadTooLargeError();
  }
}
