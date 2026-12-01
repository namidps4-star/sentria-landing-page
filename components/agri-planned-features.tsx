"use client"

import { useEffect, useRef, type CSSProperties } from "react"
import { AGRI_PLANNED as C, agriTopic, type AgriItem } from "@/content/agri-planned"
import { NetworkMap, type MapScene } from "./africa-network-map"
import "./wholesale-features.css"
import "./pharmacy-cards.css"
import "./agri-planned.css"

type Lang = "en" | "fr"

const PHOTO: Record<AgriItem["key"], string> = {
  maize: "/agri/maize.webp",
  beans: "/agri/beans.webp",
  rice: "/agri/rice.webp",
  seeds: "/agri/seeds.webp",
  sacks: "/agri/sacks.webp",
}

const v = (o: Record<string, string | number>) => o as CSSProperties

/* Shelf life: five stock items stand on a shelf board in perspective. */
function Shelf({ lang }: { lang: Lang }) {
  const s = C.shelf
  return (
    <div className="agp-shelf">
      <div className="agp-scene">
        <div className="agp-row">
          {s.items.map((it, i) => (
            <div key={it.key} className={`agp-box agp-${it.state}`} style={v({ "--i": i, "--img": `url(${PHOTO[it.key]})` })}>
              <div className="agp-face">
                <img src={PHOTO[it.key]} alt="" width={500} height={750} loading="lazy" decoding="async" />
                <div className="agp-label">
                  {it.name[lang]}
                  <small>{s.states[it.state][lang]}</small>
                </div>
              </div>
              <div className="agp-side" />
              <div className="agp-top" />
            </div>
          ))}
        </div>
        <div className="agp-board" />
        <div className="agp-lip" />
      </div>
      <p className="agp-note">
        {s.note[lang]} {s.credit}
      </p>
    </div>
  )
}

/* Seasonal stock: a year ring with a wheat ear across it, and what to do for each product. */
function Season({ lang }: { lang: Lang }) {
  const s = C.season
  const arcs: [number, number, string][] = [
    [4, 150, "#d6ff3f"],
    [158, 118, "#ffd84d"],
    [280, 74, "#8a8d7c"],
  ]
  return (
    <div className="agp-season">
      <div className="agp-season-top">
        <div className="agp-big">
          <b>
            {s.big[lang][0]}
            <br />
            {s.big[lang][1]}
          </b>
          <p>{s.sub[lang]}</p>
        </div>
        <div className="agp-ring">
          <svg viewBox="-10 -10 320 320" aria-hidden="true">
            {arcs.map(([start, len, color]) => {
              const seg = (len / 360) * 100
              return <circle key={start} cx="150" cy="150" r="118" fill="none" stroke={color} strokeWidth="18" pathLength={100} strokeDasharray={`${seg} 100`} transform={`rotate(${start - 90} 150 150)`} style={v({ "--seg": seg })} />
            })}
          </svg>
          <img className="agp-ear" src="/agri/ear.webp" alt="" width={189} height={676} loading="lazy" decoding="async" />
        </div>
      </div>
      <div className="agp-cells">
        {s.cells.map((c, i) => (
          <div key={c.name.en} className={`agp-cell agp-w-${c.window}`} style={v({ "--i": i })}>
            <div>
              <i />
              {s.windows[c.window][lang]}
            </div>
            <small>{c.name[lang]}</small>
          </div>
        ))}
      </div>
      <p className="agp-note">
        {s.note[lang]} {s.credit}
      </p>
    </div>
  )
}

/* A jar that empties: the fill rises from the bottom when the card comes into view. */
function Jar({ fill, tone, small = false, i = 0 }: { fill: number; tone: "good" | "warn" | "bad"; small?: boolean; i?: number }) {
  const h = Math.max(fill * 22, 0.1)
  return (
    <svg className={`agp-jar agp-t-${tone}`} width={small ? 20 : 26} height={small ? 25 : 32} viewBox="0 0 26 32" aria-hidden="true">
      <rect x="2" y="3" width="22" height="27" rx="6" fill="none" strokeWidth="2" className="agp-jar-edge" />
      <rect className="agp-jar-fill" x="4.5" y={5 + (1 - fill) * 22} width="17" height={h} rx="3" style={v({ "--i": i })} />
    </svg>
  )
}

/* Demand forecast: the day stock runs out, then a row for each product. */
function Demand({ lang }: { lang: Lang }) {
  const d = C.demand
  return (
    <div className="agp-demand" style={v({ "--sky": "url(/agri/sky.webp)" })}>
      <div className="agp-d-head">
        <div className="agp-d-big">{d.big[lang]}</div>
        <div className="agp-d-title">{d.head[lang]}</div>
        <div className="agp-d-sub">
          {d.now[lang]} &nbsp; {d.out[lang]}
        </div>
      </div>
      <div className="agp-glass agp-up" style={v({ "--i": 0 })}>
        <p className="agp-d-sentence">{d.sentence[lang]}</p>
        <div className="agp-d-days">
          {d.days.map((x, i) => (
            <div key={x.day.en}>
              <b>{x.day[lang]}</b>
              <Jar fill={x.fill} tone={x.tone} i={i} />
              <span className={`agp-t-${x.tone}`}>{x.state[lang]}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="agp-glass agp-up" style={v({ "--i": 1 })}>
        <div className="agp-d-list">{d.listHead[lang]}</div>
        {d.rows.map((r, i) => (
          <div key={r.key} className="agp-d-row">
            <div className="agp-d-name">
              <img src={PHOTO[r.key]} alt="" width={26} height={26} loading="lazy" decoding="async" />
              {r.name[lang]}
            </div>
            <Jar fill={r.fill} tone={r.tone} small i={i} />
            <span className="agp-d-now">{d.nowLabel[lang]}</span>
            <div className="agp-bar" aria-hidden="true">
              <i className={`agp-t-${r.tone}`} style={v({ "--w": `${r.width}%`, "--i": i })} />
            </div>
            <span className="agp-d-to">{r.to[lang]}</span>
          </div>
        ))}
      </div>
      <p className="agp-note">
        {d.note[lang]} {d.credit}
      </p>
    </div>
  )
}

/* Depot transfers: the same city map as the pharmacy branch transfer, worded for two depots. */
function Depot({ lang }: { lang: Lang }) {
  const t = C.depot.map[lang]
  const scene: MapScene = {
    alt: t.alt,
    move: t.move,
    from: { gauge: 0.45, wide: true, ...t.from, dots: "from", icon: "cross", n: 24, keep: 6, boxW: 174 },
    to: { gauge: 1, ...t.to, dots: "to", icon: "gear", n: 18 },
  }
  return (
    <div className="agp-depot">
      <div className="afr-mh afr-mh--bare" data-rv="fade">
        <NetworkMap lang={lang} scene={scene} />
      </div>
      <p className="agp-note">{C.depot.note[lang]}</p>
    </div>
  )
}

export function AgriPlannedFeatures({ lang, topic }: { lang: Lang; topic?: string }) {
  const root = useRef<HTMLElement>(null)

  /* A block's motion starts when it comes into view, not when the page loads. */
  useEffect(() => {
    const els = root.current?.querySelectorAll<HTMLElement>(".agp-fig, .afr-mh--bare")
    if (!els) return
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
    els.forEach((f) => io.observe(f))
    return () => io.disconnect()
  }, [])

  const blocks: { key: string; title: string; lead: string; fig: React.ReactNode; label: string }[] = [
    { key: "shelf", title: C.shelf.title[lang], lead: C.shelf.lead[lang], fig: <Shelf lang={lang} />, label: C.shelf.title[lang] },
    { key: "season", title: C.season.title[lang], lead: C.season.lead[lang], fig: <Season lang={lang} />, label: C.season.title[lang] },
    { key: "demand", title: C.demand.title[lang], lead: C.demand.lead[lang], fig: <Demand lang={lang} />, label: C.demand.title[lang] },
    { key: "depot", title: C.depot.title[lang], lead: C.depot.lead[lang], fig: <Depot lang={lang} />, label: C.depot.title[lang] },
  ]

  return (
    <section ref={root} className="wsf agp" aria-label={C.aria[lang]}>
      {blocks.map((b) => (
        <article key={b.key} className="wsf-item">
          <div className="wrap wsf-grid">
            <div className="wsf-text">
              <div className="wsf-kicker">{agriTopic(topic, lang)}</div>
              <h2 className="wsf-h">{b.title}</h2>
              <p className="wsf-lead">{b.lead}</p>
            </div>
            <figure className={`agp-fig agp-fig-${b.key}`} aria-label={b.label}>
              {b.fig}
            </figure>
          </div>
        </article>
      ))}
    </section>
  )
}
