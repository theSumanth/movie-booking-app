import z from "zod";

export const createTheatreSchema = z.object({
  name: z.string().min(2, "name is required"),
  description: z.string().optional(),
  city: z.string().min(2, "city is required"),
  pincode: z.string().min(2, "pincode is required"),
  address: z.string().optional(),
});

export type CreateTheatreInput = z.infer<typeof createTheatreSchema>;
