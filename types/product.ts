export type Availability = "Disponible" | "Stock limité" | "Bientôt disponible";

export type CategorySlug =
  | "vetements-femme"
  | "vetements-homme"
  | "enfants"
  | "sacs"
  | "chaussures"
  | "pagnes"
  | "cosmetiques"
  | "parfums"
  | "bijoux"
  | "accessoires";

export interface Category {
  slug: CategorySlug;
  nom: string;
  description: string;
  image: string;
}

export interface Product {
  id: string;
  nom: string;
  prix: number;
  image: string;
  categorie: CategorySlug;
  description: string;
  disponibilite: Availability;
  nouveaute?: boolean;
  produitDuMois?: boolean;
  coupDeCoeur?: boolean;
}
