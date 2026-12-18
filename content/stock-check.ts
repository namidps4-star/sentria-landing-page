/* The stock-check section of the homepage: the products whose recorded stock does not
   agree with their own sales and deliveries, and one of them opened in full.
   None of the five checks is live, so both cards say so. Figures are examples.
   Money is held as a USD example figure and shown in the visitor's currency
   (components/wc-format.ts, exMoney), like every other money figure on the site. */

type L = { en: string; fr: string }

export type StockRow = {
  key: string
  /** The alert the row stands for, so the copy and the backend cannot drift apart. */
  alert: string
  name: L
  meta: L
  units: L
  /** The gap's value as a USD example figure. Shown in the visitor's currency. */
  usd: number
  /** Share of the widest bar, 0 to 100. Ranked by the value of the gap. */
  bar: number
  lead?: boolean
}

export type StockBlock = { label: L; body: L }

export const STOCK_CHECK = {
  kicker: { en: "Stock check", fr: "Contrôle du stock" } as L,
  title: {
    en: "Your records and your shelf disagree.",
    fr: "Le stock enregistré n’est pas le stock en rayon.",
  } as L,
  lead: {
    en:
      "SentrIA balances each product’s stock against its own sales and deliveries. When the figures stop " +
      "adding up, it names the products to count and ranks them by the money involved.",
    fr:
      "SentrIA rapproche le stock de chaque produit de ses ventes et de ses livraisons. Quand les chiffres " +
      "ne tombent plus juste, il nomme les produits à compter et les classe selon le montant en jeu.",
  } as L,
  note: { en: "Not live yet. Example figures.", fr: "Pas encore disponible. Chiffres d’exemple." } as L,

  /* The one product opened in full: the three figures that make the gap plain at a glance.
     The pharmacy card leads with this; the ranked list sits under it. */
  example: {
    product: { en: "Amoxicillin 500 mg, box of 16", fr: "Amoxicilline 500 mg, boîte de 16" } as L,
    recorded: {
      label: { en: "Your file records", fr: "Votre fichier enregistre" } as L,
      value: { en: "48 boxes", fr: "48 boîtes" } as L,
    },
    expected: {
      label: { en: "Its sales and deliveries give", fr: "Ses ventes et ses livraisons donnent" } as L,
      value: { en: "14 boxes", fr: "14 boîtes" } as L,
    },
    gap: {
      label: { en: "Missing", fr: "Manquantes" } as L,
      value: { en: "34 boxes", fr: "34 boîtes" } as L,
      usd: 102,
    },
    more: { en: "11 more products do not add up", fr: "11 autres produits ne concordent pas" } as L,
  },

  list: {
    label: { en: "Products to count", fr: "Produits à compter" } as L,
    title: { en: "12 products do not add up", fr: "12 produits ne concordent pas" } as L,
    sub: {
      en: "Checked across your last 6 uploads. Ranked by the value of the gap.",
      fr: "Vérifié sur vos 6 derniers imports. Classé par la valeur de l’écart.",
    } as L,
    rows: [
      {
        key: "amox",
        alert: "health.stock.unexplained",
        name: { en: "Amoxicillin 500 mg, box of 16", fr: "Amoxicilline 500 mg, boîte de 16" },
        meta: {
          en: "Recorded 48, expected 14 after sales and deliveries",
          fr: "Stock enregistré 48, attendu 14 après ventes et livraisons",
        },
        units: { en: "34 units", fr: "34 unités" },
        usd: 102,
        bar: 92,
        lead: true,
      },
      {
        key: "para",
        alert: "health.stock.frozen",
        name: { en: "Paracetamol 500 mg, box of 20", fr: "Paracétamol 500 mg, boîte de 20" },
        meta: {
          en: "Sold 22 units with no matching stock movement",
          fr: "22 unités vendues sans mouvement de stock correspondant",
        },
        units: { en: "22 units", fr: "22 unités" },
        usd: 22,
        bar: 64,
      },
      {
        key: "metf",
        alert: "health.stock.negative",
        name: { en: "Metformin 850 mg, box of 30", fr: "Metformine 850 mg, boîte de 30" },
        meta: {
          en: "Recorded stock below zero on 2 of the last 6 uploads",
          fr: "Stock enregistré négatif sur 2 des 6 derniers imports",
        },
        units: { en: "9 units", fr: "9 unités" },
        usd: 14.25,
        bar: 41,
      },
      {
        key: "ors",
        alert: "health.stock.drift",
        name: { en: "Oral rehydration salts, sachet", fr: "Sels de réhydratation orale, sachet" },
        meta: { en: "Drifts down about 4% each month, steadily", fr: "Baisse régulière d’environ 4 % par mois" },
        units: { en: "31 units", fr: "31 unités" },
        usd: 10.33,
        bar: 27,
      },
      {
        key: "ibu",
        alert: "health.stock.count_gap",
        name: { en: "Ibuprofen 400 mg, box of 20", fr: "Ibuprofène 400 mg, boîte de 20" },
        meta: { en: "Counted 60, the record says 74", fr: "Compté 60, le fichier enregistre 74" },
        units: { en: "14 units", fr: "14 unités" },
        usd: 7,
        bar: 18,
      },
    ] as StockRow[],
    chips: [
      { n: "12", t: { en: "products", fr: "produits" } },
      { usd: 148.9, t: { en: "in question", fr: "en jeu" } },
      { n: "6", t: { en: "uploads compared", fr: "imports comparés" } },
      { n: "3 018", t: { en: "products clean", fr: "produits sans écart" } },
    ] as { n?: string; usd?: number; t: L }[],
    action: { en: "Count these 12 products", fr: "Compter ces 12 produits" } as L,
  },

  detail: {
    label: { en: "Priority 1 of 12", fr: "Priorité 1 sur 12" } as L,
    severity: { en: "Warning", fr: "Avertissement" } as L,
    title: {
      en: "Amoxicillin 500 mg: records and shelf disagree",
      fr: "Amoxicilline 500 mg : le stock enregistré ne concorde pas avec le rayon",
    } as L,
    alert: "health.stock.frozen",
    /** The value this risk puts in question, as a USD example figure. */
    usd: 102,
    confidence: { en: "78%", fr: "78 %" } as L,
    confidenceLabel: { en: "confidence", fr: "de confiance" } as L,
    confidenceBody: {
      en: "Six uploads is enough to see a pattern, not enough to rule out a late sales entry.",
      fr: "Six imports suffisent à voir une tendance, pas à écarter une saisie de ventes tardive.",
    } as L,
    blocks: [
      {
        label: { en: "Evidence", fr: "Preuve" },
        body: {
          en:
            "Opening stock 52, deliveries 0, sales 38. Closing stock should be 14. Your file records 48. " +
            "The same gap opened on 4 of the last 6 uploads.",
          fr:
            "Stock d’ouverture 52, livraisons 0, ventes 38. Le stock de clôture devrait être de 14. Votre " +
            "fichier enregistre 48. Le même écart est apparu sur 4 des 6 derniers imports.",
        },
      },
      {
        label: { en: "Impact", fr: "Impact" },
        body: {
          en:
            "{money} of stock may not be on the shelf. Reorder, cover and expiry alerts for this product " +
            "are calculated from the recorded figure, so each of them is currently unreliable.",
          fr:
            "{money} de stock ne sont peut-être pas en rayon. Les alertes de réapprovisionnement, de " +
            "couverture et de péremption de ce produit sont calculées à partir du chiffre enregistré, donc " +
            "aucune n’est fiable aujourd’hui.",
        },
      },
      {
        label: { en: "Recommended action", fr: "Action recommandée" },
        body: {
          en:
            "Count this product today and enter the counted quantity. If the shelf holds 14, your reorder " +
            "point has already passed and this product is about to stock out.",
          fr:
            "Comptez ce produit aujourd’hui et saisissez la quantité comptée. Si le rayon contient 14 unités, " +
            "votre point de commande est déjà dépassé et ce produit est sur le point d’être en rupture.",
        },
      },
      {
        label: { en: "Outcome", fr: "Résultat" },
        body: {
          en:
            "Tell SentrIA what you found. A confirmed gap raises the confidence on this product’s next alert, " +
            "a false one lowers it.",
          fr:
            "Dites à SentrIA ce que vous avez trouvé. Un écart confirmé augmente la confiance de la prochaine " +
            "alerte sur ce produit, un faux écart la diminue.",
        },
      },
    ] as StockBlock[],
    replies: [
      { en: "Counted, gap confirmed", fr: "Compté, écart confirmé" },
      { en: "Counted, no gap", fr: "Compté, aucun écart" },
      { en: "Not now", fr: "Pas maintenant" },
    ] as L[],
    action: { en: "Log the count", fr: "Enregistrer le comptage" } as L,
  },
}
