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
    <article className="relative flex flex-row items-center gap-3 overflow-hidden rounded-lg border border-border bg-card p-3 sm:flex-col sm:items-stretch sm:gap-0">
      <div className="relative aspect-[2/3] w-20 shrink-0 overflow-hidden rounded-md bg-muted sm:w-full">
        <Image
          src={movie.imagem}
          alt={movie.titulo}
          fill
          sizes="(max-width: 640px) 80px, (max-width: 768px) 100vw, 33vw"
          className="object-cover"
        />
      </div>

      <FavoriteButton
        id={movie.id}
        isFavorite={isFavorite}
        onToggle={onToggleFavorite}
        className="absolute top-3 right-3 z-10 size-8 bg-background/70 text-foreground backdrop-blur hover:bg-background/90 max-sm:hidden sm:top-2 sm:right-2"
      />

      <div className="flex min-w-0 flex-1 flex-col gap-1.5 sm:pt-3">
        <h3 className="line-clamp-1 text-sm font-medium">{movie.titulo}</h3>
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-xs tracking-wide text-muted-foreground uppercase">
            {movie.genero} · {movie.ano}
          </span>
          <FavoriteButton
            id={movie.id}
            isFavorite={isFavorite}
            onToggle={onToggleFavorite}
            className="size-7 shrink-0 sm:hidden"
          />
        </div>
        <Link
          href={`/filme/${movie.id}`}
          className="shrink-0 self-start font-mono text-xs font-semibold tracking-wide text-primary uppercase hover:underline sm:self-auto"
        >
          Saiba Mais
        </Link>
      </div>
    </article>
  );
}