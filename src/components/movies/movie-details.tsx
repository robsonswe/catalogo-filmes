import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import type { Movie } from "@/types/movie";

type MovieDetailsProps = {
  movie: Movie;
};

export default function MovieDetails({ movie }: MovieDetailsProps) {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">
      <Link
        href="/"
        className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium hover:underline"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Voltar
      </Link>

      <article className="flex flex-col gap-6 sm:max-w-4xl sm:flex-row">
        <div className="relative aspect-[2/3] w-full shrink-0 overflow-hidden rounded-xl bg-muted sm:w-64">
          <Image
            src={movie.imagem}
            alt={movie.titulo}
            fill
            sizes="(max-width: 640px) 100vw, 256px"
            className="object-cover"
          />
        </div>

        <div className="flex flex-1 flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Badge variant="secondary" className="w-fit bg-primary/15 text-primary">
              {movie.genero}
            </Badge>
            <h1 className="text-2xl font-semibold sm:text-3xl">{movie.titulo}</h1>
            <p className="text-sm text-muted-foreground">{movie.ano}</p>
          </div>
          <Separator />
          <p className="leading-relaxed">{movie.sinopse}</p>
        </div>
      </article>
    </main>
  );
}