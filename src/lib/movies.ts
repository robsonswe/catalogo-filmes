import movies from "@/data/movies.json";
import type { Movie } from "@/types/movie";

export function getMovies(): Movie[] {
  return movies;
}

export function getMovieById(id: number): Movie | undefined {
  return movies.find((movie) => movie.id === id);
}
