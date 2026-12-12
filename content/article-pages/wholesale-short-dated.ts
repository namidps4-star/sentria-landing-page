import type { ArticlePage } from "../articles"

const PUBLISH_AT = "2026-12-12T00:00:00Z"

export const WHOLESALE_SHORT_DATED_PAGES: ArticlePage[] = [
  {
    slug: "short-dated-stock-pharmaceutical-wholesaler",
    lang: "en",
    pairId: "short-dated-wholesaler",
    title: "Short-dated stock at a pharmaceutical wholesaler: sell it first or send it back?",
    description: "How a pharmaceutical wholesaler finds short-dated stock early, sells it first, keeps it away from slow pharmacies and handles returns, with WHO guidance.",
    date: "2026-12-12",
    dateLabel: "Dec 12, 2026",
    minutes: 5,
    publishAt: PUBLISH_AT,
    intro:
      "Short-dated stock is stock that may expire before your client pharmacies can sell it. For a wholesaler it costs twice: the boxes you cannot sell, and the pharmacy that stops trusting your deliveries. The answer is mostly to sell it first and send it to where it sells. Sending it back is the last step, and it follows its own rules.",
    sections: [
      {
        heading: "Why stock ends up short-dated",
        paragraphs: [
          "A study of medicine supply outlets in Kampala and Entebbe, published in the Bulletin of the World Health Organization, found that “medicines with slow and unpredictable turnover are generally prone to expiry.” Among the causes the outlets reported was “Minimum shelf life not specified in orders”, named by about one in four of them.",
          "Both causes start before the stock arrives. A wholesaler buys in bulk for a better price, the product sells slower than planned, and the dates run out in the warehouse.",
        ],
      },
      {
        heading: "Agree the remaining shelf life before you buy",
        paragraphs: [
          "WHO guidance on remaining shelf life says “there should be agreements between suppliers, purchasers and recipients covering the relevant responsibilities of each party, including remaining shelf-life or expiry date.”",
          "Write a minimum remaining shelf life into your purchase orders, and the one you promise your client pharmacies into your terms. WHO gives an example table: for a product with a total shelf life of 24 to 36 months, it suggests at least 6 months left on delivery to the end user. Treat it as a starting point and set your own figure per product, based on how fast your clients sell it.",
        ],
      },
      {
        heading: "Check dates on a schedule, and pick in date order",
        paragraphs: [
          "WHO's storage and distribution guidance says “all stock should be checked at regular intervals, to identify those items that are close to their retest or expiry date.” It also says “stock should be appropriately rotated. The ‘first expired/first out’ (FEFO) principle should be followed.”",
          "In practice: run an expiry report every week, sorted by date, with the quantity on hand and the monthly sales next to each batch. Set your picking so the batch with the earliest date leaves first. Mark every batch that will not sell out before its date at the current pace. That is your short-dated list.",
        ],
      },
      {
        heading: "Send short-dated stock to the pharmacies that sell it",
        paragraphs: [
          "The same WHO guidance says medical products “should not be supplied or received after their expiry date, or so close to the expiry date that this date is likely to be reached before the products are used by the consumer.”",
          "So a short-dated batch should go to the client pharmacies that move the product quickly, never to one that sells two boxes a month. Your shipment history already tells you which is which. Offer the batch to those pharmacies first, and tell them the date on the box before you ship.",
        ],
      },
      {
        heading: "When stock comes back",
        paragraphs: [
          "A box that left your warehouse and comes back is a return. WHO says returned medical products go into quarantine on receipt, and that they should be destroyed unless it is certain their quality is satisfactory, after they have been critically assessed under a written and authorized procedure.",
          "Before you accept returns from pharmacies, write that procedure down: who decides, what is checked (storage conditions, time since delivery, the state of the pack), and what is recorded. What you can send back to the manufacturer depends on your agreement with them, so check the return terms when you buy.",
        ],
      },
      {
        heading: "A worked example (made-up numbers)",
        paragraphs: [
          "A wholesaler holds 400 boxes of an antibiotic that expire in 5 months. Its client pharmacies buy 60 boxes a month in total. At that pace, 300 boxes sell before the date and 100 are at risk.",
          "The shipment file shows that pharmacy A received 80 boxes last month and sold 5, while pharmacy B reorders about 40 a month. The wholesaler puts the batch first in picking, sends the next deliveries to B and the other fast pharmacies, and stops shipping the product to A. It does not reorder from the manufacturer until the batch is below one month of sales.",
        ],
      },
      {
        heading: "What SentrIA does today for a wholesaler",
        paragraphs: [
          "From your shipment file (pharmacy, product, quantity shipped, quantity reordered, days since the last shipment), SentrIA flags a product that sits unsold at one client pharmacy while another pharmacy reorders it, with the quantity and the value involved. It also flags a product that sells at none of your client pharmacies, which points to how much was bought.",
          "SentrIA does not read expiry dates in the wholesaler file yet. The weekly date check above is still yours to run.",
        ],
      },
    ],
    faq: [
      {
        q: "What remaining shelf life should I ask my suppliers for?",
        a: "WHO does not set one figure for everyone. Its example table links it to the product's total shelf life, and it says the decision should follow a risk assessment that includes how fast the stock is used. Start from the example, then adjust per product to your clients' sales.",
      },
      {
        q: "Can I put a returned box back on sale?",
        a: "Only after it has been quarantined and assessed under a written procedure. WHO says a returned product should be destroyed unless it is certain its quality is satisfactory.",
      },
    ],
    closing:
      "This week, run an expiry report sorted by date, mark every batch that will not sell out before it expires, and decide which client pharmacies get it first.",
    image: "/articles/wholesale-pallet-racks.jpg",
    sources: [
      {
        label: "Nakyanzi JK, Kitutu FE, Oria H, Kamba PF. Expiry of medicines in supply outlets in Uganda. Bulletin of the World Health Organization, 2010;88(2):154-158",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2814474/",
      },
      {
        label: "WHO, Good storage and distribution practices for medical products, TRS 1025 Annex 7 (2020)",
        url: "https://www.who.int/publications/m/item/trs-1025-annex-7",
      },
      {
        label: "WHO, Points to consider for setting the remaining shelf-life of medical products upon delivery, TRS 1044 Annex 8 (2022)",
        url: "https://cdn.who.int/media/docs/default-source/medicines/norms-and-standards/guidelines/distribution/trs1044-annex8-points-to-consider-for-setting-the-remaining-shelf-life-of-medical-products.pdf",
      },
    ],
  },
  {
    slug: "stock-date-courte-grossiste-repartiteur",
    lang: "fr",
    pairId: "short-dated-wholesaler",
    title: "Stock à date courte chez un grossiste-répartiteur : le vendre d'abord ou le retourner ?",
    description: "Comment un grossiste-répartiteur repère tôt le stock à date courte, le vend en premier, l'éloigne des pharmacies lentes et gère les retours, selon l'OMS.",
    date: "2026-12-12",
    dateLabel: "12 déc. 2026",
    minutes: 5,
    publishAt: PUBLISH_AT,
    intro:
      "Le stock à date courte, c'est le stock qui risque de périmer avant que vos pharmacies clientes ne le vendent. Pour un grossiste, il coûte deux fois : les boîtes invendues, et la pharmacie qui ne fait plus confiance à vos livraisons. La réponse tient surtout en deux gestes : le vendre en premier, et l'envoyer là où il se vend. Le retour vient en dernier, et il suit ses propres règles.",
    sections: [
      {
        heading: "Pourquoi le stock arrive à date courte",
        paragraphs: [
          "Une étude des points d'approvisionnement en médicaments de Kampala et d'Entebbe, publiée dans le Bulletin de l'Organisation mondiale de la Santé, constate que les médicaments à rotation lente et irrégulière sont en général les plus exposés à la péremption. Parmi les causes citées par les points de vente figure l'absence de durée de vie minimale dans les commandes, citée par environ un sur quatre.",
          "Les deux causes commencent avant l'arrivée du stock. Le grossiste achète en volume pour un meilleur prix, le produit se vend moins vite que prévu, et les dates s'épuisent dans l'entrepôt.",
        ],
      },
      {
        heading: "Fixer la durée de vie restante avant d'acheter",
        paragraphs: [
          "Les recommandations de l'OMS sur la durée de vie restante demandent des accords entre fournisseurs, acheteurs et destinataires, qui précisent les responsabilités de chacun, y compris la durée de vie restante ou la date de péremption.",
          "Inscrivez une durée de vie restante minimale dans vos bons de commande, et celle que vous garantissez à vos pharmacies clientes dans vos conditions. L'OMS donne un tableau d'exemple : pour un produit dont la durée de vie totale va de 24 à 36 mois, elle propose au moins 6 mois restants à la livraison à l'utilisateur final. Prenez-le comme point de départ et fixez votre propre seuil par produit, selon la vitesse de vente chez vos clients.",
        ],
      },
      {
        heading: "Contrôler les dates à date fixe, et préparer dans l'ordre des dates",
        paragraphs: [
          "Les bonnes pratiques de stockage et de distribution de l'OMS demandent de contrôler tout le stock à intervalles réguliers, pour repérer les articles proches de leur date de péremption ou de recontrôle. Elles demandent aussi une rotation du stock selon le principe « premier périmé, premier sorti » (FEFO).",
          "Concrètement : sortez chaque semaine un état des dates, trié par date, avec la quantité en stock et les ventes mensuelles à côté de chaque lot. Réglez la préparation pour que le lot à la date la plus proche sorte en premier. Marquez chaque lot qui ne sera pas écoulé avant sa date au rythme actuel. C'est votre liste de stock à date courte.",
        ],
      },
      {
        heading: "Envoyer le stock à date courte aux pharmacies qui le vendent",
        paragraphs: [
          "Les mêmes recommandations de l'OMS précisent qu'un produit ne doit pas être fourni ni reçu après sa date de péremption, ni si près de cette date qu'elle risque d'être atteinte avant que le patient ne l'utilise.",
          "Un lot à date courte doit donc partir vers les pharmacies clientes qui écoulent vite le produit, jamais vers celle qui en vend deux boîtes par mois. Votre historique de livraisons vous dit déjà laquelle est laquelle. Proposez d'abord le lot à ces pharmacies, et indiquez-leur la date avant l'envoi.",
        ],
      },
      {
        heading: "Quand le stock revient",
        paragraphs: [
          "Une boîte sortie de votre entrepôt qui revient est un retour. L'OMS demande que tout produit retourné soit mis en quarantaine dès sa réception, et qu'il soit détruit sauf s'il est certain que sa qualité est satisfaisante, après une évaluation critique selon une procédure écrite et autorisée.",
          "Avant d'accepter des retours de pharmacies, écrivez cette procédure : qui décide, ce qui est contrôlé (conditions de stockage, délai depuis la livraison, état de l'emballage), et ce qui est enregistré. Ce que vous pouvez renvoyer au fabricant dépend de votre accord avec lui : vérifiez les conditions de retour au moment de l'achat.",
        ],
      },
      {
        heading: "Un exemple chiffré (chiffres inventés)",
        paragraphs: [
          "Un grossiste détient 400 boîtes d'un antibiotique qui périment dans 5 mois. Ses pharmacies clientes en achètent 60 boîtes par mois au total. À ce rythme, 300 boîtes se vendent avant la date et 100 sont à risque.",
          "Le fichier des livraisons montre que la pharmacie A a reçu 80 boîtes le mois dernier et en a vendu 5, alors que la pharmacie B en recommande environ 40 par mois. Le grossiste met le lot en tête de préparation, envoie les prochaines livraisons à B et aux autres pharmacies rapides, et arrête d'en livrer à A. Il ne recommande pas au fabricant tant que le lot dépasse un mois de ventes.",
        ],
      },
      {
        heading: "Ce que fait SentrIA aujourd'hui pour un grossiste",
        paragraphs: [
          "À partir de votre fichier de livraisons (pharmacie, produit, quantité livrée, quantité recommandée, jours depuis la dernière livraison), SentrIA signale un produit qui dort dans une pharmacie cliente pendant qu'une autre le recommande, avec la quantité et la valeur en jeu. Il signale aussi un produit qui ne se vend dans aucune de vos pharmacies clientes : le problème se situe alors à l'achat.",
          "SentrIA ne lit pas encore les dates de péremption dans le fichier du grossiste. Le contrôle hebdomadaire des dates reste à faire de votre côté.",
        ],
      },
    ],
    faq: [
      {
        q: "Quelle durée de vie restante demander à mes fournisseurs ?",
        a: "L'OMS ne fixe pas un chiffre unique. Son tableau d'exemple la relie à la durée de vie totale du produit, et elle demande que la décision suive une analyse de risque qui tient compte de la vitesse d'écoulement. Partez de l'exemple, puis ajustez par produit selon les ventes de vos clients.",
      },
      {
        q: "Puis-je remettre en vente une boîte retournée ?",
        a: "Seulement après quarantaine et évaluation selon une procédure écrite. L'OMS demande de détruire un produit retourné sauf s'il est certain que sa qualité est satisfaisante.",
      },
    ],
    closing:
      "Cette semaine, sortez un état des dates trié par date, marquez chaque lot qui ne sera pas écoulé avant sa péremption, et décidez quelles pharmacies clientes le reçoivent en premier.",
    image: "/articles/wholesale-pallet-racks.jpg",
    sources: [
      {
        label: "Nakyanzi JK, Kitutu FE, Oria H, Kamba PF. Expiry of medicines in supply outlets in Uganda. Bulletin de l'Organisation mondiale de la Santé, 2010;88(2):154-158 (en anglais)",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2814474/",
      },
      {
        label: "OMS, Good storage and distribution practices for medical products, TRS 1025 Annexe 7 (2020, en anglais)",
        url: "https://www.who.int/publications/m/item/trs-1025-annex-7",
      },
      {
        label: "OMS, Points to consider for setting the remaining shelf-life of medical products upon delivery, TRS 1044 Annexe 8 (2022, en anglais)",
        url: "https://cdn.who.int/media/docs/default-source/medicines/norms-and-standards/guidelines/distribution/trs1044-annex8-points-to-consider-for-setting-the-remaining-shelf-life-of-medical-products.pdf",
      },
    ],
  },
]
