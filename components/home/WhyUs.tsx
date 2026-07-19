"use client";

import { motion } from "framer-motion";
import { Gem, ShieldCheck, Truck, MessageCircleHeart } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";

const points = [
  {
    icon: Gem,
    titre: "Qualité premium",
    description: "Des articles sélectionnés avec exigence pour leur qualité et leur élégance.",
  },
  {
    icon: MessageCircleHeart,
    titre: "Commande facile",
    description: "Commandez en quelques secondes directement sur WhatsApp.",
  },
  {
    icon: Truck,
    titre: "Disponibilité rapide",
    description: "Une boutique ouverte 6 jours sur 7 pour répondre à vos besoins.",
  },
  {
    icon: ShieldCheck,
    titre: "Confiance assurée",
    description: "Une relation de confiance construite avec chaque cliente et client.",
  },
];

export function WhyUs() {
  return (
    <section className="bg-white py-20">
      <Container>
        <SectionTitle
          eyebrow="Pourquoi nous choisir"
          title="L'élégance en toute confiance"
          description="Chez Maman Parfaite Ronelyam, chaque détail compte pour vous offrir une expérience à la hauteur de votre style."
        />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {points.map((point, index) => (
            <motion.div
              key={point.titre}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="rounded-3xl bg-[var(--color-beige-50)] p-7 ring-1 ring-black/5"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[var(--color-champagne-600)] ring-1 ring-[var(--color-rose-200)]">
                <point.icon size={22} />
              </div>
              <h3 className="font-serif text-lg text-[var(--color-ink)]">{point.titre}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-soft)]">
                {point.description}
              </p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
