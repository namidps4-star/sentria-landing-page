import { STOCK_CHECK as S } from "@/content/stock-check"
import type { SiteCurrency } from "@/content/prices"
import { exMoney } from "./wc-format"

/* Phantom stock: the products whose recorded stock does not agree with their own sales and
   deliveries, ranked by the value of the gap. The rows, the chips and the note come from
   content/stock-check.ts, the same source the homepage section reads. */
export function WcPhantomCard({ lang, currency }: { lang: "en" | "fr"; currency: SiteCurrency }) {
  const c = S.list
  const head = lang === "en"
    ? ["Product", "Gap", "Value"]
    : ["Produit", "Écart", "Valeur"]
  return (
    <div className="wc-card">
      <div className="wc-kicker">{c.label[lang]}</div>
      <div className="wc-title">{c.title[lang]}</div>
      <div className="wc-sub">{c.sub[lang]}</div>
      <table className="wc-table">
        <thead>
          <tr>
            <th>{head[0]}</th>
            <th className="wc-hide-sm">{head[1]}</th>
            <th className="r">{head[2]}</th>
          </tr>
        </thead>
        <tbody>
          {c.rows.map((r, k) => (
            <tr key={r.key} style={{ animationDelay: `${0.3 + k * 0.12}s` }}>
              <td>{r.name[lang]}</td>
              <td className="wc-hide-sm">{r.units[lang]}</td>
              <td className="r">{exMoney(r.usd, currency, lang)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="wc-tiles three">
        {c.chips.slice(0, 2).map((t) => (
          <div key={t.t.en} className="wc-tile">
            <b>{t.usd !== undefined ? exMoney(t.usd, currency, lang) : t.n}</b>
            <small>{t.t[lang]}</small>
          </div>
        ))}
        <div className="wc-tile on">
          <b>{c.action[lang]}</b>
        </div>
      </div>
      <p className="wc-foot">{S.note[lang]}</p>
    </div>
  )
}
