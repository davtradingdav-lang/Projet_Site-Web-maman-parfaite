import type { Metadata } from "next";
import { ContactSection } from "@/components/home/ContactSection";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contactez Maman Parfaite Ronelyam par téléphone, WhatsApp ou venez nous rendre visite à N'Djamena, Tchad.",
};

export default function ContactPage() {
  return (
    <div className="bg-[var(--color-blanc-casse)]">
      <section className="bg-[var(--color-beige-50)] py-16 sm:py-20">
        <Container className="max-w-3xl text-center">
          <span className="mb-4 inline-block rounded-full bg-white px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-[var(--color-champagne-700)] ring-1 ring-[var(--color-rose-200)] uppercase">
            Contact
          </span>
          <h1 className="font-serif text-4xl leading-tight text-[var(--color-ink)] sm:text-5xl">
            Parlons de votre prochaine tenue
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--color-ink-soft)]">
            Notre équipe est à votre écoute pour vous conseiller et vous accompagner.
          </p>
        </Container>
      </section>
      <ContactSection />
    </div>
  );
}
