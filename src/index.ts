import express from "express";
import mongoose from "mongoose";
import bodyParser from "body-parser";

import config from "./config/config.js";
import { logger } from "./config/logger.js";
import movieRoutes from "./routes/movie.route.js";

const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

app.get("/health", (_req, res, _next) => {
  return res.status(200).json({
    message: "success",
  });
});

app.use(movieRoutes);

app.listen(config.PORT, async () => {
  logger.info({ port: config.PORT, env: config.NODE_ENV }, "server started");

  try {
    await mongoose.connect(config.DB_URL);
    logger.info("successfully connected to mongodb");
  } catch (err) {
    logger.error({ err }, "error on connecting to mongoose");
  }
});
