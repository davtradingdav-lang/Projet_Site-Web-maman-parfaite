"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { testimonials } from "@/data/testimonials";

export function Testimonials() {
  return (
    <section className="bg-[var(--color-beige-50)] py-20">
      <Container>
        <SectionTitle
          eyebrow="Elles nous font confiance"
          title="Ce que disent nos clientes et clients"
        />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="flex flex-col rounded-3xl bg-white p-6 ring-1 ring-black/5"
            >
              <Quote size={22} className="text-[var(--color-champagne-500)]" />
              <p className="mt-4 flex-1 text-sm leading-relaxed text-[var(--color-ink-soft)]">
                {t.message}
              </p>
              <div className="mt-5 flex items-center gap-1">
                {Array.from({ length: t.note }).map((_, i) => (
                  <Star key={i} size={14} className="fill-[var(--color-champagne-500)] text-[var(--color-champagne-500)]" />
                ))}
              </div>
              <p className="mt-3 text-sm font-semibold text-[var(--color-ink)]">
                {t.nom} <span className="font-normal text-[var(--color-ink-soft)]">· {t.ville}</span>
              </p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
