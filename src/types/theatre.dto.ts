import type { MovieDto } from "./movie.dto.js";

export interface TheatreDto {
  _id: string;
  name: string;
  description?: string;
  pincode: string;
  city: string;
  address?: string;
  movies: MovieDto[];
}
