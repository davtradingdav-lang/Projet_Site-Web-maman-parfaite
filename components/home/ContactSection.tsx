"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Clock, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { siteConfig } from "@/lib/site-config";
import { getWhatsAppLink, getGeneralWhatsAppMessage } from "@/lib/whatsapp";

export function ContactSection() {
  return (
    <section className="bg-[var(--color-beige-50)] py-20">
      <Container>
        <SectionTitle
          eyebrow="Contact"
          title="Venez nous rencontrer"
          description="Nous sommes disponibles en boutique et sur WhatsApp pour répondre à toutes vos questions."
        />
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
            className="flex flex-col gap-5 rounded-3xl bg-white p-7 ring-1 ring-black/5 sm:p-9"
          >
            <div className="flex gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[var(--color-rose-50)] text-[var(--color-champagne-600)]">
                <MapPin size={20} />
              </div>
              <div>
                <h3 className="font-serif text-base text-[var(--color-ink)]">Adresse</h3>
                <p className="mt-1 text-sm leading-relaxed text-[var(--color-ink-soft)]">
                  {siteConfig.adresse.ligne1}<br />
                  {siteConfig.adresse.ligne2}<br />
                  {siteConfig.adresse.ligne3}<br />
                  {siteConfig.adresse.ville}, {siteConfig.adresse.pays}
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[var(--color-rose-50)] text-[var(--color-champagne-600)]">
                <Phone size={20} />
              </div>
              <div>
                <h3 className="font-serif text-base text-[var(--color-ink)]">Téléphone</h3>
                <a href={`tel:${siteConfig.telephone}`} className="mt-1 block text-sm text-[var(--color-ink-soft)] hover:text-[var(--color-champagne-700)]">
                  {siteConfig.telephoneAffichage}
                </a>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[var(--color-rose-50)] text-[var(--color-champagne-600)]">
                <Clock size={20} />
              </div>
              <div>
                <h3 className="font-serif text-base text-[var(--color-ink)]">Horaires</h3>
                <p className="mt-1 text-sm text-[var(--color-ink-soft)]">
                  {siteConfig.horaires.jours}<br />
                  {siteConfig.horaires.heures}
                </p>
              </div>
            </div>

            <a
              href={getWhatsAppLink(getGeneralWhatsAppMessage())}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1ebc59]"
            >
              <MessageCircle size={16} />
              Contacter sur WhatsApp
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="overflow-hidden rounded-3xl ring-1 ring-black/5"
          >
            <iframe
              title="Localisation Maman Parfaite Ronelyam"
              src={siteConfig.googleMapsEmbed}
              className="h-full min-h-[320px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
