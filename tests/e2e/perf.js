// Lab performance of the home pages: LCP, CLS, INP and load time against tests/e2e/perf-budget.json.
// LCP and CLS are read before any input (input ends LCP). INP is the slowest event of one real click
// on a hero film dot; no event entry means it took under 16 ms. Lab numbers, not field data.
const { playwright, LAUNCH, APP_URL, pass, results } = require('./env')
const CFG = require('./perf-budget.json')

const OBSERVE = () => {
  const w = window
  w.__perf = { lcp: 0, cls: 0, inp: 0 }
  new PerformanceObserver((l) => {
    for (const e of l.getEntries()) w.__perf.lcp = e.startTime
  }).observe({ type: 'largest-contentful-paint', buffered: true })
  // CLS as Chrome scores it: the worst session window (gaps under 1 s, at most 5 s long).
  let win = 0, first = 0, last = 0
  new PerformanceObserver((l) => {
    for (const e of l.getEntries()) {
      if (e.hadRecentInput) continue
      if (win && e.startTime - last < 1000 && e.startTime - first < 5000) win += e.value
      else { win = e.value; first = e.startTime }
      last = e.startTime
      w.__perf.cls = Math.max(w.__perf.cls, win)
    }
  }).observe({ type: 'layout-shift', buffered: true })
  new PerformanceObserver((l) => {
    for (const e of l.getEntries()) if (e.interactionId) w.__perf.inp = Math.max(w.__perf.inp, e.duration)
  }).observe({ type: 'event', durationThreshold: 16, buffered: true })
}

const median = (xs) => [...xs].sort((a, b) => a - b)[Math.floor(xs.length / 2)]

;(async () => {
  const b = await playwright().chromium.launch(LAUNCH)
  const B = CFG.budgets
  for (const [tag, [w, h]] of Object.entries(CFG.viewports)) {
    for (const path of CFG.pages) {
      const runs = []
      for (let i = 0; i < CFG.runs; i++) {
        const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: w < 500 })
        const p = await ctx.newPage()
        await p.addInitScript(OBSERVE)
        await p.goto(APP_URL + path, { waitUntil: 'load' })
        await p.waitForTimeout(6000) // the intro and the hero settle
        const before = await p.evaluate(() => ({
          lcp: window.__perf.lcp,
          cls: window.__perf.cls,
          load: performance.getEntriesByType('navigation')[0].loadEventEnd,
        }))
        await p.locator('.hf-dot').nth(2).click()
        await p.waitForTimeout(800)
        const inp = await p.evaluate(() => window.__perf.inp)
        runs.push({ ...before, inp: inp || 16 })
        await ctx.close()
      }
      const m = { lcp: median(runs.map((r) => r.lcp)), cls: median(runs.map((r) => r.cls)), inp: median(runs.map((r) => r.inp)), load: median(runs.map((r) => r.load)) }
      const all = (k, d = 0) => runs.map((r) => r[k].toFixed(d)).join('/')
      console.log(`== ${tag} ${path}: LCP ${all('lcp')} ms, CLS ${all('cls', 3)}, INP ${all('inp')} ms, load ${all('load')} ms`)
      pass(m.lcp > 0 && m.lcp <= B.lcp_ms, `${tag} ${path}: LCP ${Math.round(m.lcp)} ms <= ${B.lcp_ms}`)
      pass(m.cls <= B.cls, `${tag} ${path}: CLS ${m.cls.toFixed(3)} <= ${B.cls}`)
      pass(m.inp <= B.inp_ms, `${tag} ${path}: INP ${Math.round(m.inp)} ms <= ${B.inp_ms} (click on a film dot)`)
      pass(m.load > 0 && m.load <= B.load_ms, `${tag} ${path}: load ${Math.round(m.load)} ms <= ${B.load_ms}`)
    }
  }
  await b.close()
  console.log(results.fails ? `\n${results.fails} FAILED` : '\nALL PASSED')
  process.exit(results.fails ? 1 : 0)
})()
