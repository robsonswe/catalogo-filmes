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
      <div className="flex flex-col items-center gap-1 py-20 text-center">
        <p className="font-medium">Nenhum filme encontrado</p>
        <p className="text-sm text-muted-foreground">Tente buscar por outro título.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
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