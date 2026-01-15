import { z } from "zod";

export const objectIdSchema = z
  .string()
  .regex(/^[0-9a-fA-F]{24}$/, "Invalid ObjectId");

export const createMovieSchema = z.object({
  name: z.string().min(1, "name is required"),
  description: z.string().min(1, "description is required"),
  casts: z.array(z.string()).min(1, "casts is required"),
  director: z.string().min(1, "director is required"),
  language: z.string().min(1, "language is required"),
  releaseDate: z.iso.datetime({ message: "releaseDate must be ISO datetime" }),
  trailerUrl: z.url("invalid trailerUrl"),
  releaseStatus: z.string().optional(),
});

export const movieIdParamSchema = z.object({
  id: objectIdSchema,
});

export type CreateMovieInput = z.infer<typeof createMovieSchema>;
export type MovieIdParams = z.infer<typeof movieIdParamSchema>;
