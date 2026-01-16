import { Router } from "express";

import theatreController from "../controllers/theatre.controller.js";
import { validate } from "../middlewares/validate.js";
import { createTheatreSchema } from "../schemas/theatre.schema.js";

const theatreRouter = Router();

theatreRouter.post(
  "/api/v1/theatres",
  validate(createTheatreSchema, "body"),
  theatreController.createTheatre
);

export default theatreRouter;
