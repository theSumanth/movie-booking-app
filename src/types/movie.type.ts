export interface CreateMovieReqBody {
  name: string;
  description: string;
  casts: string[];
  director: string;
  language: string;
  releaseDate: string;
  trailerUrl: string;
  releaseStatus?: string;
}
