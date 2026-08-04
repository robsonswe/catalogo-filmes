import type { Metadata } from "next";
import { notFound } from "next/navigation";

import MovieDetails from "@/components/movies/movie-details";
import { getMovieById } from "@/lib/movies";

type MovieDetailsPageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({
  params,
}: MovieDetailsPageProps): Promise<Metadata> {
  const { id } = await params;
  const movie = getMovieById(Number(id));

  return {
    title: movie ? movie.titulo : "Filme não encontrado",
  };
}

export default async function MovieDetailsPage({
  params,
}: MovieDetailsPageProps) {
  const { id } = await params;
  const movie = getMovieById(Number(id));

  if (!movie) {
    notFound();
  }

  return <MovieDetails movie={movie} />;
}