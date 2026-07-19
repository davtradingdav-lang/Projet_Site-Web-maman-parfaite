import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloatingButton } from "@/components/ui/WhatsAppFloatingButton";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.nom} — ${siteConfig.slogan}`,
    template: `%s | ${siteConfig.nom}`,
  },
  description: siteConfig.description,
  keywords: [
    "Maman Parfaite Ronelyam",
    "mode Tchad",
    "boutique N'Djamena",
    "pagnes N'Djamena",
    "vêtements femme Tchad",
    "cosmétiques Tchad",
    "boutique en ligne Tchad",
    "mode africaine",
  ],
  authors: [{ name: siteConfig.nom }],
  creator: siteConfig.nom,
  applicationName: siteConfig.nom,
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: siteConfig.url,
    title: `${siteConfig.nom} — ${siteConfig.slogan}`,
    description: siteConfig.description,
    siteName: siteConfig.nom,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: siteConfig.nom,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.nom} — ${siteConfig.slogan}`,
    description: siteConfig.description,
    images: ["/og-image.jpg"],
  },
  alternates: {
    canonical: siteConfig.url,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ClothingStore",
    name: siteConfig.nom,
    description: siteConfig.description,
    telephone: siteConfig.telephone,
    url: siteConfig.url,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${siteConfig.adresse.ligne1}, ${siteConfig.adresse.ligne2}, ${siteConfig.adresse.ligne3}`,
      addressLocality: siteConfig.adresse.ville,
      addressCountry: siteConfig.adresse.pays,
    },
    openingHours: "Mo-Sa 08:00-20:00",
    priceRange: "$$",
  };

  return (
    <html
      lang="fr"
      className="h-full antialiased"
    >
      <body className="flex min-h-full flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppFloatingButton />
      </body>
    </html>
  );
}
