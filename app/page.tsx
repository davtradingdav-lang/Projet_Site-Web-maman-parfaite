import { Hero } from "@/components/home/Hero";
import { StoryPreview } from "@/components/home/StoryPreview";
import { CategoriesGrid } from "@/components/home/CategoriesGrid";
import { ProductShowcase } from "@/components/home/ProductShowcase";
import { WhyUs } from "@/components/home/WhyUs";
import { Testimonials } from "@/components/home/Testimonials";
import { FaqSection } from "@/components/home/FaqSection";
import { ContactSection } from "@/components/home/ContactSection";
import {
  getProduitsDuMois,
  getNouveautes,
  getCoupsDeCoeur,
} from "@/data/products";

export default function Home() {
  const produitsDuMois = getProduitsDuMois();
  const nouveautes = getNouveautes();
  const coupsDeCoeur = getCoupsDeCoeur();

  return (
    <>
      <Hero />
      <StoryPreview />
      <CategoriesGrid />
      <ProductShowcase
        eyebrow="Sélection du mois"
        title="Le produit du mois"
        description="Notre coup de cœur de la maison, choisi pour vous ce mois-ci."
        products={produitsDuMois}
        tone="white"
      />
      <ProductShowcase
        eyebrow="Fraîchement arrivé"
        title="Nos nouveautés"
        description="Les dernières pièces à découvrir avant tout le monde."
        products={nouveautes}
        tone="beige"
      />
      <ProductShowcase
        eyebrow="Sélection maison"
        title="Les coups de cœur de Maman"
        description="Des pièces choisies avec amour pour leur élégance intemporelle."
        products={coupsDeCoeur}
        tone="white"
      />
      <WhyUs />
      <Testimonials />
      <FaqSection />
      <ContactSection />
    </>
  );
}
