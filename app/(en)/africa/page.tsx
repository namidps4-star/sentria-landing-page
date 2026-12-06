import type { Metadata } from "next"
import { AfricaHero } from "@/components/africa-hero"

export const metadata: Metadata = {
  title: "Pharmacy stock software for African pharmacies | SentrIA",
  description: "SentrIA works out the days of stock left in your pharmacy from your counts and sales, with expiry alerts and a warning before a delivery is late.",
  alternates: { canonical: "/africa", languages: { en: "/africa", fr: "/afrique", "x-default": "/africa" } },
  openGraph: {
    type: "website",
    url: "https://sentriahq.dev/africa",
    siteName: "SentrIA",
    locale: "en_US",
    title: "Pharmacy stock software for African pharmacies | SentrIA",
    description: "SentrIA works out the days of stock left in your pharmacy from your counts and sales, with expiry alerts and a warning before a delivery is late.",
    images: ["/opengraph-image.png"],
  },
}

export default function Page() {
  return <AfricaHero activities="en" photo={{ src: "/africa/hq/africa-hub.jpg" }} />
}
