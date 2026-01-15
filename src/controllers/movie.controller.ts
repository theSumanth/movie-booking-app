import type { Request, Response } from "express";

import { logger } from "../config/logger.js";
import movieService from "../services/movie.service.js";
import type { CreateMovieDto } from "../types/movie.types.js";
import { success } from "../utils/response.js";

async function createMovie(
  req: Request<null, null, CreateMovieDto>,
  res: Response
) {
  const dto = req.body;
  const movie = await movieService.createMovie(dto);
  logger.info("successfully created the movie.");
  return success(res, 201, movie, "successfully created the movie.");
}

async function deleteMovie(req: Request<{ id: string }>, res: Response) {
  const { id } = req.params;
  const response = await movieService.deleteMovieById(id);
  logger.info(`successfully deleted the movie. id: ${id}`);
  return success(
    res,
    200,
    response,
    `successfully deleted the movie. id: ${id}`
  );
}

async function getMovie(req: Request<{ id: string }>, res: Response) {
  const { id } = req.params;
  const movie = await movieService.getMovieById(id);
  logger.info(`successfully retreived the movie. id: ${id}`);
  return success(
    res,
    200,
    movie,
    `successfully retreived the movie. id: ${id}`
  );
}

export default {
  getMovie,
  createMovie,
  deleteMovie,
};
