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
  return [...GENERAL_ACTIVITIES.map((a) => ({ activity: a.en })), ...PLACEHOLDER_ACTIVITIES.map((a) => ({ activity: a.en }))]
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { activity } = await params
  const a = generalBySlug("en", activity)
  if (!a) return {}
  const alternates = { canonical: `/activities/${a.en}`, languages: { en: `/activities/${a.en}`, fr: `/fr/activites/${a.fr}` } }
  return { ...share(`${ACTIVITY_TITLE[a.key]?.en ?? headline(a.copy.en.h1)}${SEO_SUFFIX}`, ACTIVITY_DESCRIPTION[a.key]?.en ?? a.copy.en.lead, "en"), alternates }
}

export default async function Page({ params }: { params: Params }) {
  const { activity } = await params
  const ph = PLACEHOLDER_ACTIVITIES.find((x) => x.en === activity)
  if (ph) return <ActivityPlaceholder name={ph.name.en} lang="en" />
  const a = generalBySlug("en", activity)
  if (!a) notFound()
  return (
    <>
      <AfricaHero video copy={a.copy.en} id={a.key} photo={a.photo} extra={hasActivityList(a.key) ? <GeneralActivityList activityKey={a.key} lang="en" /> : <AfricaCapabilities slug={a.key} lang="en" beforeFaq={a.key === "grossiste-pharma" ? <WholesaleFeatures lang="en" /> : a.key === "pharmacie" ? <PharmacyFeatures lang="en" /> : isAgriActivity(a.key) ? <AgriPlannedFeatures lang="en" topic={a.key} /> : undefined} />} />
    </>
  )
}
