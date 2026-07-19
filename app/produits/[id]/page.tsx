import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { MessageCircle, ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { AvailabilityBadge } from "@/components/ui/AvailabilityBadge";
import { FavoriteButton } from "@/components/ui/FavoriteButton";
import { ProductCard } from "@/components/ui/ProductCard";
import { products, getProductById, getProductsByCategory } from "@/data/products";
import { getCategoryBySlug } from "@/data/categories";
import { formatPrix } from "@/lib/utils";
import { getProductWhatsAppLink } from "@/lib/whatsapp";

export function generateStaticParams() {
  return products.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = getProductById(id);
  if (!product) return {};

  return {
    title: product.nom,
    description: product.description,
    openGraph: {
      images: [{ url: product.image, width: 800, height: 1000, alt: product.nom }],
    },
  };
}

export default async function ProduitPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProductById(id);
  if (!product) notFound();

  const category = getCategoryBySlug(product.categorie);
  const similar = getProductsByCategory(product.categorie).filter((p) => p.id !== product.id);

  return (
    <div className="bg-[var(--color-blanc-casse)] py-12 sm:py-16">
      <Container>
        <Link
          href="/produits"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-[var(--color-ink-soft)] hover:text-[var(--color-champagne-700)]"
        >
          <ArrowLeft size={16} /> Retour aux produits
        </Link>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl bg-[var(--color-beige-100)] ring-1 ring-black/5">
            <Image
              src={product.image}
              alt={product.nom}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <FavoriteButton productId={product.id} className="absolute right-4 top-4" />
          </div>

          <div className="flex flex-col">
            {category && (
              <Link
                href={`/collections/${category.slug}`}
                className="mb-3 inline-block w-fit rounded-full bg-[var(--color-rose-100)] px-4 py-1 text-xs font-semibold tracking-[0.15em] text-[var(--color-champagne-700)] uppercase hover:bg-[var(--color-rose-200)]"
              >
                {category.nom}
              </Link>
            )}
            <h1 className="font-serif text-3xl leading-tight text-[var(--color-ink)] sm:text-4xl">
              {product.nom}
            </h1>
            <div className="mt-4 flex items-center gap-4">
              <span className="font-serif text-2xl font-semibold text-[var(--color-champagne-700)]">
                {formatPrix(product.prix)}
              </span>
              <AvailabilityBadge status={product.disponibilite} />
            </div>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-[var(--color-ink-soft)]">
              {product.description}
            </p>

            <a
              href={getProductWhatsAppLink(product.nom)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex w-fit items-center justify-center gap-2 rounded-full bg-[#25D366] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#1ebc59]"
            >
              <MessageCircle size={18} />
              Commander sur WhatsApp
            </a>
          </div>
        </div>

        {similar.length > 0 && (
          <div className="mt-20">
            <h2 className="mb-6 font-serif text-2xl text-[var(--color-ink)]">
              Vous aimerez aussi
            </h2>
            <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
              {similar.slice(0, 4).map((p, index) => (
                <ProductCard key={p.id} product={p} index={index} />
              ))}
            </div>
          </div>
        )}
      </Container>
    </div>
  );
}
