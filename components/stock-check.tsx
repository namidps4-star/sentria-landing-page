"use client"

import { STOCK_CHECK as S } from "@/content/stock-check"
import { useLang } from "./lang"
import { useSiteCurrency } from "./site-currency"
import { exMoney } from "./wc-format"
import { B } from "./t"
import { Eyebrow, iv } from "./ui"
import "./wc-cards.css"
import "./stock-check.css"

export function StockCheck() {
  const list = S.list
  const detail = S.detail
  const lang = useLang()
  const currency = useSiteCurrency()
  const fmt = (usd: number) => exMoney(usd, currency, lang)
  return (
    <section id="stock" className="rv-sec">
      <div className="wrap">
        <Eyebrow>
          <B en={S.kicker.en} fr={S.kicker.fr} />
        </Eyebrow>
        <h2 className="rv-h" data-rv="rise">
          <B en={S.title.en} fr={S.title.fr} />
        </h2>
        <p className="rv-lead" data-rv="rise" style={iv(1)}>
          <B en={S.lead.en} fr={S.lead.fr} />
        </p>

        <div className="sk-grid">
          <article className="wc-card" data-rv="rise">
            <p className="wc-lbl">
              <B en={list.label.en} fr={list.label.fr} />
            </p>
            <h3 className="wc-title">
              <B en={list.title.en} fr={list.title.fr} />
            </h3>
            <p className="wc-sub">
              <B en={list.sub.en} fr={list.sub.fr} />
            </p>

            <ol className="sk-rows">
              {list.rows.map((r) => (
                <li key={r.key} className="sk-row">
                  <div>
                    <p className="sk-name">
                      <B en={r.name.en} fr={r.name.fr} />
                    </p>
                    <p className="sk-meta">
                      <B en={r.meta.en} fr={r.meta.fr} />
                    </p>
                    <div className={r.lead ? "sk-bar lead" : "sk-bar"} aria-hidden="true">
                      <i style={{ width: `${r.bar}%` }} />
                    </div>
                  </div>
                  <div className="sk-right">
                    <p className="sk-units">
                      <B en={r.units.en} fr={r.units.fr} />
                    </p>
                    <p className="sk-money">{fmt(r.usd)}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="wc-tiles">
              {list.chips.map((c) => (
                <span key={c.t.en} className="wc-tile">
                  <b>{c.usd !== undefined ? fmt(c.usd) : c.n}</b>
                  <small>
                    <B en={c.t.en} fr={c.t.fr} />
                  </small>
                </span>
              ))}
              <span className="wc-tile on">
                <b>
                  <B en={list.action.en} fr={list.action.fr} />
                </b>
              </span>
            </div>
            <p className="wc-foot">
              <B en={S.note.en} fr={S.note.fr} />
            </p>
          </article>

          <article className="wc-card sk-ink" data-rv="rise" style={iv(1)}>
            <p className="wc-lbl">
              <B en={detail.label.en} fr={detail.label.fr} />
            </p>
            <p className="sk-sev">
              <B en={detail.severity.en} fr={detail.severity.fr} />
            </p>
            <h3 className="wc-title">
              <B en={detail.title.en} fr={detail.title.fr} />
            </h3>
            <p className="wc-sub">{detail.alert}</p>

            <ul className="sk-blocks">
              <li className="sk-block">
                <p className="sk-conf">
                  <b>
                    <B en={detail.confidence.en} fr={detail.confidence.fr} />
                  </b>
                  <span>
                    <B en={detail.confidenceLabel.en} fr={detail.confidenceLabel.fr} />
                  </span>
                </p>
                <p className="sk-v">
                  <B en={detail.confidenceBody.en} fr={detail.confidenceBody.fr} />
                </p>
              </li>
              {detail.blocks.map((b) => (
                <li key={b.label.en} className="sk-block">
                  <p className="sk-k">
                    <B en={b.label.en} fr={b.label.fr} />
                  </p>
                  <p className="sk-v">
                    <B
                      en={b.body.en.replace("{money}", fmt(detail.usd))}
                      fr={b.body.fr.replace("{money}", fmt(detail.usd))}
                    />
                  </p>
                </li>
              ))}
            </ul>

            <div className="wc-tiles">
              {detail.replies.map((r) => (
                <span key={r.en} className="wc-tile">
                  <b>
                    <B en={r.en} fr={r.fr} />
                  </b>
                </span>
              ))}
              <span className="wc-tile on">
                <b>
                  <B en={detail.action.en} fr={detail.action.fr} />
                </b>
              </span>
            </div>
            <p className="wc-foot">
              <B en={S.note.en} fr={S.note.fr} />
            </p>
          </article>
        </div>
      </div>
    </section>
  )
}
