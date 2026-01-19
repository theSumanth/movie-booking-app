import { Router } from "express";

import theatreController from "../controllers/theatre.controller.js";
import { validate } from "../middlewares/validate.js";
import {
  createTheatreSchema,
  patchTheatreSchema,
  theatreFilterQuery,
  theatreIdAndMovieIdParamsSchema,
  theatreIdParamsSchema,
  theatreMoviesPatchSchema,
  updateTheatreSchema,
} from "../schemas/theatre.schema.js";

const theatreRouter = Router();

theatreRouter.post(
  "/api/v1/theatres",
  validate(createTheatreSchema, "body"),
  theatreController.createTheatre,
);

theatreRouter.delete(
  "/api/v1/theatres/:id",
  validate(theatreIdParamsSchema, "params"),
  theatreController.deleteTheatre,
);

theatreRouter.get(
  "/api/v1/theatres/:id",
  validate(theatreIdParamsSchema, "params"),
  theatreController.getTheatre,
);

theatreRouter.put(
  "/api/v1/theatres/:id",
  validate(theatreIdParamsSchema, "params"),
  validate(updateTheatreSchema, "body"),
  theatreController.updateTheatre,
);

theatreRouter.patch(
  "/api/v1/theatres/:id",
  validate(theatreIdParamsSchema, "params"),
  validate(patchTheatreSchema, "body"),
  theatreController.patchTheatre,
);

theatreRouter.patch(
  "/api/v1/theatres/:id/movies",
  validate(theatreIdParamsSchema, "params"),
  validate(theatreMoviesPatchSchema, "body"),
  theatreController.patchTheatreMovies,
);

theatreRouter.get(
  "/api/v1/theatres",
  validate(theatreFilterQuery, "params"),
  theatreController.getAllTheatres,
);

theatreRouter.get(
  "/api/v1/theatres/:id/movies",
  validate(theatreIdParamsSchema, "params"),
  theatreController.getMoviesFromATheatre,
);

theatreRouter.get(
  "/api/v1/theatres/:theatreId/movies/:movieId",
  validate(theatreIdAndMovieIdParamsSchema, "params"),
  theatreController.checkMovieInATheatre,
);

export default theatreRouter;
