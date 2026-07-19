"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { Product } from "@/types/product";
import { formatPrix } from "@/lib/utils";
import { getProductWhatsAppLink } from "@/lib/whatsapp";
import { AvailabilityBadge } from "@/components/ui/AvailabilityBadge";
import { FavoriteButton } from "@/components/ui/FavoriteButton";

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.08, ease: "easeOut" }}
      className="group relative flex flex-col overflow-hidden rounded-[2.5rem] bg-white ring-1 ring-[var(--color-rose-100)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_70px_-32px_rgba(120,90,60,0.45)]"
    >
      <Link href={`/produits/${product.id}`} className="relative block aspect-[4/5] overflow-hidden bg-[var(--color-beige-100)]">
        <Image
          src={product.image}
          alt={product.nom}
          fill
          sizes="(max-width: 768px) 50vw, (max-width: 1200px) 25vw, 20vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
        <div className="absolute left-4 top-4">
          <AvailabilityBadge status={product.disponibilite} />
        </div>
        <FavoriteButton productId={product.id} className="absolute right-4 top-4" />
      </Link>

      <div className="flex flex-1 flex-col gap-3 p-5 sm:p-6">
        <Link href={`/produits/${product.id}`}>
          <h3 className="font-serif text-lg text-[var(--color-ink)] transition-colors group-hover:text-[var(--color-champagne-700)]">
            {product.nom}
          </h3>
        </Link>
        <p className="line-clamp-2 text-sm leading-relaxed text-[var(--color-ink-soft)]">
          {product.description}
        </p>
        <div className="mt-auto flex flex-col gap-3 pt-4">
          <span className="font-serif text-base font-semibold text-[var(--color-champagne-700)]">
            {formatPrix(product.prix)}
          </span>
          <a
            href={getProductWhatsAppLink(product.nom)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--color-champagne-600)] px-4 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[var(--color-champagne-700)]"
          >
            <MessageCircle size={16} />
            Commander sur WhatsApp
          </a>
        </div>
      </div>
    </motion.div>
  );
}
