import { STOCK_CHECK as S } from "@/content/stock-check"
import type { SiteCurrency } from "@/content/prices"
import { exMoney } from "./wc-format"
import "./wc-phantom-card.css"

/* Phantom stock. The card leads with one product worked out in full, because the gap has to be
   plain at a glance: what the file records, what the product's own sales and deliveries give, and
   the difference. The ranked list of the rest sits under it. Everything comes from
   content/stock-check.ts, the same source the homepage section reads. */
export function WcPhantomCard({ lang, currency }: { lang: "en" | "fr"; currency: SiteCurrency }) {
  const c = S.list
  const e = S.example
  const rest = c.rows.filter((r) => !r.lead).slice(0, 3)
  const head = lang === "en" ? ["Next", "Gap", "Value"] : ["Ensuite", "Écart", "Valeur"]
  return (
    <div className="wc-card">
      <div className="wc-kicker">{c.label[lang]}</div>
      <div className="wc-title">{c.title[lang]}</div>
      <div className="wc-sub">{c.sub[lang]}</div>

      <div className="ph-sum">
        <p className="ph-sum-prod">{e.product[lang]}</p>
        <ul className="ph-sum-rows">
          <li>
            <span>{e.recorded.label[lang]}</span>
            <b>{e.recorded.value[lang]}</b>
          </li>
          <li>
            <span>{e.expected.label[lang]}</span>
            <b>{e.expected.value[lang]}</b>
          </li>
          <li className="gap">
            <span>{e.gap.label[lang]}</span>
            <b>
              {e.gap.value[lang]}
              <i>{exMoney(e.gap.usd, currency, lang)}</i>
            </b>
          </li>
        </ul>
        <p className="ph-sum-more">{e.more[lang]}</p>
      </div>

      <table className="wc-table">
        <thead>
          <tr>
            <th>{head[0]}</th>
            <th className="wc-hide-sm">{head[1]}</th>
            <th className="r">{head[2]}</th>
          </tr>
        </thead>
        <tbody>
          {rest.map((r, k) => (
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
