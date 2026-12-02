import type { Metadata } from "next"
import { LegalPage } from "@/components/legal-page"
import { LEGAL_TITLES } from "@/content/legal"
import { LEGAL_DESCRIPTION } from "@/content/seo-pages"

export const metadata: Metadata = {
  title: `${LEGAL_TITLES.privacy[1]} | SentrIA`,
  description: LEGAL_DESCRIPTION.privacy.en,
  alternates: { canonical: "/privacy", languages: { en: "/privacy", fr: "/fr/privacy" } },
  robots: { index: true, follow: true },
}

export default function Page() {
  return <LegalPage doc="privacy" />
}
