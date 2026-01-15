/* eslint-disable @typescript-eslint/no-explicit-any */
export class AppError extends Error {
  public statusCode: number;
  public isOperational = true;
  public details?: any;

  constructor(message: string, statusCode = 500, details?: any) {
    super(message);
    this.statusCode = statusCode;
    this.details = details;
    Error.captureStackTrace(this, this.constructor);
  }
}

export class NotFoundError extends AppError {
  constructor(message = "Not found", details?: any) {
    super(message, 404, details);
  }
}

export class BadRequestError extends AppError {
  constructor(message = "Bad request", details?: any) {
    super(message, 400, details);
  }
}
