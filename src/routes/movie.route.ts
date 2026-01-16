import { Router } from "express";

import movieController from "../controllers/movie.controller.js";
import { validate } from "../middlewares/validate.js";
import {
  createMovieSchema,
  movieIdParamSchema,
  patchMovieSchema,
} from "../schemas/movie.schema.js";

const movieRouter = Router();

movieRouter.post(
  "/api/v1/movies",
  validate(createMovieSchema, "body"),
  movieController.createMovie
);

movieRouter.delete(
  "/api/v1/movies/:id",
  validate(movieIdParamSchema, "params"),
  movieController.deleteMovie
);

movieRouter.get(
  "/api/v1/movies/:id",
  validate(movieIdParamSchema, "params"),
  movieController.getMovie
);

movieRouter.get("/api/v1/movies", movieController.getAllMovies);

movieRouter.put(
  "/api/v1/movies/:id",
  validate(movieIdParamSchema, "params"),
  validate(patchMovieSchema, "body"),
  movieController.updateMovie
);

movieRouter.patch(
  "/api/v1/movies/:id",
  validate(movieIdParamSchema, "params"),
  validate(patchMovieSchema, "body"),
  movieController.patchMovie
);

export default movieRouter;
