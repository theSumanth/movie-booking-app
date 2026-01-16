import Theatre from "../models/theatre.model.js";
import type { CreateTheatreInput } from "../schemas/theatre.schema.js";
import type { TheatreDto } from "../types/theatre.dto.js";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function toDto(doc: any): TheatreDto {
  const obj = doc.toObject ? doc.toObject() : doc;
  return {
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

export default {
  createTheatre,
};
