"use client"

import { useEffect, type ReactNode } from "react"
import { SLOW_STOCK_COPY } from "@/content/pharmacy-features"
import { PHARMACY_BLOCKS, type Block } from "@/content/pharmacy-blocks"
import { WcPhantomCard } from "./wc-phantom-card"
import { useSiteCurrency } from "./site-currency"
import { WcSlowStockCard } from "./wc-slow-stock-card"
import { WcReceivingCard } from "./wc-receiving-card"
import { WcSupplierCard } from "./wc-supplier-card"
import { PhBranchMap } from "./ph-branch-map"
import "./wc-cards.css"
import "./wholesale-features.css"
import { BookDemoButton } from "./book-demo-button"
import "./pharmacy-cards.css"

/* The pharmacy feature blocks: slow stock, the delivery check, supplier delivery times and transfers between branches.
   Same layout as the wholesaler blocks; each card moves in when it is seen.
   `only` renders a single block, for a page that wants one of them on its own. */
export function PharmacyFeatures({ lang, only }: { lang: "en" | "fr"; only?: Block["key"] }) {
  const currency = useSiteCurrency()
  const c = SLOW_STOCK_COPY[lang]
  const cta = lang === "en" ? "Book a demo →" : "Demander une démo →"
  const href = lang === "en" ? "/en#demo" : "/fr#demo"

  useEffect(() => {
    const figs = document.querySelectorAll<HTMLElement>(".wsf-fig, .afr-mh--bare")
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.setAttribute("data-in", "")
            io.unobserve(e.target)
          }
        }),
      { threshold: 0.2 },
    )
    figs.forEach((f) => io.observe(f))
    return () => io.disconnect()
  }, [])

  const cards: Record<string, ReactNode> = {
    phantom: <WcPhantomCard lang={lang} currency={currency} />,
    receiving: <WcReceivingCard lang={lang} />,
    suppliers: <WcSupplierCard lang={lang} />,
    branches: <PhBranchMap lang={lang} />,
  }

  return (
    <section className="wsf" aria-label={lang === "en" ? "Pharmacy features" : "Fonctions pour les pharmacies"}>
      {!only && (
      <article className="wsf-item">
        <div className="wrap wsf-grid">
          <div className="wsf-text">
            <div className="wsf-kicker">{c.kicker}</div>
            <h2 className="wsf-h">
              {c.h2[0]}
              <br />
              {c.h2[1]}
            </h2>
            <p className="wsf-lead">{c.lead}</p>
            <p className="wsf-note">{c.note}</p>
            <BookDemoButton href={href} label={cta.replace(/\s*→$/, "")} />
          </div>
          <figure className="wsf-fig">
            <WcSlowStockCard lang={lang} currency={currency} />
          </figure>
        </div>
      </article>
      )}
      {PHARMACY_BLOCKS.filter((f) => !only || f.key === only).map((f) => (
        <article key={f.key} className="wsf-item">
          <div className="wrap wsf-grid">
            <div className="wsf-text">
              <div className="wsf-kicker">{f.kicker[lang]}</div>
              <h2 className="wsf-h">
                {f.h2[lang][0]}
                <br />
                {f.h2[lang][1]}
              </h2>
              <p className="wsf-lead">{f.lead[lang]}</p>
              <p className="wsf-note">{f.note[lang]}</p>
              <BookDemoButton href={href} label={cta.replace(/\s*→$/, "")} />
            </div>
            <figure className="wsf-fig" aria-label={f.alt[lang]}>
              {cards[f.key]}
            </figure>
          </div>
        </article>
      ))}
    </section>
  )
}
