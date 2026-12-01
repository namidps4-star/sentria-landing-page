/* The four features of the agriculture pages: shelf life, seasonal stock, demand forecast and depot transfers.
   The views are illustrations, so they carry no figures and say so in their captions. */

type L = { en: string; fr: string }

export type AgriItem = { key: "maize" | "beans" | "rice" | "seeds" | "sacks"; name: L; state: "good" | "soon" | "near" }

export const AGRI_PLANNED = {
  aria: { en: "Features for agriculture", fr: "Fonctions pour l'agriculture" } as L,

  shelf: {
    title: { en: "Shelf life", fr: "Durée de vie" } as L,
    lead: { en: "Stock nearing its expiry, flagged before it sells.", fr: "Les stocks proches de leur date limite, signalés avant la vente." } as L,
    items: [
      { key: "maize", name: { en: "Maize", fr: "Maïs" }, state: "good" },
      { key: "beans", name: { en: "Beans", fr: "Haricots" }, state: "good" },
      { key: "rice", name: { en: "Rice", fr: "Riz" }, state: "soon" },
      { key: "seeds", name: { en: "Seed packets", fr: "Sachets de semences" }, state: "near" },
      { key: "sacks", name: { en: "Bagged grain", fr: "Grain en sacs" }, state: "good" },
    ] as AgriItem[],
    states: {
      good: { en: "Good", fr: "Bon" },
      soon: { en: "Check soon", fr: "À vérifier" },
      near: { en: "Near expiry", fr: "Bientôt périmé" },
    } as Record<"good" | "soon" | "near", L>,
    note: { en: "Flagged before it sells.", fr: "Signalé avant la vente." } as L,
    credit: "Photos: Nhat Ha, Shelley Pauls, Adrian Gomez, Annie Spratt, mathieu gauzy, Unsplash.",
  },

  season: {
    title: { en: "Seasonal stock", fr: "Stock saisonnier" } as L,
    lead: { en: "Know when buyers come. Order early, so your shelves are full.", fr: "Sachez quand les acheteurs viennent. Commandez tôt, pour que vos rayons soient pleins." } as L,
    big: { en: ["Order", "now"], fr: ["Commandez", "maintenant"] } as { en: string[]; fr: string[] },
    sub: { en: "The busy season is coming. Buy your stock early.", fr: "La haute saison arrive. Achetez votre stock tôt." } as L,
    cells: [
      { name: { en: "Maize", fr: "Maïs" }, window: "order" },
      { name: { en: "Beans", fr: "Haricots" }, window: "busy" },
      { name: { en: "Rice", fr: "Riz" }, window: "order" },
      { name: { en: "Seed", fr: "Semences" }, window: "slow" },
      { name: { en: "Fertiliser", fr: "Engrais" }, window: "order" },
      { name: { en: "Feed", fr: "Aliments" }, window: "busy" },
    ] as { name: L; window: "order" | "busy" | "slow" }[],
    windows: {
      order: { en: "Order now", fr: "Commander" },
      busy: { en: "Busy season", fr: "Haute saison" },
      slow: { en: "Slow months", fr: "Mois calmes" },
    } as Record<"order" | "busy" | "slow", L>,
    note: { en: "Illustration only: real months depend on your crop and your area.", fr: "Illustration : les vrais mois dépendent de la culture et de la région." } as L,
    credit: "Photo: Barney Goodman, Unsplash.",
  },

  demand: {
    title: { en: "Demand forecast", fr: "Prévision de la demande" } as L,
    lead: { en: "See what will run out soon, and on which day.", fr: "Voyez ce qui va manquer bientôt, et quel jour." } as L,
    big: { en: "Fri", fr: "Ven" } as L,
    head: { en: "Maize runs out", fr: "Le maïs sera épuisé" } as L,
    now: { en: "Now: Plenty", fr: "Auj. : beaucoup" } as L,
    out: { en: "Out: Friday", fr: "Épuisé : vendredi" } as L,
    sentence: { en: "Maize is likely to run out around Friday.", fr: "Le maïs devrait être épuisé vers vendredi." } as L,
    days: [
      { day: { en: "Now", fr: "Auj." }, fill: 1, tone: "good", state: { en: "Plenty", fr: "Beaucoup" } },
      { day: { en: "Wed", fr: "Mer" }, fill: 0.8, tone: "good", state: { en: "Enough", fr: "Assez" } },
      { day: { en: "Thu", fr: "Jeu" }, fill: 0.55, tone: "warn", state: { en: "Getting low", fr: "Ça baisse" } },
      { day: { en: "Fri", fr: "Ven" }, fill: 0.25, tone: "bad", state: { en: "Low", fr: "Bas" } },
      { day: { en: "Sat", fr: "Sam" }, fill: 0, tone: "bad", state: { en: "Out", fr: "Épuisé" } },
    ] as { day: L; fill: number; tone: "good" | "warn" | "bad"; state: L }[],
    listHead: { en: "Next days", fr: "Prochains jours" } as L,
    nowLabel: { en: "Now", fr: "Auj." } as L,
    rows: [
      { key: "maize", name: { en: "Maize", fr: "Maïs" }, fill: 0.25, tone: "bad", width: 62, to: { en: "Fri", fr: "Ven" } },
      { key: "beans", name: { en: "Beans", fr: "Haricots" }, fill: 1, tone: "good", width: 100, to: { en: "Sun", fr: "Dim" } },
      { key: "rice", name: { en: "Rice", fr: "Riz" }, fill: 0.5, tone: "warn", width: 78, to: { en: "Sat", fr: "Sam" } },
      { key: "seeds", name: { en: "Seed", fr: "Semences" }, fill: 0.4, tone: "warn", width: 40, to: { en: "Thu", fr: "Jeu" } },
    ] as { key: AgriItem["key"]; name: L; fill: number; tone: "good" | "warn" | "bad"; width: number; to: L }[],
    note: { en: "Illustration only. Built from your sales and your supplier's delivery time.", fr: "Illustration. Calculé à partir de vos ventes et du délai de livraison de votre fournisseur." } as L,
    credit: "Photos: Barney Goodman, Nhat Ha, Shelley Pauls, Adrian Gomez, Annie Spratt, Unsplash.",
  },

  depot: {
    title: { en: "Depot transfers", fr: "Transferts entre dépôts" } as L,
    lead: { en: "Move extra stock to the depot that needs it, if you have more than one.", fr: "Déplacez le surplus vers le dépôt qui en a besoin, si vous en avez plusieurs." } as L,
    note: { en: "Illustration only. For farms with more than one depot.", fr: "Illustration. Pour les exploitations qui ont plusieurs dépôts." } as L,
    map: {
      en: {
        alt: "Map of two depots: extra stock moves to the depot that needs it",
        move: ["Move some bags", "before they spoil"],
        from: { name: "Depot A, north", sub: "Too much maize", l1: "Stock, now → after", v1: "Full", v1b: "Full → OK", l2: "Send", v2: "Some bags" },
        to: { name: "Depot B, south", sub: "Running low", l1: "Bags received", v1: "More", l2: "Product", v2: "Maize" },
      },
      fr: {
        alt: "Carte de deux dépôts : le surplus va vers le dépôt qui en a besoin",
        move: ["Déplacer des sacs", "avant qu'ils ne s'abîment"],
        from: { name: "Dépôt A, nord", sub: "Trop de maïs", l1: "Stock, avant → après", v1: "Plein", v1b: "Plein → OK", l2: "Envoi", v2: "Des sacs" },
        to: { name: "Dépôt B, sud", sub: "Presque vide", l1: "Sacs reçus", v1: "Plus", l2: "Produit", v2: "Maïs" },
      },
    },
  },
} as const

/* The agriculture activities that show these blocks. */
export const AGRI_ACTIVITY_KEYS = ["exploitation-agricole", "cooperative-agricole", "silo-stockage"]
export const isAgriActivity = (key: string) => AGRI_ACTIVITY_KEYS.includes(key)

/* The small label above each block says what the page is about. */
const AGRI_TOPIC: Record<string, L> = {
  "exploitation-agricole": { en: "Farm", fr: "Exploitation agricole" },
  "cooperative-agricole": { en: "Agricultural cooperative", fr: "Coopérative agricole" },
  "silo-stockage": { en: "Grain silo", fr: "Silo de stockage" },
}
const AGRI_DEFAULT: L = { en: "Agriculture", fr: "Agriculture" }
export const agriTopic = (key: string | undefined, lang: "en" | "fr") => (key && AGRI_TOPIC[key] ? AGRI_TOPIC[key] : AGRI_DEFAULT)[lang]
