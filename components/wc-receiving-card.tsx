import { RECEIVING_CARD } from "@/content/pharmacy-blocks"

/* Delivery check: each line of a delivery with its expiry date and a status, then what to shelve. */
export function WcReceivingCard({ lang }: { lang: "en" | "fr" }) {
  const c = RECEIVING_CARD[lang]
  return (
    <div className="wc-card">
      <div className="wc-kicker">{c.kicker}</div>
      <div className="wc-title">{c.title}</div>
      <div className="wc-sub">{c.sub}</div>
      <table className="wc-table ph-rcv">
        <thead>
          <tr>
            <th>{c.head[0]}</th>
            <th className="wc-hide-sm">{c.head[1]}</th>
            <th>{c.head[2]}</th>
            <th className="r">{c.head[3]}</th>
          </tr>
        </thead>
        <tbody>
          {c.rows.map((r, k) => (
            <tr key={r[0]} style={{ animationDelay: `${0.3 + k * 0.12}s` }}>
              <td>{r[0]}</td>
              <td className="wc-hide-sm ph-mono">{r[1]}</td>
              <td className={r[4] === "ok" ? "" : "ph-flag"}>{r[2]}</td>
              <td className="r">
                <span className={`wc-status ph-${r[4]}`}>{r[3]}</span>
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
      <p className="wc-foot">{c.foot}</p>
    </div>
  )
}
