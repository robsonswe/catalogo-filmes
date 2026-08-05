import Image from "next/image";
import Link from "next/link";

import FavoriteButton from "@/components/favorites/favorite-button";
import type { Movie } from "@/types/movie";

type MovieCardProps = {
  movie: Movie;
  isFavorite: boolean;
  onToggleFavorite: (id: number) => void;
};

export default function MovieCard({
  movie,
  isFavorite,
  onToggleFavorite,
}: MovieCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-lg border border-border bg-card p-3 transition-colors duration-200 hover:border-primary/40">
      <div className="relative aspect-[2/3] overflow-hidden rounded-md bg-muted">
        <Image
          src={movie.imagem}
          alt={movie.titulo}
          fill
          sizes="(max-width: 768px) 50vw, (max-width: 1280px) 33vw, 25vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <FavoriteButton
          id={movie.id}
          isFavorite={isFavorite}
          onToggle={onToggleFavorite}
          className="absolute top-2 right-2 z-10 size-8 bg-background/70 text-foreground backdrop-blur hover:bg-background/90"
        />
      </div>

      <div className="flex flex-col gap-1.5 pt-3">
        <h3 className="line-clamp-1 text-sm font-medium">{movie.titulo}</h3>
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-xs tracking-wide text-muted-foreground uppercase">
            {movie.genero} · {movie.ano}
          </span>
          <Link
            href={`/filme/${movie.id}`}
            className="shrink-0 font-mono text-xs font-semibold tracking-wide text-primary uppercase hover:underline"
          >
            Saiba Mais
          </Link>
        </div>
      </div>
    </article>
  );
}