"use client";

import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useFavorites } from "@/hooks/useFavorites";
import { cn } from "@/lib/utils";

interface FavoriteButtonProps {
  city: { name: string; lat: number; lon: number; country?: string };
}

export function FavoriteButton({ city }: FavoriteButtonProps) {
  const { isFavorite, toggleFavorite, loaded } = useFavorites();
  const active = loaded && isFavorite(city.name);

  return (
    <Button
      variant="outline"
      size="icon"
      onClick={() => toggleFavorite(city)}
      aria-label={active ? "Remove from favorites" : "Add to favorites"}
      title={active ? "Remove from favorites" : "Add to favorites"}
    >
      <Star className={cn("h-4 w-4", active && "fill-yellow-400 text-yellow-500")} />
    </Button>
  );
}
