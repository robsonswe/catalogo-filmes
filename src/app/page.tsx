"use client";

import MovieCatalog from "@/components/movies/movie-catalog";
import { getMovies } from "@/lib/movies";

export default function Home() {
  const movies = getMovies();

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">
      <MovieCatalog movies={movies} />
    </main>
  );
}