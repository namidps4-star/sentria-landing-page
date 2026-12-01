/* Three more pharmacy feature blocks, after slow stock: the delivery check, real supplier delivery
   times, and stock sent between branches before it expires. Each matches a check that runs today
   (health.receiving.*, the learned lead time in the reorder check, health.branch.swap).
   Example figures, made up. Money is set per market, not converted (USD fallback). */
import type { SiteCurrency } from "./prices"

type L = "en" | "fr"
export type Block = {
  key: "receiving" | "suppliers" | "branches"
  alt: Record<L, string>
  kicker: Record<L, string>
  h2: Record<L, [string, string]>
  lead: Record<L, string>
  note: Record<L, string>
}

export const PHARMACY_BLOCKS: Block[] = [
  {
    key: "receiving",
    alt: {
      en: "Mockup of a delivery check: five lines of a delivery, four set aside for a missing, unclear, expired or double date",
      fr: "Maquette d'un contrôle de livraison : cinq lignes d'une livraison, quatre mises de côté pour une date absente, illisible, dépassée ou double",
    },
    kicker: { en: "Delivery check", fr: "Contrôle à la réception" },
    h2: { en: ["Catch the expired lot", "before it reaches the shelf."], fr: ["Repérez le lot périmé", "avant qu'il arrive en rayon."] },
    lead: {
      en: "When a delivery comes in, SentrIA checks each line of the delivery file: an expiry date that is missing or unreadable, a lot that is already expired, or two dates for the same lot. You set those boxes aside before they are shelved.",
      fr: "À chaque livraison, SentrIA contrôle chaque ligne du bon : une date de péremption absente ou illisible, un lot déjà périmé, ou deux dates pour le même lot. Vous mettez ces boîtes de côté avant de les ranger.",
    },
    note: { en: "Example screen. The numbers are made up.", fr: "Écran d'exemple. Les chiffres sont fictifs." },
  },
  {
    key: "suppliers",
    alt: {
      en: "Mockup of supplier delivery times: the promised time against the real time for three suppliers",
      fr: "Maquette des délais fournisseurs : le délai promis face au délai réel pour trois fournisseurs",
    },
    kicker: { en: "Supplier delivery times", fr: "Délais des fournisseurs" },
    h2: { en: ["Order on the time your supplier", "really takes to deliver."], fr: ["Commandez selon le délai", "que votre fournisseur tient vraiment."] },
    lead: {
      en: "SentrIA compares each supplier's promised delivery time with the time it really took, from your past orders. Your reorder alerts use the real time, so a late supplier stops causing stock-outs.",
      fr: "SentrIA compare le délai promis par chaque fournisseur au délai réel, à partir de vos commandes passées. Vos alertes de commande utilisent le délai réel : un fournisseur en retard ne provoque plus de ruptures.",
    },
    note: { en: "Example screen. The numbers are made up.", fr: "Écran d'exemple. Les chiffres sont fictifs." },
  },
  {
    key: "branches",
    alt: {
      en: "Mockup of a branch transfer: one branch will not sell a lot before it expires, the other branch sells it every day",
      fr: "Maquette d'un transfert entre pharmacies : une pharmacie ne vendra pas un lot avant sa péremption, l'autre le vend chaque jour",
    },
    kicker: { en: "Between your branches", fr: "Entre vos pharmacies" },
    h2: { en: ["Move expiring stock", "to the branch that sells it."], fr: ["Envoyez le stock qui va expirer", "à la pharmacie qui le vend."] },
    lead: {
      en: "When one branch holds a lot that will expire before it sells, and another branch sells the same product, SentrIA proposes the transfer: the product, the quantity and the branch. You decide and send it on the next trip.",
      fr: "Quand une pharmacie garde un lot qui expirera avant d'être vendu et qu'une autre vend ce produit, SentrIA propose le transfert : le produit, la quantité et la pharmacie. Vous décidez et l'envoyez au prochain trajet.",
    },
    note: {
      en: "For groups with two branches or more, one stock file per branch. Example screen, numbers made up.",
      fr: "Pour les groupes de deux pharmacies ou plus, un fichier de stock par pharmacie. Écran d'exemple, chiffres fictifs.",
    },
  },
]

/* Delivery check rows: product, lot, expiry date as printed, status. */
export const RECEIVING_CARD = {
  en: {
    kicker: "Delivery check",
    title: "Delivery from Supplier B",
    sub: "Today, 9:10 · 5 of 12 lines shown",
    head: ["Product", "Lot", "Expiry", "Status"],
    rows: [
      ["Paracetamol 500\u00a0mg", "A12", "1 Oct 2026", "Expired", "bad"],
      ["Amoxicillin 500\u00a0mg", "L-224", "None", "No date", "warn"],
      ["Ibuprofen 400\u00a0mg", "B7", "13/14/27", "Unclear", "warn"],
      ["Metformin 850\u00a0mg", "M3", "Mar and Sep 2027", "Two dates", "warn"],
      ["ORS sachets", "R9", "Jan 2028", "OK", "ok"],
    ],
    tiles: [["12", "lines checked"], ["4", "set aside"]],
    action: ["Shelve 8", "set aside 4"],
    foot: "Example screen. The numbers are made up.",
  },
  fr: {
    kicker: "Contrôle à la réception",
    title: "Livraison du fournisseur B",
    sub: "Aujourd'hui, 9 h 10 · 5 lignes sur 12",
    head: ["Produit", "Lot", "Péremption", "Statut"],
    rows: [
      ["Paracétamol 500\u00a0mg", "A12", "1 oct. 2026", "Périmé", "bad"],
      ["Amoxicilline 500\u00a0mg", "L-224", "Aucune", "Sans date", "warn"],
      ["Ibuprofène 400\u00a0mg", "B7", "13/14/27", "Illisible", "warn"],
      ["Metformine 850\u00a0mg", "M3", "mars et sept. 2027", "Deux dates", "warn"],
      ["Sachets SRO", "R9", "janv. 2028", "OK", "ok"],
    ],
    tiles: [["12", "lignes contrôlées"], ["4", "mises de côté"]],
    action: ["Ranger 8", "mettre 4 de côté"],
    foot: "Écran d'exemple. Les chiffres sont fictifs.",
  },
} as const

/* Supplier delivery times in days: promised, real average, real worst, deliveries counted. */
export const SUPPLIERS = [
  { name: { en: "Supplier A", fr: "Fournisseur A" }, promised: 2, real: 2, worst: 3, deliveries: 12 },
  { name: { en: "Supplier B", fr: "Fournisseur B" }, promised: 7, real: 11, worst: 14, deliveries: 9 },
  { name: { en: "Supplier C", fr: "Fournisseur C" }, promised: 5, real: 6, worst: 8, deliveries: 7 },
] as const
export const SUPPLIER_SCALE_DAYS = 15

export const SUPPLIER_CARD = {
  en: {
    kicker: "Supplier delivery times",
    title: "Promised and real, in days",
    sub: "From your last 28 deliveries",
    promised: "Promised",
    real: "Real (worst case)",
    days: "d",
    deliveries: "deliveries",
    tiles: [["+4 days", "late on average, B"], ["3 of 9", "on time, B"]],
    action: ["Order 4 days earlier", "from Supplier B"],
    foot: "Example screen. The numbers are made up.",
  },
  fr: {
    kicker: "Délais des fournisseurs",
    title: "Promis et réels, en jours",
    sub: "Sur vos 28 dernières livraisons",
    promised: "Promis",
    real: "Réel (pire cas)",
    days: "j",
    deliveries: "livraisons",
    tiles: [["+4 jours", "de retard en moyenne, B"], ["3 sur 9", "à l'heure, B"]],
    action: ["Commander 4 jours plus tôt", "chez le fournisseur B"],
    foot: "Écran d'exemple. Les chiffres sont fictifs.",
  },
} as const

export const BRANCH_CARD = {
  en: {
    kicker: "Between your branches",
    title: "Amoxicillin 500\u00a0mg, lot L-224",
    sub: "Expires in 25 days",
    from: { name: "Branch 1, city centre", stock: "60 boxes", sales: "Sells 1 a day", verdict: "35 boxes would expire here" },
    to: { name: "Branch 2, market", stock: "8 boxes", sales: "Sells 6 a day", verdict: "Sells all 43 in about 7 days" },
    send: "Send 35 boxes",
    tiles: [["35 boxes", "kept from the bin"], ["value", "stock that sells"]],
    action: ["Next trip", "check the dates first"],
    foot: "You decide and move the stock. Example screen, numbers made up.",
  },
  fr: {
    kicker: "Entre vos pharmacies",
    title: "Amoxicilline 500\u00a0mg, lot L-224",
    sub: "Expire dans 25 jours",
    from: { name: "Pharmacie 1, centre-ville", stock: "60 boîtes", sales: "1 vendue par jour", verdict: "35 boîtes expireraient ici" },
    to: { name: "Pharmacie 2, marché", stock: "8 boîtes", sales: "6 vendues par jour", verdict: "Écoule les 43 en 7 jours environ" },
    send: "Envoyer 35 boîtes",
    tiles: [["35 boîtes", "évitées à la poubelle"], ["value", "de stock qui se vend"]],
    action: ["Prochain trajet", "vérifier les dates avant"],
    foot: "Vous décidez et déplacez le stock. Écran d'exemple, chiffres fictifs.",
  },
} as const

/* The value of the 35 boxes, per market. */
export const BRANCH_MONEY: Record<SiteCurrency, number> = {
  USD: 640, EUR: 590, XOF: 384000, XAF: 384000, KES: 83200, NGN: 960000, GHS: 9600,
  UGX: 2368000, TZS: 1664000, CDF: 1792000, MAD: 6400, GBP: 510, BRL: 3520,
}
