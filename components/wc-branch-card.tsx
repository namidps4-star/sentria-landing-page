import { BRANCH_CARD, BRANCH_MONEY } from "@/content/pharmacy-blocks"
import type { SiteCurrency } from "@/content/prices"
import { money } from "./wc-format"

/* Between branches: the branch that will not sell a lot before it expires, the one that sells it, and the transfer. */
export function WcBranchCard({ lang, currency = "USD" }: { lang: "en" | "fr"; currency?: SiteCurrency }) {
  const c = BRANCH_CARD[lang]
  return (
    <div className="wc-card">
      <div className="wc-kicker">{c.kicker}</div>
      <div className="wc-title">{c.title}</div>
      <div className="wc-sub wc-spaced">{c.sub}</div>
      <div className="ph-br">
        <div className="ph-br-site">
          <small>{c.from.name}</small>
          <b>{c.from.stock}</b>
          <span>{c.from.sales}</span>
          <em className="ph-br-bad">{c.from.verdict}</em>
        </div>
        <div className="ph-br-move" aria-hidden="true">
          <span>{c.send}</span>
          <svg viewBox="0 0 64 16" width="64" height="16">
            <path d="M2 8h56M50 2l8 6-8 6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <div className="ph-br-site to">
          <small>{c.to.name}</small>
          <b>{c.to.stock}</b>
          <span>{c.to.sales}</span>
          <em>{c.to.verdict}</em>
        </div>
      </div>
      <p className="ph-br-send-sm">{c.send} →</p>
      <div className="wc-tiles three">
        <div className="wc-tile"><b>{c.tiles[0][0]}</b><small>{c.tiles[0][1]}</small></div>
        <div className="wc-tile"><b>{money(BRANCH_MONEY[currency], currency, lang)}</b><small>{c.tiles[1][1]}</small></div>
        <div className="wc-tile on"><b>{c.action[0]}</b><small>{c.action[1]}</small></div>
      </div>
      <p className="wc-foot">{c.foot}</p>
    </div>
  )
}
