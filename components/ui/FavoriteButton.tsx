"use client";

import { Heart } from "lucide-react";
import { useFavorites } from "@/lib/hooks/useFavorites";
import { cn } from "@/lib/utils";

export function FavoriteButton({
  productId,
  className,
}: {
  productId: string;
  className?: string;
}) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const active = isFavorite(productId);

  return (
    <button
      type="button"
      aria-label={active ? "Retirer des favoris" : "Ajouter aux favoris"}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleFavorite(productId);
      }}
      className={cn(
        "flex h-10 w-10 items-center justify-center rounded-full bg-white/90 backdrop-blur transition-transform hover:scale-110 shadow-sm",
        className
      )}
    >
      <Heart
        size={18}
        className={cn(
          "transition-colors",
          active ? "fill-[var(--color-champagne-600)] text-[var(--color-champagne-600)]" : "text-[var(--color-ink)]"
        )}
      />
    </button>
  );
}
