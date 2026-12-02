import { C } from "@/content/en"
import { FR } from "@/content/fr"
import { SEO } from "@/content/seo"
import { FALLBACK_CURRENCY, SITE_PRICES, formatPrice } from "@/content/prices"

/* The structured data of the home page, one block per language: the application with its price list and the
   questions of the visible FAQ. Both read the data the page shows (SITE_PRICES, C.faq), so they cannot drift
   from it. A crawler reads the server HTML, which has no visitor country yet, so the money is in the fallback
   currency, exactly like the visible answer in that HTML. The organization and the site are in the shared shell. */
const SITE = "https://sentriahq.dev"

export function HomeStructuredData({ lang }: { lang: "en" | "fr" }) {
  const [pro, business] = SITE_PRICES[FALLBACK_CURRENCY]
  const answer = (a: string) =>
    (lang === "fr" ? (FR[a] ?? a) : a)
      .replace("{pro}", formatPrice(pro, FALLBACK_CURRENCY, lang))
      .replace("{business}", formatPrice(business, FALLBACK_CURRENCY, lang))
  const text = (s: string) => (lang === "fr" ? (FR[s] ?? s) : s)
  const offer = (name: string, price: number) => ({
    "@type": "Offer",
    name,
    price,
    priceCurrency: FALLBACK_CURRENCY,
    priceSpecification: { "@type": "UnitPriceSpecification", price, priceCurrency: FALLBACK_CURRENCY, billingDuration: "P1M", unitCode: "MON" },
  })
  const page = `${SITE}/${lang}`
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "@id": `${page}#app`,
        name: "SentrIA",
        url: page,
        description: SEO[lang].description,
        inLanguage: lang,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        publisher: { "@id": `${SITE}/#org` },
        offers: [
          offer(lang === "fr" ? "Découverte" : "Discovery", 0),
          offer("Pro", pro),
          offer("Business", business),
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${page}#faq`,
        url: page,
        inLanguage: lang,
        mainEntity: C.faq.items.map((it) => ({
          "@type": "Question",
          name: text(it.q),
          acceptedAnswer: { "@type": "Answer", text: answer(it.a) },
        })),
      },
    ],
  }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }} />
}
