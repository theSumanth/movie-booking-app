import type { Request, Response, NextFunction } from "express";
import { AppError } from "../errors/app-error.js";
import { logger } from "../config/logger.js";

export function errorHandler(
  err: unknown,
  req: Request,
  res: Response,
  _next: NextFunction
) {
  if (err instanceof AppError) {
    logger.warn({ err }, "Operational error");
    return res.status(err.statusCode).json({
      success: false,
      error: { message: err.message, details: err.details || {} },
      message: err.message,
      data: {},
    });
  }

  // Unexpected errors
  logger.error({ err }, "Unexpected error");
  return res.status(500).json({
    success: false,
    error: { message: "Internal server error" },
    message: "Internal server error",
    data: {},
  });
}
