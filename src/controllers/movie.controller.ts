import type { RequestHandler } from "express";
import { logger } from "../config/logger.js";
import { success } from "../utils/response.js";
import movieService from "../services/movie.service.js";
import type {
  CreateMovieInput,
  MovieIdParams,
  PatchMovieInput,
  UpdateMovieInput,
} from "../schemas/movie.schema.js";

/**
 * Movie HTTP controllers.
 *
 * Responsible for handling HTTP requests, invoking the movie service layer,
 * and returning standardized HTTP responses.
 *
 * Validation, authentication, and error handling are applied via middleware.
 */

const createMovie: RequestHandler<
  Record<string, never>,
  unknown,
  CreateMovieInput
> = async (req, res) => {
  const movie = await movieService.createMovie(req.body);
  logger.info("successfully created the movie.");
  return success(res, 201, movie, "successfully created the movie.");
};

const updateMovie: RequestHandler<
  MovieIdParams,
  unknown,
  UpdateMovieInput
> = async (req, res) => {
  const { id } = req.params;
  const movie = await movieService.updateMovieById(id, req.body);
  logger.info("successfully updated the movie.");
  return success(res, 200, movie, "successfully updated the movie.");
};

const patchMovie: RequestHandler<
  MovieIdParams,
  unknown,
  PatchMovieInput
> = async (req, res) => {
  const updated = await movieService.patchMovieById(req.params.id, req.body);

  return success(res, 200, updated, "movie updated");
};

const getMovie: RequestHandler<MovieIdParams> = async (req, res) => {
  const movie = await movieService.getMovieById(req.params.id);
  return success(res, 200, movie, "successfully retreived the movie");
};

const getAllMovies: RequestHandler = async (_req, res) => {
  const movie = await movieService.fetchAllMovies();
  return success(res, 200, movie, "successfully retreived all the movies");
};

const deleteMovie: RequestHandler<MovieIdParams> = async (req, res) => {
  const result = await movieService.deleteMovieById(req.params.id);
  return success(res, 200, result, "successfully deleted the movie.");
};

export default {
  createMovie,
  updateMovie,
  patchMovie,
  getMovie,
  getAllMovies,
  deleteMovie,
};
