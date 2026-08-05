"use client";

import { useState } from "react";

import MovieGrid from "@/components/movies/movie-grid";
import SearchBar from "@/components/search/search-bar";
import { useFavorites } from "@/hooks/use-favorites";
import type { Movie } from "@/types/movie";

type MovieCatalogProps = {
  movies: Movie[];
};

export default function MovieCatalog({ movies }: MovieCatalogProps) {
  const [search, setSearch] = useState("");
  const { toggleFavorite, isFavorite } = useFavorites();

  const filtered = movies.filter((movie) =>
    movie.titulo.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold sm:text-3xl">Filmes</h1>
          <p className="font-mono text-xs tracking-wide text-muted-foreground">
            {filtered.length} de {movies.length} títulos
          </p>
        </div>
        <SearchBar value={search} onChange={setSearch} />
      </div>
      <MovieGrid
        movies={filtered}
        isFavorite={isFavorite}
        onToggleFavorite={toggleFavorite}
      />
    </div>
  );
}