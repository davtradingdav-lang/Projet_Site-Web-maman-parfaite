import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { categories } from "@/data/categories";

export const metadata: Metadata = {
  title: "Collections",
  description:
    "Découvrez toutes les collections Maman Parfaite Ronelyam : vêtements, sacs, chaussures, pagnes, cosmétiques, parfums, bijoux et accessoires.",
};

export default function CollectionsPage() {
  return (
    <div className="bg-[var(--color-blanc-casse)] py-16 sm:py-20">
      <Container>
        <div className="mb-12 max-w-2xl">
          <span className="mb-4 inline-block rounded-full bg-[var(--color-rose-100)] px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-[var(--color-champagne-700)] uppercase">
            Collections
          </span>
          <h1 className="font-serif text-4xl leading-tight text-[var(--color-ink)] sm:text-5xl">
            Toutes nos collections
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--color-ink-soft)]">
            Dix univers pensés avec soin pour habiller, embellir et sublimer chaque
            moment de votre vie.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/collections/${cat.slug}`}
              className="group relative aspect-[4/3] overflow-hidden rounded-3xl ring-1 ring-black/5"
            >
              <Image
                src={cat.image}
                alt={cat.nom}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <h2 className="font-serif text-xl text-white">{cat.nom}</h2>
                <p className="mt-1 line-clamp-2 text-sm text-white/80">{cat.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </div>
  );
}
