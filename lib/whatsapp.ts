import { siteConfig } from "@/lib/site-config";

export function getWhatsAppLink(message?: string) {
  const base = `https://wa.me/${siteConfig.whatsappNumero}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export function getProductWhatsAppMessage(nomProduit: string) {
  return `Bonjour Maman Parfaite Ronelyam,\nje suis intéressé(e) par :\n\n${nomProduit}`;
}

export function getProductWhatsAppLink(nomProduit: string) {
  return getWhatsAppLink(getProductWhatsAppMessage(nomProduit));
}

export function getGeneralWhatsAppMessage() {
  return "Bonjour Maman Parfaite Ronelyam, je souhaite avoir plus d'informations sur vos produits.";
}
