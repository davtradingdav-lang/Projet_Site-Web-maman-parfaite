"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { categories } from "@/data/categories";

export function CategoriesGrid() {
  return (
    <section className="bg-[var(--color-beige-50)] py-20">
      <Container>
        <SectionTitle
          eyebrow="Nos univers"
          title="Explorez nos collections"
          description="Dix univers pensés pour habiller, embellir et sublimer chaque moment de votre vie."
        />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {categories.map((cat, index) => (
            <motion.div
              key={cat.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: (index % 5) * 0.07 }}
            >
              <Link
                href={`/collections/${cat.slug}`}
                className="group relative block aspect-square overflow-hidden rounded-2xl ring-1 ring-black/5"
              >
                <Image
                  src={cat.image}
                  alt={cat.nom}
                  fill
                  sizes="(max-width: 768px) 40vw, 20vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
                <span className="absolute inset-x-0 bottom-0 p-3 text-center font-serif text-sm font-medium text-white sm:text-base">
                  {cat.nom}
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
