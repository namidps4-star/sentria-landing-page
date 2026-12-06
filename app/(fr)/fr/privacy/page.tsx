import type { Metadata } from "next"
import { LegalPage } from "@/components/legal-page"
import { LEGAL_DESCRIPTION } from "@/content/seo-pages"

export const metadata: Metadata = {
  title: "Confidentialité | SentrIA",
  description: LEGAL_DESCRIPTION.privacy.fr,
  alternates: { canonical: "/fr/privacy", languages: { en: "/privacy", fr: "/fr/privacy" } },
  robots: { index: true, follow: true },
  openGraph: { title: "Confidentialité | SentrIA", description: LEGAL_DESCRIPTION.privacy.fr, type: "website", images: ["/opengraph-image.png"] },
  twitter: { card: "summary_large_image", title: "Confidentialité | SentrIA", description: LEGAL_DESCRIPTION.privacy.fr },
}

export default function Page() {
  return <LegalPage doc="privacy" />
}
