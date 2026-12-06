import type { Metadata } from "next"

export const OG_IMAGE = "/opengraph-image.png"

/* The title and description a link shows when it is shared: the same text for the page, Open Graph and Twitter. */
export function share(title: string, description: string, lang: "en" | "fr" = "fr"): Metadata {
  const d = description.length > 157 ? `${description.slice(0, 156).trimEnd()}…` : description
  return {
    title,
    description: d,
    openGraph: { title, description: d, type: "website", siteName: "SentrIA", locale: lang === "en" ? "en_US" : "fr_FR", images: [OG_IMAGE] },
    twitter: { card: "summary_large_image", title, description: d, images: [OG_IMAGE] },
  }
}

export const headline = (lines: string[]) => lines.join(" ").replace(/\.$/, "")
