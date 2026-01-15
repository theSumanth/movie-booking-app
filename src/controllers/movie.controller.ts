import type { Request, Response } from "express";

import { logger } from "../config/logger.js";
import Movie from "../models/movie.model.js";
import type { CreateMovieReqBody } from "../types/movie.type.js";

export const createMovie = async (
  req: Request<null, null, CreateMovieReqBody>,
  res: Response
) => {
  try {
    const {
      name,
      description,
      casts,
      director,
      language,
      releaseDate,
      trailerUrl,
    } = req.body;

    await Movie.create({
      name,
      description,
      casts,
      director,
      language,
      releaseDate,
      trailerUrl,
    });

    logger.info("successfully created the movie.");
    return res.status(201).json({
      success: true,
      error: {},
      message: "successfully created the movie.",
      data: {},
    });
  } catch (error) {
    logger.error({ error }, "creation of movie failed.");
    return res.status(500).json({
      success: false,
      error: error,
      message: "dreation of movie failed.",
      data: {},
    });
  }
};

export const deleteMovie = async (
  req: Request<{ id: string }>,
  res: Response
) => {
  try {
    const response = await Movie.deleteOne({ _id: req.params.id });
    return res.status(200).json({
      success: true,
      error: {},
      message: "successfully deleted the movie.",
      data: response,
    });
  } catch (error) {
    logger.error({ error }, "deletion of movie failed.");
    return res.status(500).json({
      success: false,
      error: error,
      message: "deletion of movie failed.",
      data: {},
    });
  }
};

export const getMovie = async (req: Request<{ id: string }>, res: Response) => {
  try {
    const movie = await Movie.findById({ _id: req.params.id });

    if (movie) {
      return res.status(200).json({
        success: true,
        error: {},
        message: "successfully fetched the movie.",
        data: movie,
      });
    }
    return res.status(404).json({
      success: false,
      error: {},
      message: "couldn't find the movie",
      data: {},
    });
  } catch (error) {
    logger.error({ error }, "fetching of movie failed.");
    return res.status(500).json({
      success: false,
      error: error,
      message: "fetching of movie failed.",
      data: {},
    });
  }
};
