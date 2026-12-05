/* The port feature blocks, one card each. Four match checks that run today (port.customs.*, port.arrival.*,
   the cost estimate on the Cost screen); four are not live yet and say so in the block's note.
   Example figures, made up. Money is in USD and shown in the visitor's currency. */

type L = "en" | "fr"
export type PortRow = { cells: [string, string]; usd?: number; status: string; tone: "ok" | "warn" | "bad" }
export type PortBlock = {
  key: string
  live: boolean
  alt: Record<L, string>
  kicker: Record<L, string>
  h2: Record<L, [string, string]>
  lead: Record<L, string>
  note: Record<L, string>
  card: Record<L, {
    kicker: string
    title: string
    sub: string
    head: [string, string, string]
    rows: PortRow[]
    tiles: [[string, string], [string, string]]
    action: [string, string]
  }>
}

const SOON = { en: "Not live yet.", fr: "Pas encore disponible." }
const NONE = { en: "", fr: "" }

export const PORT_BLOCKS: PortBlock[] = [
  {
    key: "clear",
    live: true,
    alt: { en: "Mockup of a customs queue: four containers with the time in customs, the usual time and the projected release", fr: "Maquette d'une file douane : quatre conteneurs avec le temps en douane, le temps habituel et la sortie prévue" },
    kicker: { en: "Release date", fr: "Date de sortie" },
    h2: { en: ["Know when each container", "will leave customs."], fr: ["Sachez quand chaque conteneur", "sortira de la douane."] },
    lead: {
      en: "SentrIA compares each customs file with your own usual time for a comparable file, then projects the release against the free time left. You see the container that will run past free time while there is still time to act.",
      fr: "SentrIA compare chaque dossier de douane à votre durée habituelle pour un dossier comparable, puis projette la sortie par rapport à la franchise restante. Vous voyez le conteneur qui dépassera la franchise tant qu'il reste du temps pour agir.",
    },
    note: NONE,
    card: {
      en: {
        kicker: "Customs queue", title: "Where each container stands", sub: "Cotonou · 4 containers shown",
        head: ["Container", "In customs", "Release"],
        rows: [
          { cells: ["MSKU 482915-3", "52 h, usual 30 h"], status: "In 40 h, 12 h left", tone: "bad" },
          { cells: ["TGHU 770142-8", "38 h, usual 30 h"], status: "In 44 h, 20 h left", tone: "bad" },
          { cells: ["HLXU 104883-5", "33 h, usual 30 h"], status: "In 36 h, 48 h left", tone: "warn" },
          { cells: ["CMAU 336071-0", "26 h, usual 28 h"], status: "In 30 h, 60 h left", tone: "ok" },
        ],
        tiles: [["2", "past free time"], ["1", "to watch"]],
        action: ["Chase 2 files", "today"],
      },
      fr: {
        kicker: "File douane", title: "Où en est chaque conteneur", sub: "Cotonou · 4 conteneurs affichés",
        head: ["Conteneur", "En douane", "Sortie"],
        rows: [
          { cells: ["MSKU 482915-3", "52 h, habituel 30 h"], status: "Dans 40 h, 12 h restantes", tone: "bad" },
          { cells: ["TGHU 770142-8", "38 h, habituel 30 h"], status: "Dans 44 h, 20 h restantes", tone: "bad" },
          { cells: ["HLXU 104883-5", "33 h, habituel 30 h"], status: "Dans 36 h, 48 h restantes", tone: "warn" },
          { cells: ["CMAU 336071-0", "26 h, habituel 28 h"], status: "Dans 30 h, 60 h restantes", tone: "ok" },
        ],
        tiles: [["2", "hors franchise"], ["1", "à surveiller"]],
        action: ["Relancer 2 dossiers", "aujourd'hui"],
      },
    },
  },
  {
    key: "money",
    live: true,
    alt: { en: "Mockup of demurrage in money: two containers with the days past free time and the amount", fr: "Maquette des surestaries en argent : deux conteneurs avec les jours hors franchise et le montant" },
    kicker: { en: "Cost of delay", fr: "Coût du retard" },
    h2: { en: ["Put demurrage", "in money."], fr: ["Chiffrez les surestaries", "en argent."] },
    lead: {
      en: "SentrIA turns the hours past free time into an amount, using the rate your shipping line charges. You set the rate, in your own currency, and the page shows the arithmetic on every line. It is an estimate, not an invoiced amount.",
      fr: "SentrIA transforme les heures hors franchise en montant, avec le tarif de votre armateur. Vous réglez le tarif, dans votre devise, et la page montre le calcul sur chaque ligne. C'est une estimation, pas un montant facturé.",
    },
    note: NONE,
    card: {
      en: {
        kicker: "Demurrage", title: "What the delay costs", sub: "Past free time, by container",
        head: ["Container", "Past free time", "Estimate"],
        rows: [
          { cells: ["MSKU 482915-3", "28 h"], usd: 100, status: "", tone: "bad" },
          { cells: ["TGHU 770142-8", "24 h"], usd: 50, status: "", tone: "bad" },
          { cells: ["CMAU 336071-0", "0 h"], status: "None", tone: "ok" },
        ],
        tiles: [["2", "containers"], ["Your rate", "set by you"]],
        action: ["Review", "the rate"],
      },
      fr: {
        kicker: "Surestaries", title: "Ce que coûte le retard", sub: "Hors franchise, par conteneur",
        head: ["Conteneur", "Hors franchise", "Estimation"],
        rows: [
          { cells: ["MSKU 482915-3", "28 h"], usd: 100, status: "", tone: "bad" },
          { cells: ["TGHU 770142-8", "24 h"], usd: 50, status: "", tone: "bad" },
          { cells: ["CMAU 336071-0", "0 h"], status: "Aucune", tone: "ok" },
        ],
        tiles: [["2", "conteneurs"], ["Votre tarif", "réglé par vous"]],
        action: ["Vérifier", "le tarif"],
      },
    },
  },
  {
    key: "documents",
    live: true,
    alt: { en: "Mockup of a document check: two declarations with the missing documents and the hours they add", fr: "Maquette d'un contrôle de documents : deux déclarations avec les documents manquants et les heures qu'ils ajoutent" },
    kicker: { en: "Documents", fr: "Documents" },
    h2: { en: ["Find the missing document", "before it holds the container."], fr: ["Repérez le document manquant", "avant qu'il bloque le conteneur."] },
    lead: {
      en: "SentrIA counts the documents missing from each customs declaration and shows the extra hours each one adds. You chase the file that is losing the most time first.",
      fr: "SentrIA compte les documents manquants de chaque déclaration en douane et montre les heures que chacun ajoute. Vous relancez d'abord le dossier qui perd le plus de temps.",
    },
    note: NONE,
    card: {
      en: {
        kicker: "Declarations", title: "Documents missing", sub: "Open declarations",
        head: ["Declaration", "Missing", "Extra hold"],
        rows: [
          { cells: ["24-0187", "2 documents"], status: "About 12 h", tone: "bad" },
          { cells: ["24-0192", "1 document"], status: "About 6 h", tone: "warn" },
          { cells: ["24-0176", "None"], status: "Complete", tone: "ok" },
        ],
        tiles: [["3", "documents missing"], ["18 h", "extra hold"]],
        action: ["Chase 24-0187", "first"],
      },
      fr: {
        kicker: "Déclarations", title: "Documents manquants", sub: "Déclarations ouvertes",
        head: ["Déclaration", "Manquants", "Attente en plus"],
        rows: [
          { cells: ["24-0187", "2 documents"], status: "Environ 12 h", tone: "bad" },
          { cells: ["24-0192", "1 document"], status: "Environ 6 h", tone: "warn" },
          { cells: ["24-0176", "Aucun"], status: "Complet", tone: "ok" },
        ],
        tiles: [["3", "documents manquants"], ["18 h", "d'attente en plus"]],
        action: ["Relancer 24-0187", "en premier"],
      },
    },
  },
  {
    key: "vessel",
    live: true,
    alt: { en: "Mockup of vessel arrivals: three vessels with the drift in arrival time and the containers affected", fr: "Maquette d'arrivées de navires : trois navires avec la dérive de l'heure d'arrivée et les conteneurs concernés" },
    kicker: { en: "Vessel arrival", fr: "Arrivée du navire" },
    h2: { en: ["See the vessel delay", "before the trucks wait."], fr: ["Voyez le retard du navire", "avant que les camions attendent."] },
    lead: {
      en: "SentrIA reads the arrival time and the berth window of each vessel. It shows the hours of drift and the containers affected downstream, so you move truck appointments and yard slots before free time starts.",
      fr: "SentrIA lit l'heure d'arrivée et la fenêtre de quai de chaque navire. Il montre les heures de dérive et les conteneurs touchés en aval, pour déplacer les rendez-vous des camions et les places de parc avant le début de la franchise.",
    },
    note: NONE,
    card: {
      en: {
        kicker: "Arrivals", title: "Vessels this week", sub: "Drift against the first estimate",
        head: ["Vessel", "Drift", "Containers"],
        rows: [
          { cells: ["MV Atlantic", "+9 h"], status: "140 affected", tone: "bad" },
          { cells: ["MV Gulf Star", "+3 h"], status: "60 affected", tone: "warn" },
          { cells: ["MV Cotonou", "On time"], status: "0", tone: "ok" },
        ],
        tiles: [["200", "containers affected"], ["2", "vessels late"]],
        action: ["Shift pickups", "to the new ETA"],
      },
      fr: {
        kicker: "Arrivées", title: "Navires de la semaine", sub: "Dérive par rapport à la première estimation",
        head: ["Navire", "Dérive", "Conteneurs"],
        rows: [
          { cells: ["MV Atlantic", "+9 h"], status: "140 touchés", tone: "bad" },
          { cells: ["MV Gulf Star", "+3 h"], status: "60 touchés", tone: "warn" },
          { cells: ["MV Cotonou", "À l'heure"], status: "0", tone: "ok" },
        ],
        tiles: [["200", "conteneurs touchés"], ["2", "navires en retard"]],
        action: ["Décaler les enlèvements", "sur la nouvelle ETA"],
      },
    },
  },
  {
    key: "pickup",
    live: false,
    alt: { en: "Mockup of pickups: three containers with a truck booked or not and the free time left", fr: "Maquette d'enlèvements : trois conteneurs avec un camion réservé ou non et la franchise restante" },
    kicker: { en: "Trucks", fr: "Camions" },
    h2: { en: ["Know which container", "has no truck booked."], fr: ["Sachez quel conteneur", "n'a pas de camion réservé."] },
    lead: {
      en: "SentrIA will read the pickup date of each container and warn you when free time ends with no truck booked. You book the truck before the demurrage starts.",
      fr: "SentrIA lira la date d'enlèvement de chaque conteneur et vous préviendra quand la franchise se termine sans camion réservé. Vous réservez le camion avant le début des surestaries.",
    },
    note: SOON,
    card: {
      en: {
        kicker: "Pickups", title: "Truck booked or not", sub: "Next 48 hours",
        head: ["Container", "Truck", "Free time"],
        rows: [
          { cells: ["MSKU 482915-3", "None"], status: "12 h left", tone: "bad" },
          { cells: ["TGHU 770142-8", "Day 2"], status: "20 h left", tone: "warn" },
          { cells: ["CMAU 336071-0", "Day 2"], status: "60 h left", tone: "ok" },
        ],
        tiles: [["1", "no truck"], ["12 h", "to book"]],
        action: ["Book a truck", "for MSKU 482915-3"],
      },
      fr: {
        kicker: "Enlèvements", title: "Camion réservé ou non", sub: "Prochaines 48 heures",
        head: ["Conteneur", "Camion", "Franchise"],
        rows: [
          { cells: ["MSKU 482915-3", "Aucun"], status: "12 h restantes", tone: "bad" },
          { cells: ["TGHU 770142-8", "Jour 2"], status: "20 h restantes", tone: "warn" },
          { cells: ["CMAU 336071-0", "Jour 2"], status: "60 h restantes", tone: "ok" },
        ],
        tiles: [["1", "sans camion"], ["12 h", "pour réserver"]],
        action: ["Réserver un camion", "pour MSKU 482915-3"],
      },
    },
  },
  {
    key: "stock",
    live: false,
    alt: { en: "Mockup of stock at risk: two containers with the products that run out before they are released", fr: "Maquette de stock en risque : deux conteneurs avec les produits qui seront en rupture avant leur sortie" },
    kicker: { en: "Stock at risk", fr: "Stock en risque" },
    h2: { en: ["See which products run out", "before the container is out."], fr: ["Voyez quels produits seront en rupture", "avant la sortie du conteneur."] },
    lead: {
      en: "SentrIA will link each container to the products inside it and to your stock. It shows the products that run out before the container is released, so you can reorder or move stock in time.",
      fr: "SentrIA reliera chaque conteneur aux produits qu'il contient et à votre stock. Il montre les produits qui seront en rupture avant la sortie du conteneur, pour recommander ou déplacer du stock à temps.",
    },
    note: SOON,
    card: {
      en: {
        kicker: "Stock", title: "Products waiting at the port", sub: "Against days of stock left",
        head: ["Product", "Container", "Stock left"],
        rows: [
          { cells: ["Paracetamol 500 mg", "MSKU 482915-3"], status: "3 days", tone: "bad" },
          { cells: ["Syrup 100 ml", "TGHU 770142-8"], status: "9 days", tone: "warn" },
          { cells: ["ORS sachets", "CMAU 336071-0"], status: "30 days", tone: "ok" },
        ],
        tiles: [["2", "products at risk"], ["3 days", "shortest cover"]],
        action: ["Reorder", "Paracetamol 500 mg"],
      },
      fr: {
        kicker: "Stock", title: "Produits en attente au port", sub: "Selon les jours de stock restants",
        head: ["Produit", "Conteneur", "Stock restant"],
        rows: [
          { cells: ["Paracétamol 500 mg", "MSKU 482915-3"], status: "3 jours", tone: "bad" },
          { cells: ["Sirop 100 ml", "TGHU 770142-8"], status: "9 jours", tone: "warn" },
          { cells: ["Sachets SRO", "CMAU 336071-0"], status: "30 jours", tone: "ok" },
        ],
        tiles: [["2", "produits en risque"], ["3 jours", "couverture la plus courte"]],
        action: ["Recommander", "Paracétamol 500 mg"],
      },
    },
  },
  {
    key: "reefer",
    live: false,
    alt: { en: "Mockup of reefers at the port: two refrigerated containers with hours at port and temperature", fr: "Maquette de conteneurs frigorifiques au port : deux conteneurs avec les heures au port et la température" },
    kicker: { en: "Refrigerated cargo", fr: "Cargaison réfrigérée" },
    h2: { en: ["Watch the reefer", "while it waits at the port."], fr: ["Surveillez le conteneur frigorifique", "pendant qu'il attend au port."] },
    lead: {
      en: "SentrIA will show how long each refrigerated container has waited at the port, whether it is plugged in, and its temperature. You act before the cold chain breaks.",
      fr: "SentrIA montrera depuis combien de temps chaque conteneur frigorifique attend au port, s'il est branché, et sa température. Vous agissez avant la rupture de la chaîne du froid.",
    },
    note: SOON,
    card: {
      en: {
        kicker: "Reefers", title: "Refrigerated containers at the port", sub: "Hours waiting and temperature",
        head: ["Container", "At port", "Temperature"],
        rows: [
          { cells: ["TCLU 559201-4", "31 h, plugged"], status: "4 °C", tone: "ok" },
          { cells: ["MRKU 220517-9", "52 h, plugged"], status: "7 °C", tone: "warn" },
          { cells: ["SEGU 118442-6", "18 h, not plugged"], status: "11 °C", tone: "bad" },
        ],
        tiles: [["3", "reefers"], ["1", "not plugged"]],
        action: ["Plug in", "SEGU 118442-6"],
      },
      fr: {
        kicker: "Frigorifiques", title: "Conteneurs frigorifiques au port", sub: "Heures d'attente et température",
        head: ["Conteneur", "Au port", "Température"],
        rows: [
          { cells: ["TCLU 559201-4", "31 h, branché"], status: "4 °C", tone: "ok" },
          { cells: ["MRKU 220517-9", "52 h, branché"], status: "7 °C", tone: "warn" },
          { cells: ["SEGU 118442-6", "18 h, non branché"], status: "11 °C", tone: "bad" },
        ],
        tiles: [["3", "frigorifiques"], ["1", "non branché"]],
        action: ["Brancher", "SEGU 118442-6"],
      },
    },
  },
  {
    key: "trend",
    live: false,
    alt: { en: "Mockup of cost per container: the last six containers with the amount you paid", fr: "Maquette du coût par conteneur : les six derniers conteneurs avec le montant payé" },
    kicker: { en: "Your costs", fr: "Vos coûts" },
    h2: { en: ["Watch what each container", "costs you over time."], fr: ["Suivez ce que chaque conteneur", "vous coûte au fil du temps."] },
    lead: {
      en: "SentrIA will keep the amount you paid for each container: freight, port fees and demurrage together. It warns you when the cost rises against your own history. It does not forecast market rates.",
      fr: "SentrIA gardera le montant payé pour chaque conteneur : fret, frais portuaires et surestaries ensemble. Il vous prévient quand le coût monte par rapport à votre propre historique. Il ne prévoit pas les tarifs du marché.",
    },
    note: SOON,
    card: {
      en: {
        kicker: "Cost per container", title: "The last containers", sub: "All costs together",
        head: ["Container", "Month", "Paid"],
        rows: [
          { cells: ["Container 1", "June"], usd: 1180, status: "", tone: "ok" },
          { cells: ["Container 2", "August"], usd: 1300, status: "", tone: "warn" },
          { cells: ["Container 3", "October"], usd: 1390, status: "", tone: "bad" },
        ],
        tiles: [["+17%", "against your first three"], ["3", "containers"]],
        action: ["Review", "the last invoice"],
      },
      fr: {
        kicker: "Coût par conteneur", title: "Les derniers conteneurs", sub: "Tous les coûts ensemble",
        head: ["Conteneur", "Mois", "Payé"],
        rows: [
          { cells: ["Conteneur 1", "juin"], usd: 1180, status: "", tone: "ok" },
          { cells: ["Conteneur 2", "août"], usd: 1300, status: "", tone: "warn" },
          { cells: ["Conteneur 3", "octobre"], usd: 1390, status: "", tone: "bad" },
        ],
        tiles: [["+17 %", "par rapport à vos trois premiers"], ["3", "conteneurs"]],
        action: ["Vérifier", "la dernière facture"],
      },
    },
  },
]
