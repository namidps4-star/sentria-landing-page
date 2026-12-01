/* Each sector page's address in both languages: /sectors/<en> and /fr/secteurs/<fr>.
   The sector pages, their metadata and the sitemap all read this list. */
export const SECTOR_SLUGS = {
  healthcare: { en: "healthcare", fr: "sante" },
  industry: { en: "industry", fr: "industrie" },
  agriculture: { en: "agriculture", fr: "agriculture" },
  transportation: { en: "transportation", fr: "transport" },
  logistics: { en: "logistics", fr: "logistique" },
  energy: { en: "energy", fr: "energie" },
  retail: { en: "retail", fr: "commerce" },
} as const

export type SectorKey = keyof typeof SECTOR_SLUGS

export function sectorPath(lang: "en" | "fr", key: SectorKey) {
  return lang === "en" ? `/sectors/${SECTOR_SLUGS[key].en}` : `/fr/secteurs/${SECTOR_SLUGS[key].fr}`
}

export function sectorFromSlug(lang: "en" | "fr", slug: string): SectorKey | undefined {
  return (Object.keys(SECTOR_SLUGS) as SectorKey[]).find((k) => SECTOR_SLUGS[k][lang] === slug)
}

/* The page's own address as canonical, and its pair in the other language. */
export function sectorAlternates(lang: "en" | "fr", key: SectorKey) {
  return { canonical: sectorPath(lang, key), languages: { en: sectorPath("en", key), fr: sectorPath("fr", key) } }
}
