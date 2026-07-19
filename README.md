# Maman Parfaite Ronelyam

Site vitrine premium pour la boutique **Maman Parfaite Ronelyam** (N'Djamena, Tchad).

## Stack technique

- Next.js 16 (App Router, TypeScript)
- Tailwind CSS v4
- Framer Motion (animations)
- Lucide React (icônes)

## Démarrage

```bash
npm install
npm run dev
```

Le site est disponible sur http://localhost:3000

## Build de production

```bash
npm install
npm run build
npm run start
```

## Déploiement sur Vercel

1. Poussez ce projet sur un dépôt GitHub/GitLab/Bitbucket.
2. Importez-le sur vercel.com/new.
3. Vercel détecte automatiquement Next.js — aucune configuration supplémentaire n'est nécessaire.
4. Mettez à jour `siteConfig.url` dans `lib/site-config.ts` avec l'URL finale de production
   (utilisée pour le SEO, le sitemap et l'OpenGraph).

## Structure du projet

```
app/                  Pages (App Router)
  collections/         Liste des collections + page dynamique par catégorie
  produits/            Liste des produits (recherche instantanée) + page produit
  histoire/            Page "Notre histoire"
  contact/             Page contact (adresse, téléphone, horaires, carte)
  favoris/             Favoris utilisateur (localStorage)
components/
  home/                Sections de la page d'accueil et vues client
  layout/              Header / Footer
  ui/                  Composants réutilisables (boutons, cartes produit, etc.)
data/                  Données modifiables (produits, catégories, témoignages, FAQ)
lib/                   Configuration du site, utilitaires, hooks, WhatsApp
types/                 Types TypeScript
public/                Images (hero, produits, catégories, og-image)
```

## Modifier les produits

Tous les produits sont définis dans `data/products.ts`. Chaque produit possède :

```ts
{
  id: string;
  nom: string;
  prix: number;
  image: string;          // chemin dans /public
  categorie: CategorySlug;
  description: string;
  disponibilite: "Disponible" | "Stock limité" | "Bientôt disponible";
  nouveaute?: boolean;
  produitDuMois?: boolean;
  coupDeCoeur?: boolean;
}
```

## WhatsApp

Le numéro WhatsApp est configuré dans `lib/site-config.ts` (`whatsappNumero`).
Chaque bouton "Commander sur WhatsApp" ouvre une conversation avec un message
pré-rempli reprenant le nom du produit.

## Images

Les images de produits et de catégories dans `public/products/` sont des
placeholders élégants générés automatiquement. Remplacez-les par de vraies
photos de produits (même nom de fichier) dès qu'elles seront disponibles.
La photo `public/hero/maman-ronelyam.jpg` est la photo fournie pour le Hero.
