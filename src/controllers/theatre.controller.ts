import type { RequestHandler } from "express";
import type {
  CreateTheatreInput,
  TheatreIdParams,
} from "../schemas/theatre.schema.js";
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

const deleteTheatre: RequestHandler<TheatreIdParams, unknown, null> = async (
  req,
  res,
) => {
  const { id } = req.params;
  const result = await theatreService.deleteTheatre(id);
  return success(
    res,
    200,
    result,
    `successfully deleted the theatre, id: ${id}`,
  );
};

const getTheatre: RequestHandler<TheatreIdParams, unknown, null> = async (
  req,
  res,
) => {
  const { id } = req.params;
  const theatre = await theatreService.getTheatre(id);
  return success(res, 200, theatre, "successfully fetched the theatre");
};

const getAllTheatres: RequestHandler = async (req, res) => {
  const theatre = await theatreService.fetchAllTheatres();
  return success(res, 200, theatre, "successfully fetched all the theatres");
};

export default {
  createTheatre,
  deleteTheatre,
  getTheatre,
  getAllTheatres,
};
