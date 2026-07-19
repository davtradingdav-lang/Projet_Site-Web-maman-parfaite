"use client";

import { useMemo, useState } from "react";
import { SearchBar } from "@/components/ui/SearchBar";
import { ProductCard } from "@/components/ui/ProductCard";
import { cn } from "@/lib/utils";
import { Product } from "@/types/product";
import { categories } from "@/data/categories";

export function ProductsExplorer({ products }: { products: Product[] }) {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      const matchesQuery =
        q.length === 0 ||
        p.nom.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q);
      const matchesCategory = !activeCategory || p.categorie === activeCategory;
      return matchesQuery && matchesCategory;
    });
  }, [products, query, activeCategory]);

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4">
        <SearchBar value={query} onChange={setQuery} placeholder="Rechercher une robe, un sac, un parfum..." />
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setActiveCategory(null)}
            className={cn(
              "rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition-all duration-300",
              activeCategory === null
                ? "bg-[var(--color-champagne-600)] text-white shadow-[0_10px_30px_-20px_rgba(212,175,55,0.45)]"
                : "bg-white text-[var(--color-ink-soft)] ring-1 ring-[var(--color-rose-200)] hover:bg-[var(--color-rose-50)]"
            )}
          >
            Tout
          </button>
          {categories.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              onClick={() => setActiveCategory(cat.slug)}
              className={cn(
                "rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition-all duration-300",
                activeCategory === cat.slug
                  ? "bg-[var(--color-champagne-600)] text-white shadow-[0_10px_30px_-20px_rgba(212,175,55,0.45)]"
                  : "bg-white text-[var(--color-ink-soft)] ring-1 ring-[var(--color-rose-200)] hover:bg-[var(--color-rose-50)]"
              )}
            >
              {cat.nom}
            </button>
          ))}
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {filtered.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      ) : (
        <p className="rounded-3xl bg-[var(--color-beige-50)] p-10 text-center text-[var(--color-ink-soft)]">
          Aucun produit ne correspond à votre recherche pour le moment.
        </p>
      )}
    </div>
  );
}
