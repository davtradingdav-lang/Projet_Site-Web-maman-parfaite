import { Category } from "@/types/product";

export const categories: Category[] = [
  {
    slug: "vetements-femme",
    nom: "Vêtements Femme",
    description: "Robes, tailleurs et ensembles pensés pour sublimer chaque silhouette.",
    image: "/products/vetements-femme.jpg",
  },
  {
    slug: "vetements-homme",
    nom: "Vêtements Homme",
    description: "Costumes et tenues élégantes pour l'homme raffiné.",
    image: "/products/vetements-homme.jpg",
  },
  {
    slug: "enfants",
    nom: "Enfants",
    description: "Des tenues douces et joyeuses pour les tout-petits.",
    image: "/products/enfants.jpg",
  },
  {
    slug: "sacs",
    nom: "Sacs",
    description: "Des sacs qui accompagnent chaque style, du quotidien au grand soir.",
    image: "/products/sacs.jpg",
  },
  {
    slug: "chaussures",
    nom: "Chaussures",
    description: "Escarpins, sandales et souliers de qualité, choisis avec soin.",
    image: "/products/chaussures.jpg",
  },
  {
    slug: "pagnes",
    nom: "Pagnes",
    description: "Des pagnes authentiques aux motifs riches et colorés.",
    image: "/products/pagnes.jpg",
  },
  {
    slug: "cosmetiques",
    nom: "Cosmétiques",
    description: "Des soins doux pour révéler la beauté naturelle de votre peau.",
    image: "/products/cosmetiques.jpg",
  },
  {
    slug: "parfums",
    nom: "Parfums",
    description: "Des fragrances raffinées qui racontent votre élégance.",
    image: "/products/parfums.jpg",
  },
  {
    slug: "bijoux",
    nom: "Bijoux",
    description: "Des bijoux délicats pour illuminer chaque tenue.",
    image: "/products/bijoux.jpg",
  },
  {
    slug: "accessoires",
    nom: "Accessoires",
    description: "Foulards, ceintures et petits trésors qui font la différence.",
    image: "/products/accessoires.jpg",
  },
];

export function getCategoryBySlug(slug: string) {
  return categories.find((c) => c.slug === slug);
}
