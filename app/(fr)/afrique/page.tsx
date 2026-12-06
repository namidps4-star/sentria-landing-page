import type { Metadata } from "next"
import { AFRIQUE_FR, AfricaHero } from "@/components/africa-hero"

const TITLE = "Logiciel de stock pour pharmacies d'Afrique | SentrIA"
const DESC = "SentrIA calcule les jours de stock de votre pharmacie d'après vos comptages et ventes, avec alertes de péremption et avis avant tout retard de livraison."

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: "/afrique", languages: { en: "/africa", fr: "/afrique", "x-default": "/africa" } },
  openGraph: {
    type: "website",
    url: "https://sentriahq.dev/afrique",
    siteName: "SentrIA",
    locale: "fr_FR",
    alternateLocale: ["en_US"],
    title: TITLE,
    description: DESC,
    images: ["/opengraph-image.png"],
  },
}

export default function Page() {
  return <AfricaHero copy={AFRIQUE_FR} id="afq" activities="fr" />
}
