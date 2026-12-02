import type { Metadata } from "next"
import { LegalPage } from "@/components/legal-page"
import { LEGAL_TITLES } from "@/content/legal"
import { LEGAL_DESCRIPTION } from "@/content/seo-pages"

export const metadata: Metadata = {
  title: `${LEGAL_TITLES.terms[1]} | SentrIA`,
  description: LEGAL_DESCRIPTION.terms.en,
  alternates: { canonical: "/terms", languages: { en: "/terms", fr: "/fr/terms" } },
  robots: { index: true, follow: true },
}

export default function Page() {
  return <LegalPage doc="terms" />
}
