import { Router } from "express";
import movieController from "../controllers/movie.controller.js";

const movieRouter = Router();

movieRouter.post("/api/v1/movies", movieController.createMovie);

movieRouter.delete("/api/v1/movies/:id", movieController.deleteMovie);

movieRouter.get("/api/v1/movies/:id", movieController.getMovie);

export default movieRouter;
