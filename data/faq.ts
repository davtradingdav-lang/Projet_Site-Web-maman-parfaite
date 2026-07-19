export interface FaqItem {
  question: string;
  reponse: string;
}

export const faq: FaqItem[] = [
  {
    question: "Comment puis-je commander un produit ?",
    reponse:
      "Il vous suffit de cliquer sur le bouton « Commander sur WhatsApp » présent sur chaque produit. Un message pré-rempli s'ouvrira automatiquement pour nous indiquer l'article qui vous intéresse.",
  },
  {
    question: "Livrez-vous en dehors de N'Djamena ?",
    reponse:
      "Oui, contactez-nous directement sur WhatsApp pour connaître les modalités et frais de livraison selon votre localisation.",
  },
  {
    question: "Puis-je visiter la boutique physique ?",
    reponse:
      "Bien sûr ! Nous vous accueillons du lundi au samedi, de 08h00 à 20h00, sur l'axe Petit Marché vers Pal-mal, N'Djamena.",
  },
  {
    question: "Que signifie « Stock limité » ?",
    reponse:
      "Cela signifie qu'il reste peu d'exemplaires disponibles pour cet article. Nous vous conseillons de commander rapidement pour ne pas être déçue.",
  },
  {
    question: "Les articles « Bientôt disponible » peuvent-ils être réservés ?",
    reponse:
      "Oui, contactez-nous sur WhatsApp pour être informée en priorité dès leur arrivée en boutique.",
  },
  {
    question: "Proposez-vous des articles sur mesure ?",
    reponse:
      "Oui, certaines pièces peuvent être adaptées à vos mesures. Discutons-en ensemble sur WhatsApp.",
  },
];
