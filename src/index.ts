import express from "express";
import bodyParser from "body-parser";

import config from "./config/config.js";

const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

app.get("/", (req, res, next) => {
  return res.status(200).json({
    message: "success",
  });
});

app.listen(config.PORT, () => {
  console.log(`server running on port ${config.PORT}`);
});
