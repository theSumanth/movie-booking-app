export interface MovieDto {
  _id: string;
  name: string;
  description?: string;
  casts?: string[];
  director?: string;
  language?: string;
  releaseDate?: string; // ISO
  trailerUrl?: string;
  releaseStatus?: string;
}

export type CreateMovieDto = Omit<MovieDto, "_id">;
