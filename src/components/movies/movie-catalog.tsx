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
      <SearchBar value={search} onChange={setSearch} />
      <MovieGrid
        movies={filtered}
        isFavorite={isFavorite}
        onToggleFavorite={toggleFavorite}
      />
    </div>
  );
}