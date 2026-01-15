import type { Response } from "express";

/**
 * Standard success response formatter
 */
export function success<T>(
  res: Response,
  statusCode: number,
  data: T,
  message = ""
) {
  return res.status(statusCode).json({
    success: true,
    error: {},
    message,
    data,
  });
}
