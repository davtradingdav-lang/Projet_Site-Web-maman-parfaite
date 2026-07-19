import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { ProductCard } from "@/components/ui/ProductCard";
import { categories, getCategoryBySlug } from "@/data/categories";
import { getProductsByCategory } from "@/data/products";

export function generateStaticParams() {
  return categories.map((cat) => ({ slug: cat.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return {};

  return {
    title: category.nom,
    description: category.description,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  const products = getProductsByCategory(category.slug);

  return (
    <div className="bg-[var(--color-blanc-casse)] py-16 sm:py-20">
      <Container>
        <div className="mb-12 max-w-2xl">
          <span className="mb-4 inline-block rounded-full bg-[var(--color-rose-100)] px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-[var(--color-champagne-700)] uppercase">
            Collection
          </span>
          <h1 className="font-serif text-4xl leading-tight text-[var(--color-ink)] sm:text-5xl">
            {category.nom}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--color-ink-soft)]">
            {category.description}
          </p>
        </div>

        {products.length > 0 ? (
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
            {products.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        ) : (
          <p className="rounded-3xl bg-[var(--color-beige-50)] p-10 text-center text-[var(--color-ink-soft)]">
            De nouveaux articles arrivent bientôt dans cette collection. Contactez-nous
            sur WhatsApp pour être informé(e) en priorité.
          </p>
        )}
      </Container>
    </div>
  );
}
