import type { RequestHandler } from "express";
import type {
  CreateTheatreInput,
  PatchTheatreInput,
  TheatreFilterQuery,
  TheatreIdMovieIdParams,
  TheatreIdParams,
  TheatreMoviesPatchInput,
  UpdateTheatreInput,
} from "../schemas/theatre.schema.js";
import theatreService from "../services/theatre.service.js";
import { success } from "../utils/response.js";

/**
 * Theatre HTTP controllers.
 *
 * Responsible for handling HTTP requests, invoking the theatre service layer,
 * and returning standardized HTTP responses.
 *
 * Validation, authentication, and error handling are applied via middleware.
 */

const createTheatre: RequestHandler<
  Record<string, never>,
  unknown,
  CreateTheatreInput
> = async (req, res) => {
  const theatre = await theatreService.createTheatre(req.body);
  return success(res, 201, theatre, "successfully created the theatre");
};

const deleteTheatre: RequestHandler<TheatreIdParams, unknown, null> = async (
  req,
  res,
) => {
  const { id } = req.params;
  const result = await theatreService.deleteTheatreById(id);
  return success(
    res,
    200,
    result,
    `successfully deleted the theatre, id: ${id}`,
  );
};

const getTheatre: RequestHandler<TheatreIdParams, unknown, null> = async (
  req,
  res,
) => {
  const { id } = req.params;
  const theatre = await theatreService.getTheatreById(id);
  return success(res, 200, theatre, "successfully fetched the theatre");
};

const getAllTheatres: RequestHandler<
  Record<string, never>,
  unknown,
  null,
  TheatreFilterQuery
> = async (req, res) => {
  const theatre = await theatreService.fetchAllTheatres(req.query);
  return success(res, 200, theatre, "successfully fetched all the theatres");
};

const updateTheatre: RequestHandler<
  TheatreIdParams,
  unknown,
  UpdateTheatreInput
> = async (req, res) => {
  const { id } = req.params;
  const theatre = await theatreService.updateTheatreById(id, req.body);
  return success(res, 200, theatre, "successfully updated the theatre");
};

const patchTheatre: RequestHandler<
  TheatreIdParams,
  unknown,
  PatchTheatreInput
> = async (req, res) => {
  const { id } = req.params;
  const theatre = await theatreService.patchTheatreById(id, req.body);
  return success(res, 200, theatre, "successfully updated the theatre");
};

const patchTheatreMovies: RequestHandler<
  { id: string },
  unknown,
  TheatreMoviesPatchInput
> = async (req, res) => {
  const { id } = req.params;
  const { movieIds, insert } = req.body;

  const theatre = await theatreService.upsertTheatreMoviesById(
    id,
    movieIds,
    insert,
  );

  return success(res, 200, theatre, "theatre updated");
};

const getMoviesFromATheatre: RequestHandler<TheatreIdParams, unknown> = async (
  req,
  res,
) => {
  const { id } = req.params;
  const movies = await theatreService.getMoviesFromATheatre(id);

  return success(
    res,
    200,
    movies,
    `successfully fetched movies in theatre, theatreId: ${id}`,
  );
};

const checkMovieInATheatre: RequestHandler<TheatreIdMovieIdParams> = async (
  req,
  res,
) => {
  const { movieId, theatreId } = req.params;
  const exists = await theatreService.checkMovieInATheatre(theatreId, movieId);

  return success(
    res,
    200,
    { exists },
    `movie (${movieId}) is ${exists ? "running" : "not running"} in theatre (${theatreId})`,
  );
};

export default {
  createTheatre,
  deleteTheatre,
  getTheatre,
  getAllTheatres,
  updateTheatre,
  patchTheatre,
  patchTheatreMovies,
  getMoviesFromATheatre,
  checkMovieInATheatre,
};
