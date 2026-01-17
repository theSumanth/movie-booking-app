import Theatre from "../models/theatre.model.js";
import { NotFoundError } from "../errors/app-error.js";
import { assertValidObjectId } from "../utils/assert-object-id.js";
import type {
  CreateTheatreInput,
  PatchTheatreInput,
  UpdateTheatreInput,
} from "../schemas/theatre.schema.js";
import type { TheatreDto } from "../types/theatre.dto.js";

/**
 * Theatre service layer.
 *
 * Contains all business logic related to theatres and acts as a boundary
 * between controllers and the persistence layer.
 *
 * Responsibilities:
 * - Create, read, update, and delete theatres
 * - Enforce domain-level invariants
 * - Map persistence models to API-facing DTOs
 */

/**
 * Converts a Mongoose document or plain object into a TheatreDto.
 *
 * @param doc - Mongoose document or plain object representing a theatre
 * @returns TheatreDto suitable for API responses
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function toDto(doc: any): TheatreDto {
  const obj = doc.toObject ? doc.toObject() : doc;

  return {
    _id: String(obj._id),
    name: obj.name,
    description: obj.description,
    city: obj.city,
    pincode: obj.pincode,
    address: obj.address,
  };
}

/**
 * Creates a new theatre.
 *
 * @param input - Validated theatre creation payload
 * @returns The newly created theatre as a TheatreDto
 */
async function createTheatre(input: CreateTheatreInput): Promise<TheatreDto> {
  const theatreDoc = await Theatre.create(input);
  return toDto(theatreDoc);
}

/**
 * Deletes a theatre by its identifier.
 *
 * @param id - Theatre identifier (24-character BSON ObjectId string)
 * @throws {NotFoundError} If the theatre does not exist
 * @returns An object containing the number of deleted documents
 */
async function deleteTheatreById(
  id: string,
): Promise<{ deletedCount: number }> {
  assertValidObjectId(id, "Theatre");

  const result = await Theatre.deleteOne({ _id: id });

  if (result.deletedCount === 0) {
    throw new NotFoundError("Theatre not found", { theatreId: id });
  }

  return { deletedCount: result.deletedCount ?? 0 };
}

/**
 * Fetches a single theatre by its identifier.
 *
 * @param id - Theatre identifier (24-character BSON ObjectId string)
 * @throws {NotFoundError} If the theatre does not exist
 * @returns The requested theatre as a TheatreDto
 */
async function getTheatreById(id: string): Promise<TheatreDto> {
  assertValidObjectId(id, "Theatre");

  const theatreDoc = await Theatre.findById(id).lean().exec();

  if (!theatreDoc) {
    throw new NotFoundError("Theatre not found", { theatreId: id });
  }

  return toDto(theatreDoc);
}

/**
 * Fetches all theatres.
 *
 * Uses `.lean()` for better read performance since no document mutation
 * is required.
 *
 * @returns An array of TheatreDto objects (empty array if no theatres exist)
 */
async function fetchAllTheatres(): Promise<TheatreDto[]> {
  const theatreDocs = await Theatre.find().lean().exec();
  return theatreDocs.map(toDto);
}

/**
 * Replaces an existing theatre with a new version (PUT semantics).
 *
 * All fields must be provided in the updates.
 *
 * @param id - Theatre identifier (24-character BSON ObjectId string)
 * @param updates - Full theatre payload
 * @throws {NotFoundError} If the theatre does not exist
 * @returns The updated theatre as a TheatreDto
 */
async function updateTheatreById(
  id: string,
  updates: UpdateTheatreInput,
): Promise<TheatreDto> {
  assertValidObjectId(id, "Theatre");
  const theatreDoc = await Theatre.findByIdAndUpdate(id, updates, {
    new: true,
  })
    .lean()
    .exec();

  if (!theatreDoc) {
    throw new NotFoundError("Theatre not found", { theatreId: id });
  }

  return toDto(theatreDoc);
}

/**
 * Partially updates an existing theatre (PATCH semantics).
 *
 * Only provided fields will be updated.
 *
 * @param id - Movie identifier (24-character BSON ObjectId string)
 * @param updates - Partial theatre update payload
 * @throws {NotFoundError} If the theatre does not exist
 * @returns The updated theatre as a TheatreDto
 */
async function patchTheatreById(
  id: string,
  updates: PatchTheatreInput,
): Promise<TheatreDto> {
  assertValidObjectId(id, "Theatre");
  const theatreDoc = await Theatre.findByIdAndUpdate(id, updates, {
    new: true,
  })
    .lean()
    .exec();

  if (!theatreDoc) {
    throw new NotFoundError("Theatre not found", { theatreId: id });
  }

  return toDto(theatreDoc);
}

export default {
  createTheatre,
  deleteTheatreById,
  getTheatreById,
  fetchAllTheatres,
  updateTheatreById,
  patchTheatreById,
};
