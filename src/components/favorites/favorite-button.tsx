"use client";

import { Heart } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type FavoriteButtonProps = {
  id: number;
  isFavorite: boolean;
  onToggle: (id: number) => void;
  className?: string;
};

export default function FavoriteButton({
  id,
  isFavorite,
  onToggle,
  className,
}: FavoriteButtonProps) {
  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      aria-label={isFavorite ? "Remover dos favoritos" : "Adicionar aos favoritos"}
      aria-pressed={isFavorite}
      className={cn(
        "rounded-full bg-background/80 backdrop-blur transition-transform active:scale-90",
        isFavorite && "text-primary",
        className,
      )}
      onClick={() => onToggle(id)}
    >
      <Heart
        className={cn(
          "size-4 transition-transform",
          isFavorite && "scale-110 fill-current",
        )}
        aria-hidden="true"
      />
    </Button>
  );
}