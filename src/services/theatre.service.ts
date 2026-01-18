import Theatre from "../models/theatre.model.js";
import { NotFoundError } from "../errors/app-error.js";
import { assertValidObjectId } from "../utils/assert-object-id.js";
import type {
  CreateTheatreInput,
  PatchTheatreInput,
  UpdateTheatreInput,
} from "../schemas/theatre.schema.js";
import type { TheatreDto } from "../types/theatre.dto.js";
import Movie from "../models/movie.model.js";
import mongoose from "mongoose";
import { logger } from "../config/logger.js";
import { toTheatreDto } from "../utils/toDto.js";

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
 * Creates a new theatre.
 *
 * @param input - Validated theatre creation payload
 * @returns The newly created theatre as a TheatreDto
 */
async function createTheatre(input: CreateTheatreInput): Promise<TheatreDto> {
  const theatreDoc = await Theatre.create(input);
  return toTheatreDto(theatreDoc);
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

  return toTheatreDto(theatreDoc);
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
  return theatreDocs.map(toTheatreDto);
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

  return toTheatreDto(theatreDoc);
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

  return toTheatreDto(theatreDoc);
}

/**
 * Bulk add or remove movies from a theatre.
 *
 * @param theatreId - Theatre ObjectId
 * @param movieIds - Array of Movie ObjectIds
 * @param insert - true to add, false to remove
 * @returns Updated theatre with populated movies
 */
async function upsertTheatreMoviesById(
  theatreId: string,
  movieIds: string[],
  insert: boolean,
): Promise<TheatreDto> {
  assertValidObjectId(theatreId, "Theatre");

  // Defensive check for each movie id
  for (const movieId of movieIds) {
    assertValidObjectId(movieId, "Movie");
  }

  const existingCount = await Movie.countDocuments({
    _id: { $in: movieIds },
  });

  if (existingCount !== movieIds.length) {
    throw new NotFoundError("One or more movies not found", {
      movieIds,
    });
  }

  const update = insert
    ? {
        $addToSet: {
          movies: {
            $each: movieIds.map((id) => new mongoose.Types.ObjectId(id)),
          },
        },
      }
    : {
        $pull: {
          movies: {
            $in: movieIds.map((id) => new mongoose.Types.ObjectId(id)),
          },
        },
      };

  const updatedTheatre = await Theatre.findByIdAndUpdate(theatreId, update, {
    new: true,
  })
    .populate({
      path: "movies",
      // select: "name releaseDate casts director language trailerUrl releaseStatus",
    })
    .lean()
    .exec();

  if (!updatedTheatre) {
    throw new NotFoundError("Theatre not found", { theatreId });
  }

  logger.info(updatedTheatre, "updated theatreDoc");

  return toTheatreDto(updatedTheatre);
}

export default {
  createTheatre,
  deleteTheatreById,
  getTheatreById,
  fetchAllTheatres,
  updateTheatreById,
  patchTheatreById,
  upsertTheatreMoviesById,
};
