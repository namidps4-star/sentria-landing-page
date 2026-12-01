import { BRANCH_MAP } from "@/content/pharmacy-blocks"
import { NetworkMap } from "./africa-network-map"

/* The branch transfer drawn on the wholesaler page's city map: 35 boxes leave the branch where they would
   expire and fill the branch that sells them. The wrapper carries afr-mh so the map plays on data-in. */
export function PhBranchMap({ lang }: { lang: "en" | "fr" }) {
  const t = BRANCH_MAP[lang]
  return (
    <div className="afr-mh afr-mh--bare" data-rv="fade">
      <NetworkMap
        lang={lang}
        scene={{
          alt: t.alt,
          move: t.move,
          from: { gauge: 25 / 60, wide: true, ...t.from, dots: "from", icon: "cross", n: 35, keep: 0, boxW: 174 },
          to: { gauge: 1, ...t.to, dots: "to", icon: "gear", n: 35 },
        }}
      />
    </div>
  )
}
