export class ValidationError extends Error {
  statusCode = 400;
}

export class PayloadTooLargeError extends Error {
  statusCode = 413;
}

export class DomainInvariantError extends Error {
  statusCode = 500;
}
