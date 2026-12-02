import type { ActivityCard } from "./africa-activity-cards"

/* The activity ring for every country: the same seven activities, each linking to its own page. */
const card = (c: ActivityCard) => c

export const GLOBAL_HUB_CARDS: ActivityCard[] = [
  card({
    id: "pharmacy",
    sector: { en: "Healthcare", fr: "Santé" },
    name: { en: "Pharmacy", fr: "Pharmacie" },
    line: { en: "Days of stock and expiring batches.", fr: "Jours de stock et lots qui expirent." },
    href: { en: "/activities/pharmacy", fr: "/fr/activites/pharmacie" },
    photo: "/hub-photos/pharmacy.jpg",
    alt: { en: "Shelves of medicine bottles in a pharmacy", fr: "Rayons de flacons de médicaments dans une pharmacie" },
  }),
  card({
    id: "wholesaler",
    sector: { en: "Healthcare", fr: "Santé" },
    name: { en: "Pharmaceutical wholesaler", fr: "Grossiste pharma" },
    line: { en: "Resupply from your warehouse. Return requests for unsold stock.", fr: "Réapprovisionnement depuis votre entrepôt. Demandes de retour pour stock invendu." },
    href: { en: "/activities/wholesaler", fr: "/fr/activites/grossiste" },
    photo: "/hub-photos/wholesaler.jpg",
    alt: { en: "Boxes stacked high in a warehouse", fr: "Cartons empilés dans un entrepôt" },
  }),
  card({
    id: "farm",
    sector: { en: "Agriculture", fr: "Agriculture" },
    name: { en: "Farm", fr: "Exploitation agricole" },
    line: { en: "Days in storage and hours left before spoilage.", fr: "Jours en stockage et heures restantes avant la détérioration." },
    href: { en: "/activities/farm", fr: "/fr/activites/exploitation-agricole" },
    photo: "/hub-photos/farm.jpg",
    alt: { en: "Green crop field under a blue sky", fr: "Champ de cultures sous un ciel bleu" },
  }),
  card({
    id: "retail",
    sector: { en: "Retail", fr: "Commerce" },
    name: { en: "Retail & Distribution", fr: "Commerce et distribution" },
    line: { en: "Catch stock shortages, price or margin issues and slow-moving inventory before they hurt sales.", fr: "Repérez les ruptures, les écarts de marge et les stocks lents avant qu’ils ne pèsent sur les ventes." },
    href: { en: "/activities/retail", fr: "/fr/activites/commerce" },
    photo: "/hub-photos/retail.jpg",
    alt: { en: "Fresh fruit on grocery store shelves", fr: "Fruits frais sur les rayons d’un supermarché" },
  }),
  card({
    id: "logistics",
    sector: { en: "Logistics", fr: "Logistique" },
    name: { en: "Logistics", fr: "Logistique" },
    line: { en: "See bottlenecks, waiting times, costs, and future risks in one place.", fr: "Visualisez les blocages, temps d’attente, coûts et risques futurs au même endroit." },
    href: { en: "/activities/logistics", fr: "/fr/activites/logistique" },
    photo: "/hub-photos/logistics.jpg",
    alt: { en: "Stacked orange shipping containers against a deep blue sky", fr: "Conteneurs orange empilés sous un ciel bleu profond" },
  }),
  card({
    id: "energy",
    sector: { en: "Energy", fr: "Énergie" },
    name: { en: "Energy", fr: "Énergie" },
    line: { en: "Anticipate pressure, consumption anomalies, and risks that can affect your operations.", fr: "Anticipez la pression, les anomalies de consommation et les risques susceptibles d’affecter vos opérations." },
    href: { en: "/activities/energy", fr: "/fr/activites/energie" },
    photo: "/hub-photos/energy.jpg",
    alt: { en: "Close-up of a solar panel", fr: "Gros plan sur un panneau solaire" },
  }),
  card({
    id: "transportation",
    sector: { en: "Transportation", fr: "Transport" },
    name: { en: "Transportation", fr: "Transport" },
    line: { en: "Identify delay risks, capacity pressure, and flow anomalies before they spread.", fr: "Identifiez les risques de retard, la pression sur la capacité et les anomalies de flux avant qu’ils ne se propagent." },
    href: { en: "/activities/transportation", fr: "/fr/activites/transport" },
    photo: "/hub-photos/transport.jpg",
    alt: { en: "Cars driving on a highway at sunset", fr: "Voitures sur une autoroute au coucher du soleil" },
  }),
]
