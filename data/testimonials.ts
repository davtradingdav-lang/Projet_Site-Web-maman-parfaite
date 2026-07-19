export interface Testimonial {
  id: string;
  nom: string;
  ville: string;
  message: string;
  note: number;
}

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    nom: "Amina D.",
    ville: "N'Djamena",
    message:
      "Maman Parfaite Ronelyam a toujours les plus beaux pagnes ! La qualité est exceptionnelle et l'accueil est chaleureux.",
    note: 5,
  },
  {
    id: "t2",
    nom: "Fatimé K.",
    ville: "N'Djamena",
    message:
      "J'ai commandé une robe wax pour un mariage, tout le monde m'a complimentée. Merci pour ce savoir-faire !",
    note: 5,
  },
  {
    id: "t3",
    nom: "Hassan M.",
    ville: "N'Djamena",
    message: "Le costume que j'ai acheté est d'une qualité remarquable. Un vrai sens du détail.",
    note: 5,
  },
  {
    id: "t4",
    nom: "Mariam A.",
    ville: "N'Djamena",
    message:
      "Commander sur WhatsApp est tellement simple et rapide. Une boutique de confiance, je recommande vivement.",
    note: 5,
  },
];
