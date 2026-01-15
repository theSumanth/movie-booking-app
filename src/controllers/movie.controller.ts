import type { RequestHandler } from "express";
import { logger } from "../config/logger.js";
import { success } from "../utils/response.js";
import movieService from "../services/movie.service.js";
import type {
  CreateMovieInput,
  MovieIdParams,
} from "../schemas/movie.schema.js";

export const createMovie: RequestHandler<
  Record<string, never>,
  unknown,
  CreateMovieInput
> = async (req, res) => {
  const movie = await movieService.createMovie(req.body);
  logger.info("successfully created the movie.");
  return success(res, 201, movie, "successfully created the movie.");
};

export const getMovie: RequestHandler<MovieIdParams> = async (req, res) => {
  const movie = await movieService.getMovieById(req.params.id);
  return success(res, 200, movie);
};

export const deleteMovie: RequestHandler<MovieIdParams> = async (req, res) => {
  const result = await movieService.deleteMovieById(req.params.id);
  return success(res, 200, result, "successfully deleted the movie.");
};

export default {
  createMovie,
  getMovie,
  deleteMovie,
};
