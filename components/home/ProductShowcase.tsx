import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { ProductCard } from "@/components/ui/ProductCard";
import { Product } from "@/types/product";

export function ProductShowcase({
  eyebrow,
  title,
  description,
  products,
  ctaHref = "/produits",
  ctaLabel = "Voir tous les produits",
  tone = "white",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  products: Product[];
  ctaHref?: string;
  ctaLabel?: string;
  tone?: "white" | "beige";
}) {
  if (products.length === 0) return null;

  return (
    <section className={tone === "white" ? "bg-white py-20" : "bg-[var(--color-beige-50)] py-20"}>
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionTitle eyebrow={eyebrow} title={title} description={description} align="left" className="mb-0" />
          <Link
            href={ctaHref}
            className="mb-10 inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[var(--color-champagne-700)] hover:gap-3 transition-all"
          >
            {ctaLabel} <ArrowRight size={16} />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {products.slice(0, 4).map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </Container>
    </section>
  );
}
