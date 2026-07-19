"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";

export function StoryPreview() {
  return (
    <section className="bg-white py-20">
      <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
        >
          <span className="mb-3 inline-block rounded-full bg-[var(--color-rose-100)] px-4 py-1 text-xs font-semibold tracking-[0.2em] text-[var(--color-champagne-700)] uppercase">
            Notre histoire
          </span>
          <h2 className="font-serif text-3xl leading-tight text-[var(--color-ink)] sm:text-4xl">
            Une passion transmise, une élégance partagée
          </h2>
          <p className="mt-5 leading-relaxed text-[var(--color-ink-soft)]">
            Maman Parfaite Ronelyam est née d&apos;un amour profond pour la beauté et
            l&apos;élégance africaine. Ce qui a commencé comme un petit comptoir au cœur
            de N&apos;Djamena est devenu un lieu où chaque femme, chaque homme, chaque
            enfant trouve une pièce qui lui ressemble.
          </p>
          <Link
            href="/histoire"
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-champagne-700)] hover:gap-3 transition-all"
          >
            Découvrir notre histoire <ArrowRight size={16} />
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="relative rounded-[2rem] bg-[var(--color-rose-50)] p-8 ring-1 ring-[var(--color-rose-100)] sm:p-10"
        >
          <p className="font-serif text-xl italic leading-relaxed text-[var(--color-ink)]">
            &ldquo;Chaque cliente qui entre chez nous repart avec plus qu&apos;un article :
            elle repart avec un peu plus de confiance en elle.&rdquo;
          </p>
          <p className="mt-6 text-sm font-semibold text-[var(--color-champagne-700)]">
            — L&apos;équipe Maman Parfaite Ronelyam
          </p>
        </motion.div>
      </Container>
    </section>
  );
}
