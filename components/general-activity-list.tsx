import { ActivityRing } from "./activity-ring"
import { cardsFor, type HubSector } from "@/content/africa-sector-catalog"
import { sectorText, type HubSectorKey } from "./sector-hub-page"
import "./sector-page.css"

/* The sector's activities under the hero of a general activity page. Names, lines and links come from the
   sector catalog, so the list says only what the sector page already says. */
const HUB: Partial<Record<string, { key: HubSectorKey; hub: HubSector }>> = {
  retail: { key: "retail", hub: "distribution" },
  logistics: { key: "logistics", hub: "logistics" },
  energy: { key: "energy", hub: "energy" },
  transportation: { key: "transportation", hub: "transportation" },
  industry: { key: "industry", hub: "industry" },
}

export function hasActivityList(activityKey: string) {
  return Boolean(HUB[activityKey])
}

export function GeneralActivityList({ activityKey, lang }: { activityKey: string; lang: "en" | "fr" }) {
  const h = HUB[activityKey]
  if (!h) return null
  const en = lang === "en"
  const t = sectorText(h.key, lang)
  const text = en
    ? { carousel: "carousel", label: `${t.title} activities`, prev: "Previous activity", next: "Next activity", more: "Read more →", view: "View", open: "Open", hint: "Scroll or drag" }
    : { carousel: "carrousel", label: `Activités : ${t.title}`, prev: "Activité précédente", next: "Activité suivante", more: "Lire la suite →", view: "Voir", open: "Ouvrir", hint: "Faites défiler ou glissez" }
  return (
    <section className="sp-acts" id="activities" aria-labelledby="ga-acts-h">
      <h2 id="ga-acts-h">{en ? `${t.title} activities` : `Activités : ${t.title}`}</h2>
      <p className="sp-lead">{t.desc}</p>
      <ActivityRing lang={lang} base="" cards={cardsFor(h.hub, true)} text={text} />
    </section>
  )
}
