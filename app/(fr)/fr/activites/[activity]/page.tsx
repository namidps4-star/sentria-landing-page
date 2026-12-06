import type { Metadata } from "next"
import { ACTIVITY_DESCRIPTION, ACTIVITY_TITLE, SEO_SUFFIX } from "@/content/seo-pages"
import { notFound } from "next/navigation"
import { AfricaHero } from "@/components/africa-hero"
import { AfricaCapabilities } from "@/components/africa-capabilities"
import { WholesaleFeatures } from "@/components/wholesale-features"
import { PharmacyFeatures } from "@/components/pharmacy-features"
import { GENERAL_ACTIVITIES, generalBySlug } from "@/content/general-activities"
import { PLACEHOLDER_ACTIVITIES } from "@/content/health-sector"
import { ActivityPlaceholder } from "@/components/activity-placeholder"
import { share, headline } from "@/content/share"
import { GeneralActivityList, hasActivityList } from "@/components/general-activity-list"
import { AgriPlannedFeatures } from "@/components/agri-planned-features"
import { isAgriActivity } from "@/content/agri-planned"

type Params = Promise<{ activity: string }>

export function generateStaticParams() {
  return [...GENERAL_ACTIVITIES.map((a) => ({ activity: a.fr })), ...PLACEHOLDER_ACTIVITIES.map((a) => ({ activity: a.fr }))]
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { activity } = await params
  const ph = PLACEHOLDER_ACTIVITIES.find((x) => x.fr === activity)
  if (ph) return share(`${ph.name.fr} | SentrIA`, "Page en préparation. Réservez une démo et nous vous présenterons cette activité.")
  const a = generalBySlug("fr", activity)
  if (!a) return {}
  const alternates = { canonical: `/fr/activites/${a.fr}`, languages: { en: `/activities/${a.en}`, fr: `/fr/activites/${a.fr}` } }
  return { ...share(`${ACTIVITY_TITLE[a.key]?.fr ?? headline(a.copy.fr.h1)}${SEO_SUFFIX}`, ACTIVITY_DESCRIPTION[a.key]?.fr ?? a.copy.fr.lead), alternates }
}

export default async function Page({ params }: { params: Params }) {
  const { activity } = await params
  const ph = PLACEHOLDER_ACTIVITIES.find((x) => x.fr === activity)
  if (ph) return <ActivityPlaceholder name={ph.name.fr} lang="fr" />
  const a = generalBySlug("fr", activity)
  if (!a) notFound()
  return (
    <>
      <AfricaHero video copy={a.copy.fr} id={a.key} photo={a.photo} extra={hasActivityList(a.key) ? <GeneralActivityList activityKey={a.key} lang="fr" /> : <AfricaCapabilities slug={a.key} lang="fr" beforeFaq={a.key === "grossiste-pharma" ? <WholesaleFeatures lang="fr" /> : a.key === "pharmacie" ? <PharmacyFeatures lang="fr" /> : isAgriActivity(a.key) ? <AgriPlannedFeatures lang="fr" topic={a.key} /> : undefined} />} />
    </>
  )
}
