"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import FavoriteButton from "@/components/favorites/favorite-button";
import { useFavorites } from "@/hooks/use-favorites";
import type { Movie } from "@/types/movie";

type MovieDetailsProps = {
  movie: Movie;
};

export default function MovieDetails({ movie }: MovieDetailsProps) {
  const { isFavorite, toggleFavorite } = useFavorites();

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">
      <Link
        href="/"
        className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium hover:underline"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Voltar
      </Link>

      <article className="flex flex-col gap-6">
        <div className="flex items-start gap-4 sm:gap-10">
          <div className="relative aspect-[2/3] w-24 shrink-0 overflow-hidden rounded-md border border-border bg-muted sm:w-64">
            <Image
              src={movie.imagem}
              alt={movie.titulo}
              fill
              sizes="(max-width: 640px) 96px, 256px"
              className="object-cover"
            />
          </div>

          <div className="flex min-w-0 flex-1 flex-col gap-2">
            <div className="flex items-start justify-between gap-4">
              <h1 className="text-2xl font-semibold tracking-tight sm:text-4xl">
                {movie.titulo}
              </h1>
              <FavoriteButton
                id={movie.id}
                isFavorite={isFavorite(movie.id)}
                onToggle={toggleFavorite}
                className="size-9 shrink-0 bg-transparent backdrop-blur-none sm:size-10"
              />
            </div>
            <p className="font-mono text-xs tracking-wide text-muted-foreground uppercase">
              {movie.genero} · {movie.ano}
            </p>
          </div>
        </div>

        <div className="rounded-lg border border-border bg-card p-6">
          <p className="max-w-prose leading-relaxed text-foreground/80">
            {movie.sinopse}
          </p>
        </div>
      </article>
    </main>
  );
}