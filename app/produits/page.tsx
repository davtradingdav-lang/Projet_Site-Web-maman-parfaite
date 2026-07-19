import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { ProductsExplorer } from "@/components/home/ProductsExplorer";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "Nos produits",
  description:
    "Parcourez tous les produits de Maman Parfaite Ronelyam : vêtements, sacs, chaussures, pagnes, cosmétiques, parfums, bijoux et accessoires. Recherchez et commandez directement sur WhatsApp.",
};

export default function ProduitsPage() {
  return (
    <div className="bg-[var(--color-blanc-casse)] py-16 sm:py-20">
      <Container>
        <div className="mb-10 max-w-2xl">
          <span className="mb-4 inline-block rounded-full bg-[var(--color-rose-100)] px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-[var(--color-champagne-700)] uppercase">
            Boutique
          </span>
          <h1 className="font-serif text-4xl leading-tight text-[var(--color-ink)] sm:text-5xl">
            Tous nos produits
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--color-ink-soft)]">
            Recherchez et filtrez parmi notre sélection, puis commandez en un clic sur
            WhatsApp.
          </p>
        </div>
        <ProductsExplorer products={products} />
      </Container>
    </div>
  );
}
