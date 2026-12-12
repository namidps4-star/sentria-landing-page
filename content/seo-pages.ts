/* Search titles and descriptions of the page families whose own headline is too long or too short for a search
   result: the activity pages, six articles, the legal pages, and a helper for the descriptions taken from short
   card text. Limits come from content/seo.ts (title 60 characters with " | SentrIA", description 70 to 160).
   One page, one main phrase. Target phrases: pharmacy stock management software, pharmacy expiry alerts;
   logiciel de gestion de stock pharmacie, alerte péremption pharmacie. Markets: Benin, Côte d'Ivoire, Senegal,
   Kenya, Uganda. tests/e2e/routes.js checks every page against the limits. */

export const SEO_SUFFIX = " | SentrIA"
export const TITLE_MAX = 60
export const DESC_MIN = 70
export const DESC_MAX = 160

type Pair = { en: string; fr: string }

/* The title of each activity page, without the site name. Keys are the activity keys of general-activities.ts. */
export const ACTIVITY_TITLE: Record<string, Pair> = {
  pharmacie: { en: "Pharmacy stock management software", fr: "Logiciel de gestion de stock pharmacie" },
  "grossiste-pharma": { en: "Pharma wholesaler stock and transfer software", fr: "Logiciel de stock et transferts, grossiste pharma" },
  "exploitation-agricole": { en: "Farm produce storage and spoilage monitoring", fr: "Suivi du stockage et de la détérioration agricole" },
  retail: { en: "Retail stock-out and slow stock alerts", fr: "Alertes de rupture et de stock lent, commerce" },
  logistics: { en: "Logistics bottleneck and delay monitoring", fr: "Suivi des goulots et retards en logistique" },
  energy: { en: "Energy outage and consumption anomaly alerts", fr: "Alertes de pannes et anomalies de consommation" },
  transportation: { en: "Fleet delay and capacity monitoring", fr: "Suivi des retards et de la capacité de flotte" },
  industry: { en: "Production deviation and downtime alerts", fr: "Alertes d'écarts de production et d'arrêts" },
  "clinique-hopital": { en: "Clinic and hospital critical supply stock", fr: "Fournitures critiques, clinique et hôpital" },
  laboratoire: { en: "Laboratory reagent stock and test capacity", fr: "Stock de réactifs et capacité de tests, labo" },
  veterinaire: { en: "Veterinary vaccine and medicine stock control", fr: "Stock de vaccins et médicaments vétérinaires" },
}

/* The pharmacy page also gets a description built around its phrase. */
export const ACTIVITY_DESCRIPTION: Record<string, Pair> = {
  pharmacie: {
    en: "Pharmacy stock management software: days of stock per product, expiry alerts by batch and what to reorder, from the stock file you already have.",
    fr: "Logiciel de gestion de stock pharmacie : jours de stock par produit, alertes de péremption par lot et quoi recommander, depuis votre fichier de stock.",
  },
}

/* Articles whose own title or description does not fit a search result. Key: the article's slug. */
export const ARTICLE_SEO: Record<string, { title?: string; description?: string }> = {
  "how-to-count-pharmacy-stock": { title: "How to count pharmacy stock faster" },
  "compter-le-stock-en-pharmacie": {
    title: "Compter le stock d'une pharmacie plus vite",
    description: "Comment compter le stock d'une pharmacie sans perdre des jours : liste de contrôle hebdomadaire, et ce que le RFID peut et ne peut pas faire.",
  },
  "fefo-first-expired-first-out": { title: "FEFO: sell pharmacy stock that expires first" },
  "fefo-premier-expire-premier-sorti": {
    title: "FEFO : vendre d'abord le stock qui expire",
    description: "FEFO : le produit le plus proche de sa péremption sort en premier. Comment l'organiser en rayon, au comptoir et dans le registre de stock.",
  },
  "pertes-peremption-pharmacie": {
    title: "Pertes par péremption en pharmacie : que faire",
    description: "Les médicaments périment quand le stock est surcommandé, mal tourné ou peu contrôlé. Voici les causes de la perte et comment la réduire.",
  },
  "keep-fridge-medicines-between-2-and-8": {
    title: "Keep fridge medicines between 2 and 8 °C",
    description: "Many medicines must stay between 2 and 8 °C. Where to put the thermometer, how to record the reading, and what to do when a fridge drifts.",
  },
  "garder-medicaments-au-froid": { title: "Garder les médicaments au froid, entre 2 et 8 °C" },
  "short-dated-stock-pharmaceutical-wholesaler": { title: "Short-dated stock at a pharma wholesaler" },
  "stock-date-courte-grossiste-repartiteur": { title: "Stock à date courte chez un grossiste" },
}

/* The two legal pages: metadata only, the text of the documents is in content/legal.ts. */
export const LEGAL_DESCRIPTION: Record<"privacy" | "terms", Pair> = {
  privacy: {
    en: "How SentrIA handles your data: what we collect and why, who receives it, how long we keep it, and your rights.",
    fr: "Comment SentrIA traite vos données : ce que nous collectons et pourquoi, qui les reçoit, combien de temps nous les gardons, et vos droits.",
  },
  terms: {
    en: "The terms of use of SentrIA: the service, your account and data, acceptable use, plans and payment, and ending your account.",
    fr: "Les conditions d'utilisation de SentrIA : le service, votre compte et vos données, l'usage autorisé, les offres et le paiement, la fin du compte.",
  },
}

const FILL = {
  en: "SentrIA ranks the risks in your data, with the evidence for each.",
  fr: "SentrIA classe les risques de vos données, preuves à l'appui.",
}

/** A description from card text: kept when it already fits, extended when it is too short for a search
    result, cut at a word when it is too long. */
export function seoDescription(text: string, lang: "en" | "fr"): string {
  const t = text.trim()
  if (t.length >= DESC_MIN && t.length <= DESC_MAX) return t
  if (t.length > DESC_MAX) return `${t.slice(0, DESC_MAX - 1).replace(/\s+\S*$/, "").replace(/[.,;:\s]+$/, "")}…`
  const base = `${t.replace(/[.!?]+$/, "")}. ${FILL[lang]}`
  return base.length <= DESC_MAX ? base : t
}
