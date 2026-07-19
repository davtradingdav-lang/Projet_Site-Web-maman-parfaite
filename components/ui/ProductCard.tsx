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
      className="group relative flex flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-black/5 transition-shadow duration-300 hover:shadow-[0_20px_45px_-20px_rgba(120,90,60,0.35)]"
    >
      <Link href={`/produits/${product.id}`} className="relative block aspect-[4/5] overflow-hidden bg-[var(--color-beige-100)]">
        <Image
          src={product.image}
          alt={product.nom}
          fill
          sizes="(max-width: 768px) 50vw, (max-width: 1200px) 25vw, 20vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute left-3 top-3">
          <AvailabilityBadge status={product.disponibilite} />
        </div>
        <FavoriteButton productId={product.id} className="absolute right-3 top-3" />
      </Link>

      <div className="flex flex-1 flex-col gap-2 p-4 sm:p-5">
        <Link href={`/produits/${product.id}`}>
          <h3 className="font-serif text-lg text-[var(--color-ink)] transition-colors group-hover:text-[var(--color-champagne-700)]">
            {product.nom}
          </h3>
        </Link>
        <p className="line-clamp-2 text-sm text-[var(--color-ink-soft)]">{product.description}</p>
        <div className="mt-auto flex items-center justify-between pt-3">
          <span className="font-serif text-base font-semibold text-[var(--color-champagne-700)]">
            {formatPrix(product.prix)}
          </span>
        </div>
        <a
          href={getProductWhatsAppLink(product.nom)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1ebc59]"
        >
          <MessageCircle size={16} />
          Commander sur WhatsApp
        </a>
      </div>
    </motion.div>
  );
}
