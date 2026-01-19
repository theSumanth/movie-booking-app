import mongoose from "mongoose";

import Theatre from "../models/theatre.model.js";
import { NotFoundError } from "../errors/app-error.js";
import { assertValidObjectId } from "../utils/assert-object-id.js";
import type {
  CreateTheatreInput,
  PatchTheatreInput,
  TheatreFilterQuery,
  UpdateTheatreInput,
} from "../schemas/theatre.schema.js";
import type { TheatreDto } from "../types/theatre.type.js";
import Movie from "../models/movie.model.js";
import { logger } from "../config/logger.js";
import { theatreToDto } from "../utils/toDto.js";
import type { MovieDto } from "../types/movie.type.js";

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
  return theatreToDto(theatreDoc);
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

  logger.info(theatreDoc, "theatre doc");

  return theatreToDto(theatreDoc);
}

/**
 * Fetches theatres based on optional filters and pagination.
 *
 * Supported filters:
 * - `city`: Filter theatres by city
 * - `pincode`: Filter theatres by pincode
 * - `name`: Case-insensitive partial match on theatre name
 * - `movieId`: Fetch theatres that are playing a specific movie
 *
 * Pagination:
 * - `page`: Page number (1-based, default: 1)
 * - `limit`: Number of records per page (default: 20, max: 100)
 *
 * Notes:
 * - Uses `.lean()` for better read performance since no document mutation
 *   is required.
 * - If no filters are provided, all theatres are returned (paginated).
 *
 * @param filters - Optional query filters and pagination parameters
 * @returns An array of TheatreDto objects (empty array if no theatres match)
 */
async function fetchAllTheatres(
  filters: TheatreFilterQuery = {},
): Promise<TheatreDto[]> {
  const { city, pincode, name, movieId, page = 1, limit = 20 } = filters;

  const query: Record<string, unknown> = {};

  if (city) query.city = city;
  if (pincode) query.pincode = pincode;
  if (name) query.name = { $regex: name, $options: "i" }; // case-insensitive search
  if (movieId) query.movies = movieId;

  const theatreDocs = await Theatre.find(query)
    .skip((page - 1) * limit)
    .limit(limit)
    .populate("movies")
    .lean()
    .exec();

  return theatreDocs.map(theatreToDto);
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

  return theatreToDto(theatreDoc);
}

/**
 * Partially updates an existing theatre (PATCH semantics).
 *
 * Only provided fields will be updated.
 *
 * @param id - Theatre identifier (24-character BSON ObjectId string)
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

  return theatreToDto(theatreDoc);
}

/**
 * Bulk add or remove movies from a theatre.
 *
 * @param theatreId - Theatre identifier (24-character BSON ObjectId string)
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

  return theatreToDto(updatedTheatre);
}

/**
 * Fetch Movies which are running in a specific Theatre
 *
 * @param theatreId - Theatre identifier (24-character BSON ObjectId string)
 * @returns Movies array which are running in the specified Theatre
 */
async function getMoviesFromATheatre(theatreId: string): Promise<MovieDto[]> {
  assertValidObjectId(theatreId, "Theatre");
  const theatreDoc = await Theatre.findById(theatreId)
    .select("movies")
    .populate("movies")
    .lean()
    .exec();

  logger.info(theatreDoc, "movies in theatre");
  if (!theatreDoc)
    throw new NotFoundError("Theatre / Movies not found.", { theatreId });

  return Array.isArray(theatreDoc.movies)
    ? theatreDoc.movies.map(theatreToDto)
    : [];
}

/**
 * Check for a Movie if it is running in a particular Theatre
 *
 * @param theatreId - Theatre identifier (24-character BSON ObjectId string)
 * @param movieId - Movie identifier (24-character BSON ObjectId string)
 * @returns - True if movie is found, False otherwise
 */
async function checkMovieInATheatre(
  theatreId: string,
  movieId: string,
): Promise<boolean> {
  assertValidObjectId(theatreId, "Theatre");
  assertValidObjectId(movieId, "Movie");

  const theatreDoc = await Theatre.findById(theatreId)
    .select("movies")
    .lean()
    .exec();

  if (!theatreDoc) throw new NotFoundError("Theatre not found", { theatreId });

  const exists =
    theatreDoc.movies.findIndex((m) => m.toString() === movieId) !== -1;
  return exists;
}

export default {
  createTheatre,
  deleteTheatreById,
  getTheatreById,
  fetchAllTheatres,
  updateTheatreById,
  patchTheatreById,
  upsertTheatreMoviesById,
  getMoviesFromATheatre,
  checkMovieInATheatre,
};
