import mongoose from "mongoose";
import { NotFoundError } from "../errors/app-error.js";

/**
 * Asserts that a value is a valid MongoDB ObjectId.
 *
 * Throws a NotFoundError if the id is invalid.
 * Intended for use inside service-layer functions.
 *
 * @param id - Value to validate as ObjectId
 * @param resourceName - Optional resource name for error context
 */
export function assertValidObjectId(
  id: string,
  resourceName = "Resource",
): void {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new NotFoundError(`${resourceName} not found`, {
      id,
    });
  }
}
