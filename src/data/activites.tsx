export type Activite = {
  id: string;
  nom: string;
  categorie: string;
  capacite: number;
  inscrits: number;
  restantes: number;
};
export const ACTIVITES: Activite[] = [
  {
    id: "a1",
    nom: "Atelier Expo",
    categorie: "Atelier",
    capacite: 12,
    inscrits: 9,
    restantes: 3,
  },
  {
    id: "a2",
    nom: "Initiaton Git",
    categorie: "Atelier",
    capacite: 18,
    inscrits: 18,
    restantes: 0,
  },
  {
    id: "a3",
    nom: "Conférence IA",
    categorie: "Conférence",
    capacite: 60,
    inscrits: 45,
    restantes: 15,
  },
  {
    id: "a4",
    nom: "Visite laboratoire",
    categorie: "Vsite",
    capacite: 15,
    inscrits: 12,
    restantes: 3,
  },
  {
    id: "a5",
    nom: "UX mobile",
    categorie: "Atelier",
    capacite: 20,
    inscrits: 11,
    restantes: 9,
  },
  {
    id: "a6",
    nom: "Forum stage",
    categorie: "Forum",
    capacite: 80,
    inscrits: 70,
    restantes: 10,
  },
];
