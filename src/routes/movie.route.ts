import { Router } from "express";
import {
  createMovie,
  deleteMovie,
  getMovie,
} from "../controllers/movie.controller.js";

const movieRouter = Router();

movieRouter.post("/api/v1/movies", createMovie);

movieRouter.delete("/api/v1/movies/:id", deleteMovie);

movieRouter.get("/api/v1/movies/:id", getMovie);

export default movieRouter;
