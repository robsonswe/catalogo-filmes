import MovieCard from "@/components/movies/movie-card";
import type { Movie } from "@/types/movie";

type MovieGridProps = {
  movies: Movie[];
  isFavorite: (id: number) => boolean;
  onToggleFavorite: (id: number) => void;
};

export default function MovieGrid({
  movies,
  isFavorite,
  onToggleFavorite,
}: MovieGridProps) {
  if (movies.length === 0) {
    return (
      <p className="py-16 text-center text-muted-foreground">
        Nenhum filme encontrado para a busca.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          isFavorite={isFavorite(movie.id)}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  );
}