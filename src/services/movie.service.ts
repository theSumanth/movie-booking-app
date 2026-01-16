import Movie from "../models/movie.model.js";
import { NotFoundError } from "../errors/app-error.js";
import type { MovieDto } from "../types/movie.types.js";
import type {
  CreateMovieInput,
  PatchMovieInput,
} from "../schemas/movie.schema.js";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function toDto(doc: any): MovieDto {
  const obj = doc.toObject ? doc.toObject() : doc;
  return {
    _id: String(obj._id),
    name: obj.name,
    description: obj.description,
    casts: obj.casts || [],
    director: obj.director,
    language: obj.language,
    releaseDate: obj.releaseDate?.toISOString?.() ?? obj.releaseDate,
    trailerUrl: obj.trailerUrl,
    releaseStatus: obj.releaseStatus,
  };
}

async function getMovieById(id: string): Promise<MovieDto> {
  const movieDoc = await Movie.findById({ _id: id });
  if (!movieDoc) throw new NotFoundError("Movie not found", { movieId: id });
  return toDto(movieDoc);
}

async function fetchAllMovies(): Promise<MovieDto[]> {
  const movieDocs = await Movie.find().lean().exec();
  return movieDocs.map(toDto);
}

async function createMovie(input: CreateMovieInput): Promise<MovieDto> {
  const createdDoc = await Movie.create(input);
  return toDto(createdDoc);
}

async function updateMovieById(
  id: string,
  input: CreateMovieInput
): Promise<MovieDto> {
  const updatedDoc = await Movie.findByIdAndUpdate(id, input, { new: true });
  if (!updatedDoc) throw new NotFoundError("Movie not found", { movieId: id });
  return toDto(updatedDoc);
}

async function patchMovieById(
  id: string,
  updates: PatchMovieInput
): Promise<MovieDto> {
  const updatedDoc = await Movie.findByIdAndUpdate(
    id,
    { $set: updates },
    { new: true }
  );

  if (!updatedDoc) throw new NotFoundError("Movie not found", { movieId: id });
  return toDto(updatedDoc);
}

async function deleteMovieById(id: string): Promise<{ deletedCount: number }> {
  const result = await Movie.deleteOne({ _id: id });
  if (result.deletedCount === 0)
    throw new NotFoundError("Movie not found", { movieId: id });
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
