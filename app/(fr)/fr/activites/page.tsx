import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/sections"
import { ActivityRing } from "@/components/activity-ring"
import { Motion } from "@/components/motion"
import "@/components/health-sector.css"
import { GLOBAL_HUB_CARDS } from "@/content/global-hub-cards"

export const metadata: Metadata = {
  title: "Trouvez votre activité | SentrIA",
  description: "Choisissez l'activité qui correspond à votre entreprise et découvrez comment SentrIA la suit.",
  alternates: { canonical: "/fr/activites", languages: { en: "/activities", fr: "/fr/activites" } },
  openGraph: { title: "Trouvez votre activité | SentrIA", description: "Choisissez l'activité qui correspond à votre entreprise et découvrez comment SentrIA la suit.", type: "website", images: ["/opengraph-image.png"] },
  twitter: { card: "summary_large_image", title: "Trouvez votre activité | SentrIA", description: "Choisissez l'activité qui correspond à votre entreprise et découvrez comment SentrIA la suit." },
}

export default function Page() {
  return (
    <>
      <Header />
      <main id="main" className="hs">
        <h1 className="hs-h" data-rv="rise">Trouvez votre activité</h1>
        <p className="hs-lead" data-rv="rise" style={{ "--i": 1 } as React.CSSProperties}>Choisissez l&apos;activité qui correspond à votre entreprise et découvrez comment SentrIA la suit.</p>
        <ActivityRing
          lang="fr"
          base=""
          cards={GLOBAL_HUB_CARDS}
          text={{ carousel: "carrousel", label: "Activités", prev: "Activité précédente", next: "Activité suivante", more: "Lire la suite →", view: "Voir", open: "Ouvrir", hint: "Faites défiler ou glissez" }}
        />
      </main>
      <Motion />
      <Footer />
    </>
  )
}
