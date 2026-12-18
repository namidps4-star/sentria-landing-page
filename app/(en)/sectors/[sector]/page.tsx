import { notFound } from "next/navigation"
import { AfricaHero } from "@/components/africa-hero"
import { PharmacyFeatures } from "@/components/pharmacy-features"
import { ActivityRing } from "@/components/activity-ring"
import type { Metadata } from "next"
import { SectorHubPage, SectorHeroes, sectorText, type HubSectorKey } from "@/components/sector-hub-page"
import { HEALTH_SECTOR, HEALTH_PHOTO } from "@/content/health-sector"
import { HEALTH_HUB_CARDS } from "@/content/health-hub-cards"
import { sectorAlternates, sectorFromSlug } from "@/content/sector-urls"
import { share } from "@/content/share"
import { seoDescription } from "@/content/seo-pages"

type Params = Promise<{ sector: string }>

const TEXT = { carousel: "carousel", label: "Healthcare activities", prev: "Previous activity", next: "Next activity", more: "Read more →", view: "View", open: "Open", hint: "Scroll or drag" }

/* The other sectors: their activities and their heroes. */
const HUB_SLUGS: Record<string, HubSectorKey> = {
  industry: "industry",
  agriculture: "agriculture",
  transportation: "transportation",
  logistics: "logistics",
  energy: "energy",
  retail: "retail",
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { sector } = await params
  const key = sectorFromSlug("en", sector)
  if (!key) return {}
  const t = HUB_SLUGS[sector] ? sectorText(HUB_SLUGS[sector], "en") : { title: HEALTH_SECTOR.en.title, desc: HEALTH_SECTOR.en.lead }
  return { ...share(`${t.title} | SentrIA`, seoDescription(t.desc, "en"), "en"), alternates: sectorAlternates("en", key) }
}

export function generateStaticParams() {
  return [{ sector: HEALTH_SECTOR.en.slug }, ...Object.keys(HUB_SLUGS).map((sector) => ({ sector }))]
}

export default async function Page({ params }: { params: Params }) {
  const { sector } = await params
  if (HUB_SLUGS[sector]) return <SectorHubPage sector={HUB_SLUGS[sector]} lang="en" />
  if (sector !== HEALTH_SECTOR.en.slug) notFound()
  const t = HEALTH_SECTOR.en
  return (
    <AfricaHero
      copy={t.hero}
      id="health"
      photo={HEALTH_PHOTO}
      extra={
        <>
        <section className="afr-acts" id="activities" aria-labelledby="health-acts">
          <h2 id="health-acts">{t.choose}</h2>
          <ActivityRing lang="en" base="" cards={HEALTH_HUB_CARDS} text={TEXT} />
        </section>
        <SectorHeroes hero="health" lang="en" />
        <PharmacyFeatures lang="en" only="phantom" />
        </>
      }
    />
  )
}
