/* Four more pharmacy feature blocks, after slow stock: phantom stock, the delivery check, real
   supplier delivery times, and stock sent between branches before it expires. The last three match
   a check that runs today (health.receiving.*, the learned lead time in the reorder check,
   health.branch.swap). Phantom stock is the one that is not live yet; its card says so, and its
   copy and rows come from content/stock-check.ts, the same source the homepage section uses, so
   the two cannot drift apart. Example figures, made up.*/

type L = "en" | "fr"
export type Block = {
  key: "phantom" | "receiving" | "suppliers" | "branches"
  alt: Record<L, string>
  kicker: Record<L, string>
  h2: Record<L, [string, string]>
  lead: Record<L, string>
  note: Record<L, string>
}

export const PHARMACY_BLOCKS: Block[] = [
  {
    key: "phantom",
    alt: {
      en: "Mockup of a stock check: five products whose recorded stock does not agree with their own sales and deliveries, ranked by the value of the gap",
      fr: "Maquette d’un contrôle du stock : cinq produits dont le stock enregistré ne concorde pas avec leurs ventes et leurs livraisons, classés selon la valeur de l’écart",
    },
    kicker: { en: "Phantom stock", fr: "Stock fantôme" },
    h2: {
      en: ["Your records and your shelf", "do not agree."],
      fr: ["Le stock enregistré n’est pas", "le stock en rayon."],
    },
    lead: {
      en: "Each upload is read against the last. SentrIA balances every product’s recorded stock against its own sales and deliveries, names the ones that stop adding up, and ranks them by the money involved, so you count twelve products instead of three thousand.",
      fr: "Chaque import est lu par rapport au précédent. SentrIA rapproche le stock enregistré de chaque produit de ses ventes et de ses livraisons, nomme ceux dont les chiffres ne tombent plus juste et les classe selon le montant en jeu : vous comptez douze produits au lieu de trois mille.",
    },
    note: {
      en: "Not live yet. It needs your stock file to carry sales and deliveries since the last upload.",
      fr: "Pas encore disponible. Votre fichier de stock doit porter les ventes et les livraisons depuis le dernier import.",
    },
  },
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
    note: { en: "", fr: "" },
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
    note: { en: "", fr: "" },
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
      en: "For groups with two branches or more, one stock file per branch.",
      fr: "Pour les groupes de deux pharmacies ou plus, un fichier de stock par pharmacie.",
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
    foot: "",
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
    foot: "",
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
    foot: "",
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
    foot: "",
  },
} as const

/* The branch transfer on the city map (components/africa-network-map.tsx): two branches, 35 boxes travel. */
export const BRANCH_MAP = {
  en: {
    alt: "Map of two pharmacy branches: 35 boxes of a lot that would expire at one go to the branch that sells it",
    from: { name: "Branch 1, centre", sub: "35 boxes would expire", l1: "Boxes, now → after", v1: "60", v1b: "60 → 25", l2: "Send", v2: "35 boxes" },
    to: { name: "Branch 2, market", sub: "Sells 6 a day", l1: "Boxes received", v1: "35", l2: "Product", v2: "Amoxicillin" },
    move: ["Send 35 boxes", "before they expire"],
  },
  fr: {
    alt: "Carte de deux pharmacies : 35 boîtes d'un lot qui expirerait dans l'une partent vers celle qui le vend",
    from: { name: "Pharmacie 1, centre", sub: "35 boîtes expireraient", l1: "Boîtes, avant → après", v1: "60", v1b: "60 → 25", l2: "Envoi", v2: "35 boîtes" },
    to: { name: "Pharmacie 2, marché", sub: "6 vendues par jour", l1: "Boîtes reçues", v1: "35", l2: "Produit", v2: "Amoxicilline" },
    move: ["Envoyer 35 boîtes", "avant expiration"],
  },
} as const
