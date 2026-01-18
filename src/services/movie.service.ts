import Movie from "../models/movie.model.js";
import { NotFoundError } from "../errors/app-error.js";
import type { MovieDto } from "../types/movie.type.js";
import type {
  CreateMovieInput,
  PatchMovieInput,
} from "../schemas/movie.schema.js";
import { assertValidObjectId } from "../utils/assert-object-id.js";
import { toMovieDto } from "../utils/toDto.js";

/**
 * Movie service layer.
 *
 * Contains all business logic related to movies and acts as a boundary
 * between controllers and the persistence layer.
 *
 * Responsibilities:
 * - Create, read, update, and delete movies
 * - Enforce domain-level invariants
 * - Map persistence models to API-facing DTOs
 */

/**
 * Fetches a single movie by its MongoDB ObjectId.
 *
 * @param id - Movie identifier (24-character BSON ObjectId string)
 * @throws {NotFoundError} If the movie does not exist
 * @returns The requested movie as a MovieDto
 */
async function getMovieById(id: string): Promise<MovieDto> {
  assertValidObjectId(id, "Movie");

  const movieDoc = await Movie.findById(id).lean().exec();

  if (!movieDoc) {
    throw new NotFoundError("Movie not found", { movieId: id });
  }

  return toMovieDto(movieDoc);
}

/**
 * Fetches all movies from the database.
 *
 * Uses `.lean()` for better read performance since no document mutation
 * is required.
 *
 * @returns An array of MovieDto objects (empty array if no movies exist)
 */
async function fetchAllMovies(): Promise<MovieDto[]> {
  const movieDocs = await Movie.find().lean().exec();
  return movieDocs.map(toMovieDto);
}

/**
 * Creates a new movie.
 *
 * @param input - Validated movie creation payload
 * @returns The newly created movie as a MovieDto
 */
async function createMovie(input: CreateMovieInput): Promise<MovieDto> {
  const createdDoc = await Movie.create(input);
  return toMovieDto(createdDoc);
}

/**
 * Replaces an existing movie with a new version (PUT semantics).
 *
 * All fields must be provided in the input.
 *
 * @param id - Movie identifier (24-character BSON ObjectId string)
 * @param input - Full movie payload
 * @throws {NotFoundError} If the movie does not exist
 * @returns The updated movie as a MovieDto
 */
async function updateMovieById(
  id: string,
  input: CreateMovieInput,
): Promise<MovieDto> {
  assertValidObjectId(id, "Movie");

  const updatedDoc = await Movie.findByIdAndUpdate(id, input, {
    new: true,
  })
    .lean()
    .exec();

  if (!updatedDoc) {
    throw new NotFoundError("Movie not found", { movieId: id });
  }

  return toMovieDto(updatedDoc);
}

/**
 * Partially updates an existing movie (PATCH semantics).
 *
 * Only provided fields will be updated.
 *
 * @param id - Movie identifier (24-character BSON ObjectId string)
 * @param updates - Partial movie update payload
 * @throws {NotFoundError} If the movie does not exist
 * @returns The updated movie as a MovieDto
 */
async function patchMovieById(
  id: string,
  updates: PatchMovieInput,
): Promise<MovieDto> {
  assertValidObjectId(id, "Movie");

  const updatedDoc = await Movie.findByIdAndUpdate(
    id,
    { $set: updates },
    { new: true },
  )
    .lean()
    .exec();

  if (!updatedDoc) {
    throw new NotFoundError("Movie not found", { movieId: id });
  }

  return toMovieDto(updatedDoc);
}

/**
 * Deletes a movie by its identifier.
 *
 * @param id - Movie identifier (24-character BSON ObjectId string)
 * @throws {NotFoundError} If the movie does not exist
 * @returns An object containing the number of deleted documents
 */
async function deleteMovieById(id: string): Promise<{ deletedCount: number }> {
  assertValidObjectId(id, "Movie");

  const result = await Movie.deleteOne({ _id: id });

  if (result.deletedCount === 0) {
    throw new NotFoundError("Movie not found", { movieId: id });
  }

  return { deletedCount: result.deletedCount ?? 0 };
}

export default {
  getMovieById,
  createMovie,
  fetchAllMovies,
  updateMovieById,
  patchMovieById,
  deleteMovieById,
};
