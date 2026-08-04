"use client";

import MovieCatalog from "@/components/movies/movie-catalog";
import { getMovies } from "@/lib/movies";

export default function Home() {
  const movies = getMovies();

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">
      <h1 className="mb-6 text-2xl font-semibold sm:text-3xl">
        Catálogo de Filmes
      </h1>
      <MovieCatalog movies={movies} />
    </main>
  );
}