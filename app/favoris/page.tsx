import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { FavoritesView } from "@/components/home/FavoritesView";

export const metadata: Metadata = {
  title: "Mes favoris",
  description: "Retrouvez les produits Maman Parfaite Ronelyam que vous avez ajoutés à vos favoris.",
  robots: { index: false, follow: true },
};

export default function FavorisPage() {
  return (
    <div className="bg-[var(--color-blanc-casse)] py-16 sm:py-20">
      <Container>
        <div className="mb-10 max-w-2xl">
          <span className="mb-4 inline-block rounded-full bg-[var(--color-rose-100)] px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-[var(--color-champagne-700)] uppercase">
            Vos préférés
          </span>
          <h1 className="font-serif text-4xl leading-tight text-[var(--color-ink)] sm:text-5xl">
            Mes favoris
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--color-ink-soft)]">
            Retrouvez ici tous les articles que vous avez aimés.
          </p>
        </div>
        <FavoritesView />
      </Container>
    </div>
  );
}
