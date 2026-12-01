import type { CSSProperties } from "react"
import { SUPPLIER_CARD, SUPPLIERS, SUPPLIER_SCALE_DAYS } from "@/content/pharmacy-blocks"

/* Supplier delivery times: a tick for the promised time, a bar for the real time and its worst case. */
export function WcSupplierCard({ lang }: { lang: "en" | "fr" }) {
  const c = SUPPLIER_CARD[lang]
  const pct = (d: number) => `${(d / SUPPLIER_SCALE_DAYS) * 100}%`
  return (
    <div className="wc-card">
      <div className="wc-kicker">{c.kicker}</div>
      <div className="wc-title">{c.title}</div>
      <div className="wc-sub wc-spaced">{c.sub}</div>
      <ul className="ph-sup">
        {SUPPLIERS.map((s, k) => {
          const late = s.real > s.promised + 1
          return (
            <li key={s.name.en} className={late ? "late" : ""} style={{ "--i": k } as CSSProperties}>
              <div className="ph-sup-head">
                <b>{s.name[lang]}</b>
                <span>
                  {s.promised} {c.days} → <strong>{s.real} {c.days}</strong> · {s.deliveries} {c.deliveries}
                </span>
              </div>
              <div className="ph-sup-track" aria-hidden="true">
                <i className="ph-sup-worst" style={{ width: pct(s.worst) }} />
                <i className="ph-sup-real" style={{ width: pct(s.real) }} />
                <i className="ph-sup-tick" style={{ left: pct(s.promised) }} />
              </div>
            </li>
          )
        })}
      </ul>
      <div className="wc-legend ph-sup-legend">
        <span><i className="ph-lg-tick" />{c.promised}</span>
        <span><i className="ph-lg-real" />{c.real}</span>
      </div>
      <div className="wc-tiles three">
        <div className="wc-tile"><b>{c.tiles[0][0]}</b><small>{c.tiles[0][1]}</small></div>
        <div className="wc-tile"><b>{c.tiles[1][0]}</b><small>{c.tiles[1][1]}</small></div>
        <div className="wc-tile on"><b>{c.action[0]}</b><small>{c.action[1]}</small></div>
      </div>
      <p className="wc-foot">{c.foot}</p>
    </div>
  )
}
