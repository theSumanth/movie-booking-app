import Movie from "../models/movie.model.js";
import type { MovieDto, CreateMovieDto } from "../types/movie.types.js";
import { NotFoundError } from "../errors/app-error.js";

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
  const movie = await Movie.findById({ _id: id });
  if (!movie) throw new NotFoundError("Movie not found", { movieId: id });
  return toDto(movie);
}

async function createMovie(input: CreateMovieDto): Promise<MovieDto> {
  const created = await Movie.create(input);
  return toDto(created);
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
  deleteMovieById,
};
