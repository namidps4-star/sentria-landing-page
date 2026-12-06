import type { Metadata } from "next"
import { LegalPage } from "@/components/legal-page"
import { LEGAL_DESCRIPTION } from "@/content/seo-pages"

export const metadata: Metadata = {
  title: "Conditions d'utilisation | SentrIA",
  description: LEGAL_DESCRIPTION.terms.fr,
  alternates: { canonical: "/fr/terms", languages: { en: "/terms", fr: "/fr/terms" } },
  robots: { index: true, follow: true },
  openGraph: { title: "Conditions d'utilisation | SentrIA", description: LEGAL_DESCRIPTION.terms.fr, type: "website", images: ["/opengraph-image.png"] },
  twitter: { card: "summary_large_image", title: "Conditions d'utilisation | SentrIA", description: LEGAL_DESCRIPTION.terms.fr },
}

export default function Page() {
  return <LegalPage doc="terms" />
}
