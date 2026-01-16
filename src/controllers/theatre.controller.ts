import type { RequestHandler } from "express";
import type { CreateTheatreInput } from "../schemas/theatre.schema.js";
import theatreService from "../services/theatre.service.js";
import { success } from "../utils/response.js";

const createTheatre: RequestHandler<
  Record<string, never>,
  unknown,
  CreateTheatreInput
> = async (req, res) => {
  const theatre = await theatreService.createTheatre(req.body);
  return success(res, 201, theatre, "successfully created the theatre");
};

export default {
  createTheatre,
};
