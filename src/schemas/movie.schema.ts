import { z } from "zod";

import { objectIdSchema } from "./common.schema.js";

export const createMovieSchema = z.object({
  name: z.string().min(1, "name is required"),
  description: z.string().min(2, "description is required"),
  casts: z.array(z.string()).min(1, "casts is required"),
  director: z.string().min(1, "director is required"),
  language: z.string().min(1, "language is required"),
  releaseDate: z.iso.datetime({ message: "releaseDate must be ISO datetime" }),
  trailerUrl: z.url("invalid trailerUrl"),
  releaseStatus: z.string().optional(),
});

export const updateMovieSchema = createMovieSchema;

export const patchMovieSchema = updateMovieSchema
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided",
  });

export const movieIdParamsSchema = z.object({
  id: objectIdSchema,
});

export type CreateMovieInput = z.infer<typeof createMovieSchema>;
export type UpdateMovieInput = z.infer<typeof updateMovieSchema>;
export type PatchMovieInput = z.infer<typeof patchMovieSchema>;
export type MovieIdParams = z.infer<typeof movieIdParamsSchema>;
