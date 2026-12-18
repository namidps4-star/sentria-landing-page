import { notFound } from "next/navigation"
import { AfricaHero } from "@/components/africa-hero"
import { PharmacyFeatures } from "@/components/pharmacy-features"
import { ActivityRing } from "@/components/activity-ring"
import { SectorHubPage, SectorHeroes, sectorText, type HubSectorKey } from "@/components/sector-hub-page"
import { HEALTH_SECTOR, HEALTH_PHOTO } from "@/content/health-sector"
import { HEALTH_HUB_CARDS } from "@/content/health-hub-cards"
import { sectorAlternates, sectorFromSlug } from "@/content/sector-urls"
import { share } from "@/content/share"
import { seoDescription } from "@/content/seo-pages"
import type { Metadata } from "next"

type Params = Promise<{ sector: string }>

const TEXT = { carousel: "carrousel", label: "Activités santé", prev: "Activité précédente", next: "Activité suivante", more: "Lire la suite →", view: "Voir", open: "Ouvrir", hint: "Faites défiler ou glissez" }

/* The other sectors, under their French addresses. */
const HUB_SLUGS: Record<string, HubSectorKey> = {
  industrie: "industry",
  agriculture: "agriculture",
  transport: "transportation",
  logistique: "logistics",
  energie: "energy",
  commerce: "retail",
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { sector } = await params
  const key = sectorFromSlug("fr", sector)
  if (!key) return {}
  const t = HUB_SLUGS[sector] ? sectorText(HUB_SLUGS[sector], "fr") : { title: HEALTH_SECTOR.fr.title, desc: HEALTH_SECTOR.fr.lead }
  const title = key === "agriculture" ? "Agriculture : suivi des stocks et des récoltes" : t.title
  return { ...share(`${title} | SentrIA`, seoDescription(t.desc, "fr")), alternates: sectorAlternates("fr", key) }
}

export function generateStaticParams() {
  return [{ sector: HEALTH_SECTOR.fr.slug }, ...Object.keys(HUB_SLUGS).map((sector) => ({ sector }))]
}

export default async function Page({ params }: { params: Params }) {
  const { sector } = await params
  if (HUB_SLUGS[sector]) return <SectorHubPage sector={HUB_SLUGS[sector]} lang="fr" />
  if (sector !== HEALTH_SECTOR.fr.slug) notFound()
  const t = HEALTH_SECTOR.fr
  return (
    <AfricaHero
      copy={t.hero}
      id="health"
      photo={HEALTH_PHOTO}
      extra={
        <>
        <section className="afr-acts" id="activities" aria-labelledby="health-acts">
          <h2 id="health-acts">{t.choose}</h2>
          <ActivityRing lang="fr" base="" cards={HEALTH_HUB_CARDS} text={TEXT} />
        </section>
        <SectorHeroes hero="health" lang="fr" />
        <PharmacyFeatures lang="fr" only="phantom" />
        </>
      }
    />
  )
}
