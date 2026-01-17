import { NotFoundError } from "../errors/app-error.js";
import Theatre from "../models/theatre.model.js";
import type { CreateTheatreInput } from "../schemas/theatre.schema.js";
import type { TheatreDto } from "../types/theatre.dto.js";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function toDto(doc: any): TheatreDto {
  const obj = doc.toObject ? doc.toObject() : doc;
  return {
    _id: obj._id,
    name: obj.name,
    description: obj.description,
    city: obj.city,
    pincode: obj.pincode,
    address: obj.address,
  };
}

async function createTheatre(input: CreateTheatreInput): Promise<TheatreDto> {
  const theatreDoc = await Theatre.create(input);
  return toDto(theatreDoc);
}

async function deleteTheatre(id: string): Promise<{ deletedCount: number }> {
  const result = await Theatre.deleteOne({ _id: id });
  if (result.deletedCount === 0)
    throw new NotFoundError("Theatre not found", result);
  return { deletedCount: result.deletedCount ?? 0 };
}

async function getTheatre(id: string): Promise<TheatreDto> {
  const theatreDoc = await Theatre.findById(id);
  if (!theatreDoc) throw new NotFoundError("Theatre not found", { id: id });
  return toDto(theatreDoc);
}

async function fetchAllTheatres(): Promise<TheatreDto[]> {
  const theatreDocs = await Theatre.find().lean().exec();
  return theatreDocs.map(toDto);
}

export default {
  createTheatre,
  deleteTheatre,
  getTheatre,
  fetchAllTheatres,
};
