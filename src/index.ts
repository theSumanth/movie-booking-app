import express from "express";
import mongoose from "mongoose";
import bodyParser from "body-parser";

import config from "./config/config.js";
import { logger } from "./config/logger.js";
import Movie from "./models/movie.model.js";

const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

app.get("/", (_req, res, _next) => {
  return res.status(200).json({
    message: "success",
  });
});

app.listen(config.PORT, async () => {
  logger.info({ port: config.PORT, env: config.NODE_ENV }, "server started");

  try {
    await mongoose.connect(config.DB_URL);
    logger.info("successfully connected to mongodb");

    Movie.create({
      name: "Varanasi",
      casts: ["Mahesh Babu", "Priyanka Chopra", "Prithvi Raj"],
      description: "Mythological time traveller thriller",
      director: "SS. Rajamouli",
      language: "Telugu",
      releaseDate: "Jan 26 2026",
      trailerUrl: "www.google.com",
    });
  } catch (err) {
    logger.info({ err }, "error on connecting to mongoose");
  }
});
