import z from "zod";
import { objectIdSchema } from "./common.schema.js";

//body
export const createTheatreSchema = z.object({
  name: z.string().min(2, "name is required"),
  description: z.string().optional(),
  city: z.string().min(2, "city is required"),
  pincode: z.string().min(2, "pincode is required"),
  address: z.string().optional(),
});

export const updateTheatreSchema = createTheatreSchema;

export const patchTheatreSchema = updateTheatreSchema
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided",
  });

export const theatreMoviesPatchSchema = z.object({
  movieIds: z.array(objectIdSchema).min(1, "At least one movieId is required"),
  insert: z.boolean(), // true = add, false = remove
});

//params
export const theatreIdParamsSchema = z.object({
  id: objectIdSchema,
});

export const theatreIdAndMovieIdParamsSchema = z.object({
  theatreId: objectIdSchema,
  movieId: objectIdSchema,
});

//query params
export const theatreFilterQuery = z.object({
  // filters
  city: z.string().optional(),
  pincode: z.string().optional(),
  name: z.string().optional(),
  movieId: objectIdSchema.optional(),

  // pagination
  page: z.string().transform(Number).pipe(z.number().int().min(1)).optional(),

  limit: z
    .string()
    .transform(Number)
    .pipe(z.number().int().min(1).max(100))
    .optional(),
});

export type CreateTheatreInput = z.infer<typeof createTheatreSchema>;
export type UpdateTheatreInput = z.infer<typeof updateTheatreSchema>;
export type PatchTheatreInput = z.infer<typeof patchTheatreSchema>;
export type TheatreMoviesPatchInput = z.infer<typeof theatreMoviesPatchSchema>;

export type TheatreIdParams = z.infer<typeof theatreIdParamsSchema>;
export type TheatreIdMovieIdParams = z.infer<
  typeof theatreIdAndMovieIdParamsSchema
>;

export type TheatreFilterQuery = z.infer<typeof theatreFilterQuery>;
