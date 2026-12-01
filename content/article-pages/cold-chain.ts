import type { ArticlePage } from "../articles"

const PUBLISH_AT = "2026-12-07T06:00:00Z"

export const COLD_CHAIN_PAGES: ArticlePage[] = [
  {
    slug: "keep-fridge-medicines-between-2-and-8",
    lang: "en",
    pairId: "cold-chain-pharmacy",
    title: "How to keep fridge medicines between 2 and 8\u00a0°C",
    description: "Many medicines must stay between 2 and 8\u00a0°C. Here is where to put the thermometer, how to record the reading, and what to do when a fridge goes out of range.",
    date: "2026-12-07",
    dateLabel: "Dec 7, 2026",
    minutes: 5,
    publishAt: PUBLISH_AT,
    intro:
      "Many medicines must stay between 2 and 8\u00a0°C, and a fridge that drifts out of range can spoil them without anyone noticing. The job has three parts: keep the fridge in range, read the thermometer and write the reading down, and act on any out-of-range reading before deciding what happens to the stock.",
    sections: [
      {
        heading: "Why the range matters",
        paragraphs: [
          "The NHS Specialist Pharmacy Service notes that “many other medicines may require refrigeration between 2 and 8ºC”. Each medicine gets its storage conditions and shelf life from how it breaks down, physically and chemically, so a temperature outside the range can affect it before the date on the box.",
          "The same guidance asks for medicines to be stored in a way that keeps their quality until they reach the patient. A reading that is wrong for a few hours can matter as much as a fridge that is wrong for a week.",
        ],
      },
      {
        heading: "Put the thermometer where the risk is",
        paragraphs: [
          "The WHO model guidance on time- and temperature-sensitive pharmaceutical products (TTSPPs) says that “air temperature monitoring systems and devices should be installed in all temperature-controlled rooms, cold rooms, freezer rooms, refrigerators and freezers used to store TTSPPs”. A pharmacy fridge needs its own thermometer, not a reading taken from the room.",
          "Place the sensor where the temperature varies most. WHO asks for sensors to be located in “areas where the greatest variability in temperature is expected to occur” within the storage space.",
          "For accuracy, WHO says electronic sensors “should be accurate to ± 0.5\u00a0°C or better”.",
        ],
      },
      {
        heading: "Read it, write it down, and name who acts",
        paragraphs: [
          "The NHS guidance expects local procedures to include “monitoring and recording storage temperatures”. Monitoring only helps if someone reads the value and writes it in a log with the time and the name of the person who read it.",
          "The guidance does not set one reading frequency for every pharmacy. A reading at the start of each working day is a simple routine to begin with. Agree the routine with your team and write it into the procedure.",
        ],
      },
      {
        heading: "When a reading is out of range",
        paragraphs: [
          "The NHS guidance on managing temperature excursions starts with the cause. Check and fix the obvious ones first, such as a fridge door left open or a power switch turned off.",
          "Secure the affected stock straight away. The guidance asks for it to be quarantined and labelled “DO NOT USE” until the pharmacist decides what to do with it.",
          "Most medicines can often go back in the fridge afterwards. The guidance says most medicines, “unless you have specific information to the contrary, should be returned to the fridge” after exposure outside 2 to 8\u00a0°C. The pharmacist makes that call, using the manufacturer's information. If the fridge does not return to range, move the medicines to another fridge if you can.",
          "Do not restart a fridge on a guess. It should be returned to use only once it has been confirmed to be working correctly. If no obvious cause can be found, take it out of use until the cause has been investigated.",
        ],
      },
      {
        heading: "A worked example (made-up numbers)",
        paragraphs: [
          "A fridge reads 9.4\u00a0°C at 08:00. The member of staff finds the door was left ajar overnight, closes it and checks again. At 10:00 the reading is 5.1\u00a0°C. They write both readings, the times and the cause in the log. The pharmacist then checks the manufacturer's information for each affected medicine and decides, in writing, which ones go back in the fridge.",
        ],
      },
    ],
    faq: [
      {
        q: "Does the thermometer need to be accurate to a tenth of a degree?",
        a: "WHO asks for electronic sensors to be accurate to ± 0.5\u00a0°C or better, and says sensors should be calibrated annually. Keep the calibration record with your temperature log.",
      },
      {
        q: "What do I do if the fridge fails outside opening hours?",
        a: "Check the obvious causes first, such as the door and the power switch. Move the medicines to another fridge if you can, quarantine any stock that may have been affected, and keep the fridge out of use until someone has confirmed it works.",
      },
    ],
    closing:
      "This week, read the thermometer in each fridge, write the reading down with the time, and agree with your team who acts when a reading is out of range.",
    image: "/articles/cold-chain-insulin-pens.jpg",
    sources: [
      {
        label: "WHO, TRS 961 Annex 9, Supplement 6: Temperature and humidity monitoring systems for fixed storage areas",
        url: "https://www.who.int/publications/m/item/Annex-9-e-trs-961",
      },
      {
        label: "NHS England Specialist Pharmacy Service, Understanding why temperature management is important for medicines storage (last updated 27 August 2026)",
        url: "https://sps.nhs.uk/articles/understanding-why-temperature-management-is-important-for-medicines-storage/",
      },
      {
        label: "NHS England Specialist Pharmacy Service, Managing temperature excursions (last updated 9 July 2024)",
        url: "https://sps.nhs.uk/?p=84468",
      },
    ],
  },
  {
    slug: "garder-medicaments-au-froid",
    lang: "fr",
    pairId: "cold-chain-pharmacy",
    title: "Comment garder les médicaments au froid entre 2 et 8\u00a0°C",
    description: "Beaucoup de médicaments doivent rester entre 2 et 8\u00a0°C. Où placer le thermomètre, comment noter la lecture, et quoi faire quand un frigo sort de la plage.",
    date: "2026-12-07",
    dateLabel: "7 déc. 2026",
    minutes: 5,
    publishAt: PUBLISH_AT,
    intro:
      "Beaucoup de médicaments doivent rester entre 2 et 8\u00a0°C, et un frigo qui sort de cette plage peut les abîmer sans que personne ne le remarque. Il y a trois gestes : garder le frigo dans la plage, lire le thermomètre et noter la lecture, puis agir dès qu'une lecture est hors plage, avant de décider du sort du stock.",
    sections: [
      {
        heading: "Pourquoi la plage compte",
        paragraphs: [
          "Le Specialist Pharmacy Service du NHS indique que de nombreux autres médicaments peuvent nécessiter une réfrigération entre 2 et 8\u00a0°C. Chaque médicament reçoit ses conditions de conservation et sa durée de vie selon sa dégradation chimique et physique : une température hors plage peut donc l'altérer avant la date imprimée sur la boîte.",
          "Le même guide demande de conserver les médicaments de façon à garantir leur qualité jusqu'à ce qu'ils arrivent au patient. Une lecture fausse pendant quelques heures peut compter autant qu'un frigo défaillant pendant une semaine.",
        ],
      },
      {
        heading: "Placer le thermomètre là où le risque est",
        paragraphs: [
          "Les recommandations de l'OMS pour les produits pharmaceutiques sensibles au temps et à la température (TTSPP) demandent que des systèmes de suivi de la température soient installés dans tous les réfrigérateurs et congélateurs utilisés pour les stocker. Un frigo de pharmacie a donc besoin de son propre thermomètre, et non d'une lecture prise dans la pièce.",
          "Placez la sonde là où la température varie le plus. L'OMS demande que les capteurs soient placés dans les zones où la variation de température est la plus forte à l'intérieur de l'espace de stockage.",
          "Pour la précision, l'OMS indique que les capteurs électroniques doivent être précis à ± 0,5\u00a0°C près ou mieux.",
        ],
      },
      {
        heading: "Lire, noter, et désigner qui agit",
        paragraphs: [
          "Le guide du NHS attend que les procédures locales incluent le suivi et l'enregistrement des températures de stockage. Un suivi ne sert que si quelqu'un lit la valeur et la note dans un registre, avec l'heure et le nom de la personne qui a fait la lecture.",
          "Le guide ne fixe pas une fréquence de lecture pour toutes les pharmacies. Une lecture au début de chaque journée de travail est une routine simple pour commencer. Convenez-en avec votre équipe et écrivez-la dans la procédure.",
        ],
      },
      {
        heading: "Quand une lecture est hors plage",
        paragraphs: [
          "Le guide du NHS sur la gestion des dépassements de température commence par la cause. Vérifiez et corrigez d'abord les causes évidentes, comme une porte restée ouverte ou un interrupteur coupé.",
          "Mettez le stock concerné en quarantaine tout de suite, avec une étiquette « NE PAS UTILISER », jusqu'à ce que le pharmacien décide de son sort.",
          "Après un dépassement, la plupart des médicaments peuvent souvent retourner au frigo. Le guide indique que la plupart d'entre eux doivent y retourner, sauf information spécifique contraire, après une exposition hors de 2 à 8\u00a0°C. C'est le pharmacien qui décide, en consultant les informations du fabricant. Si le frigo ne revient pas dans la plage, déplacez les médicaments dans un autre frigo si vous le pouvez.",
          "Ne remettez pas un frigo en service au hasard. Il ne doit repartir qu'une fois confirmé qu'il fonctionne correctement. Si aucune cause évidente n'est trouvée, mettez-le hors service jusqu'à la fin de l'enquête sur la cause.",
        ],
      },
      {
        heading: "Un exemple (chiffres fictifs)",
        paragraphs: [
          "Un frigo affiche 9,4\u00a0°C à 8 h. Le personnel constate que la porte est restée entrouverte pendant la nuit, la ferme et relit : 5,1\u00a0°C à 10 h. Il note les deux lectures, les heures et la cause dans le registre. Le pharmacien consulte ensuite les informations du fabricant pour chaque médicament concerné et décide, par écrit, lesquels retournent au frigo.",
        ],
      },
    ],
    faq: [
      {
        q: "Le thermomètre doit-il être précis au dixième de degré ?",
        a: "L'OMS demande une précision de ± 0,5\u00a0°C ou mieux pour les capteurs électroniques, et indique qu'ils doivent être étalonnés chaque année. Gardez le certificat d'étalonnage avec votre registre de températures.",
      },
      {
        q: "Que faire si le frigo tombe en panne en dehors des heures d'ouverture ?",
        a: "Vérifiez d'abord les causes évidentes, comme la porte et l'alimentation électrique. Déplacez les médicaments dans un autre frigo si vous le pouvez, mettez en quarantaine le stock qui a pu être touché, et gardez le frigo hors service jusqu'à ce que quelqu'un confirme qu'il fonctionne.",
      },
    ],
    closing:
      "Cette semaine, lisez le thermomètre de chaque frigo, notez la lecture avec l'heure, et convenez avec votre équipe de qui agit quand une lecture est hors plage.",
    image: "/articles/cold-chain-insulin-pens.jpg",
    sources: [
      {
        label: "WHO, TRS 961 Annex 9, Supplement 6: Temperature and humidity monitoring systems for fixed storage areas",
        url: "https://www.who.int/publications/m/item/Annex-9-e-trs-961",
      },
      {
        label: "NHS England Specialist Pharmacy Service, Understanding why temperature management is important for medicines storage (last updated 27 August 2026)",
        url: "https://sps.nhs.uk/articles/understanding-why-temperature-management-is-important-for-medicines-storage/",
      },
      {
        label: "NHS England Specialist Pharmacy Service, Managing temperature excursions (last updated 9 July 2024)",
        url: "https://sps.nhs.uk/?p=84468",
      },
    ],
  },
]
