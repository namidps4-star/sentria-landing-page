import type { ArticleVisual } from "@/content/articles"

/* A drawing or table inside an article. Plain CSS, no images: it follows the page's own fonts and colours. */
export function ArticleVisualBlock({ visual }: { visual: ArticleVisual }) {
  if (visual.kind === "table") {
    const mono = new Set(visual.mono ?? [])
    const hide = new Set(visual.hideSm ?? [])
    return (
      <figure className="bv">
        <figcaption className="bv-title">{visual.title}</figcaption>
        <div className="bv-scroll">
          <table className="bv-table">
            <thead>
              <tr>
                {visual.head.map((h, i) => (
                  <th key={h} className={hide.has(i) ? "bv-hide-sm" : undefined}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {visual.rows.map((r) => (
                <tr key={r.cells.join("|")}>
                  {r.cells.map((c, i) => {
                    const last = i === r.cells.length - 1
                    return (
                      <td key={i} className={[mono.has(i) ? "m" : "", hide.has(i) ? "bv-hide-sm" : ""].filter(Boolean).join(" ") || undefined}>
                        {last && r.tone ? <span className={`bv-pill bv-${r.tone}`}>{c}</span> : c}
                      </td>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="bv-cap">{visual.caption}</p>
      </figure>
    )
  }

  // Boxes as they arrive: one from each group in turn, so the strip looks like an invoice, not a sorted shelf.
  const left = visual.groups.map((g) => g.boxes)
  const strip: number[] = []
  while (left.some((n) => n > 0)) {
    left.forEach((n, i) => {
      if (n > 0) {
        strip.push(i % 3)
        left[i] = n - 1
      }
    })
  }

  return (
    <figure className="bv">
      <figcaption className="bv-title">{visual.title}</figcaption>
      <p className="bv-label">{visual.labels.delivery}</p>
      <div className="bv-boxes" aria-hidden="true">
        {strip.map((t, i) => (
          <span key={i} className={`bv-box t${t}`} />
        ))}
      </div>
      <p className="bv-arrow">{visual.labels.sort}</p>
      <div className="bv-groups">
        {visual.groups.map((g, gi) => (
          <div key={g.lot} className="bv-group">
            <p className="bv-prod">{g.product}</p>
            <p className="bv-meta">
              {g.lot} · {g.expiry}
            </p>
            <div className="bv-boxes" aria-hidden="true">
              {Array.from({ length: g.boxes }, (_, i) => (
                <span key={i} className={`bv-box t${gi % 3}`} />
              ))}
            </div>
            <p className="bv-count">{g.boxesLabel}</p>
            <p className="bv-once">{visual.labels.typeOnce}</p>
            <ul className="bv-tags">
              {g.tags.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="bv-cap">{visual.caption}</p>
    </figure>
  )
}
