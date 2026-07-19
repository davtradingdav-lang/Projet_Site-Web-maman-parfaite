"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle, Sparkles } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { getWhatsAppLink, getGeneralWhatsAppMessage } from "@/lib/whatsapp";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[var(--color-beige-50)] pt-10 pb-16 sm:pt-16 sm:pb-24">
      <div className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-[var(--color-rose-100)] blur-3xl opacity-70" />
      <div className="pointer-events-none absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-[var(--color-champagne-100)] blur-3xl opacity-60" />

      <Container className="relative grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: "easeOut" }}
          className="order-2 lg:order-1"
        >
          <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-xs font-semibold tracking-[0.18em] text-[var(--color-champagne-700)] ring-1 ring-[var(--color-rose-200)] uppercase shadow-sm">
            <Sparkles size={14} />
            Boutique premium à N&apos;Djamena
          </span>
          <h1 className="font-serif text-4xl leading-[1.05] text-[var(--color-ink)] sm:text-5xl lg:text-[3.6rem]">
            Bienvenue chez
            <span className="block text-[var(--color-champagne-700)]">Maman Parfaite Ronelyam</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--color-ink-soft)] sm:text-lg">
            Une sélection raffinée de robes, sacs, chaussures, pagnes, cosmétiques et bijoux,
            pensée pour une élégance féminine et haut de gamme.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Button href="/collections" icon={<ArrowRight size={16} />} className="order-1">
              Découvrir la collection
            </Button>
            <Button
              variant="whatsapp"
              href={getWhatsAppLink(getGeneralWhatsAppMessage())}
              target="_blank"
              icon={<MessageCircle size={16} />}
            >
              Contacter sur WhatsApp
            </Button>
          </div>

          <div className="mt-12 grid grid-cols-3 gap-6 rounded-[2rem] bg-white/80 px-5 py-6 shadow-[0_18px_60px_-42px_rgba(120,90,60,0.45)] ring-1 ring-[var(--color-rose-100)]">
            <div>
              <p className="font-serif text-2xl text-[var(--color-champagne-700)]">10+</p>
              <p className="text-xs uppercase tracking-[0.18em] text-[var(--color-ink-soft)]">Catégories</p>
            </div>
            <div>
              <p className="font-serif text-2xl text-[var(--color-champagne-700)]">100%</p>
              <p className="text-xs uppercase tracking-[0.18em] text-[var(--color-ink-soft)]">Élégance</p>
            </div>
            <div>
              <p className="font-serif text-2xl text-[var(--color-champagne-700)]">6j/7</p>
              <p className="text-xs uppercase tracking-[0.18em] text-[var(--color-ink-soft)]">Disponibilité</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, ease: "easeOut", delay: 0.15 }}
          className="order-1 lg:order-2"
        >
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[3rem] ring-1 ring-[var(--color-rose-100)] shadow-[0_28px_80px_-42px_rgba(120,90,60,0.45)] sm:max-w-lg">
            <Image
              src="/hero/maman-ronelyam.jpg"
              alt="Maman Parfaite Ronelyam"
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 45vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mx-auto -mt-12 w-fit rounded-[1.75rem] bg-white px-7 py-5 text-center shadow-[0_20px_55px_-20px_rgba(120,90,60,0.42)] ring-1 ring-[var(--color-rose-100)]"
          >
            <p className="font-serif text-sm leading-relaxed text-[var(--color-champagne-700)]">
              &ldquo;La mode, la beauté et l&apos;élégance qui vous ressemblent.&rdquo;
            </p>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
