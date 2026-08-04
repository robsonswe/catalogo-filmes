import Image from "next/image";
import Link from "next/link";

import FavoriteButton from "@/components/favorites/favorite-button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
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
    <Card className="relative overflow-hidden">
      <div className="relative aspect-[2/3] overflow-hidden bg-muted">
        <Image
          src={movie.imagem}
          alt={movie.titulo}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
          className="object-cover"
        />
        <div className="absolute top-3 right-3 z-10">
          <FavoriteButton
            id={movie.id}
            isFavorite={isFavorite}
            onToggle={onToggleFavorite}
          />
        </div>
      </div>
      <CardHeader className="pt-(--card-spacing)">
        <Badge variant="secondary">{movie.genero}</Badge>
        <CardTitle>{movie.titulo}</CardTitle>
      </CardHeader>
      <CardFooter>
        <Link
          href={`/filme/${movie.id}`}
          className="text-sm font-medium hover:underline"
        >
          Saiba Mais
        </Link>
      </CardFooter>
    </Card>
  );
}