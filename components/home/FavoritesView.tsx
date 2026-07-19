"use client";

import { HeartOff } from "lucide-react";
import { useFavorites } from "@/lib/hooks/useFavorites";
import { ProductCard } from "@/components/ui/ProductCard";
import { products } from "@/data/products";
import { Button } from "@/components/ui/Button";

export function FavoritesView() {
  const { favorites, hydrated } = useFavorites();
  const favoriteProducts = products.filter((p) => favorites.includes(p.id));

  if (!hydrated) {
    return (
      <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="aspect-[4/5] animate-pulse rounded-3xl bg-[var(--color-beige-100)]" />
        ))}
      </div>
    );
  }

  if (favoriteProducts.length === 0) {
    return (
      <div className="flex flex-col items-center gap-5 rounded-3xl bg-[var(--color-beige-50)] px-6 py-16 text-center">
        <HeartOff size={36} className="text-[var(--color-champagne-500)]" />
        <p className="max-w-md text-[var(--color-ink-soft)]">
          Vous n&apos;avez pas encore ajouté de favoris. Parcourez nos produits et
          appuyez sur le cœur pour les retrouver ici.
        </p>
        <Button href="/produits">Découvrir les produits</Button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
      {favoriteProducts.map((product, index) => (
        <ProductCard key={product.id} product={product} index={index} />
      ))}
    </div>
  );
}
