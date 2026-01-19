/* eslint-disable @typescript-eslint/no-explicit-any */
import mongoose from "mongoose";
import type { MovieDto } from "../types/movie.type.js";
import type { TheatreDto } from "../types/theatre.type.js";
import { logger } from "../config/logger.js";

/**
 * Converts a Mongoose document or plain object into a MovieDto.
 *
 * This function acts as a boundary between the persistence layer
 * (Mongoose documents) and the API layer (DTOs).
 *
 * @param doc - Mongoose document or plain object representing a movie
 * @returns MovieDto suitable for API responses
 */
export function movieToDto(doc: any): MovieDto {
  const obj = doc.toObject ? doc.toObject() : doc;

  return {
    _id: String(obj._id),
    name: obj.name,
    description: obj.description,
    casts: obj.casts || [],
    director: obj.director,
    language: obj.language,
    releaseDate: obj.releaseDate?.toISOString?.() ?? obj.releaseDate,
    trailerUrl: obj.trailerUrl,
    releaseStatus: obj.releaseStatus,
    createdAt: obj.createdAt,
    updatedAt: obj.updatedAt,
  };
}

/**
 * Converts a Mongoose document or plain object into a TheatreDto.
 *
 * @param doc - Mongoose document or plain object representing a theatre
 * @returns TheatreDto suitable for API responses
 */
export function theatreToDto(doc: any): TheatreDto {
  const obj = doc.toObject ? doc.toObject() : doc;

  logger.info(obj, "objj");

  return {
    _id: String(obj._id),
    name: obj.name,
    description: obj.description,
    city: obj.city,
    pincode: obj.pincode,
    address: obj.address,
    movies: Array.isArray(obj.movies)
      ? obj.movies.map((m: any) =>
          typeof m === "string" || m instanceof mongoose.Types.ObjectId
            ? { _id: String(m) } // or throw / skip if unpopulated
            : movieToDto(m),
        )
      : [],
    createdAt: obj.createdAt,
    updatedAt: obj.updatedAt,
  };
}
