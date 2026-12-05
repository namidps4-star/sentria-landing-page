"use client"

import { useEffect } from "react"
import { PORT_BLOCKS } from "@/content/port-blocks"
import { useSiteCurrency } from "./site-currency"
import { scaled } from "./wc-feature-card"
import { money } from "./wc-format"
import "./wc-cards.css"
import "./wholesale-features.css"
import "./pharmacy-cards.css"

/* The port feature blocks: each one has its text on one side and its own card on the other.
   Blocks that are not live say so in their note. No demo button here: the header and the footer carry it. */
export function PortFeatures({ lang }: { lang: "en" | "fr" }) {
  const currency = useSiteCurrency()

  useEffect(() => {
    const figs = document.querySelectorAll<HTMLElement>(".wsf-fig")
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

  return (
    <section className="wsf" aria-label={lang === "en" ? "Port features" : "Fonctions pour le port"}>
      {PORT_BLOCKS.map((b) => {
        const c = b.card[lang]
        return (
          <article key={b.key} className="wsf-item">
            <div className="wrap wsf-grid">
              <div className="wsf-text">
                <div className="wsf-kicker">{b.kicker[lang]}</div>
                <h2 className="wsf-h">
                  {b.h2[lang][0]}
                  <br />
                  {b.h2[lang][1]}
                </h2>
                <p className="wsf-lead">{b.lead[lang]}</p>
                {b.note[lang] ? <p className="wsf-note">{b.note[lang]}</p> : null}
              </div>
              <figure className="wsf-fig" aria-label={b.alt[lang]}>
                <div className="wc-card">
                  <div className="wc-kicker">{c.kicker}</div>
                  <div className="wc-title">{c.title}</div>
                  <div className="wc-sub">{c.sub}</div>
                  <table className="wc-table">
                    <thead>
                      <tr>
                        <th>{c.head[0]}</th>
                        <th className="wc-hide-sm">{c.head[1]}</th>
                        <th className="r">{c.head[2]}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {c.rows.map((r, k) => (
                        <tr key={r.cells[0]} style={{ animationDelay: `${0.3 + k * 0.12}s` }}>
                          <td>{r.cells[0]}</td>
                          <td className="wc-hide-sm ph-mono">{r.cells[1]}</td>
                          <td className="r">
                            <span className={`wc-status ph-${r.tone}`}>
                              {r.usd !== undefined ? money(scaled(r.usd, currency), currency, lang) : r.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <div className="wc-tiles three">
                    <div className="wc-tile"><b>{c.tiles[0][0]}</b><small>{c.tiles[0][1]}</small></div>
                    <div className="wc-tile"><b>{c.tiles[1][0]}</b><small>{c.tiles[1][1]}</small></div>
                    <div className="wc-tile on"><b>{c.action[0]}</b><small>{c.action[1]}</small></div>
                  </div>
                </div>
              </figure>
            </div>
          </article>
        )
      })}
    </section>
  )
}
