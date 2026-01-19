import type { MovieDto } from "./movie.type.js";

export interface TheatreDto {
  _id: string;
  name: string;
  description?: string;
  pincode: string;
  city: string;
  address?: string;
  movies: MovieDto[];
  createdAt: string;
  updatedAt: string;
}
