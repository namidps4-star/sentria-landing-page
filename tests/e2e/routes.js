// Every route: the build's prerendered pages plus the sitemap, read at run time so a new page or a
// newly published article is covered without editing this file. Server HTML for each page (status,
// language, title, heading, robots, sitemap), robots.txt and the 404 page; then one page per template
// in the browser (page errors, no sideways scroll at 390 px, screenshots at 1440 and 390 px).
const fs = require('fs')
const path = require('path')
const { playwright, LAUNCH, APP_URL, pass, results, IGNORED_ERRORS, SHOTS } = require('./env')

const SITE = 'https://sentriahq.dev'
const TEMPLATES = [
  '/activities', '/activities/pharmacy', '/fr/activites/pharmacie',
  '/africa', '/afrique', '/africa/en/pharmacy', '/afrique/fr/pharmacie', '/africa/hub',
  '/articles', '/fr/articles', '/articles/pharmacy-stock-outs', '/articles/ruptures-de-stock-en-pharmacie',
  '/sectors/healthcare', '/sectors/industry', '/fr/secteurs/sante',
  '/privacy', '/fr/terms', '/no-such-page',
]
const grab = (h, re) => (h.match(re) || [])[1]

;(async () => {
  const manifest = path.join(__dirname, '..', '..', '.next', 'prerender-manifest.json')
  pass(fs.existsSync(manifest), 'the production build is present (.next/prerender-manifest.json)')
  const built = Object.keys(JSON.parse(fs.readFileSync(manifest, 'utf8')).routes).filter((r) => !/^\/_|\.(png|ico|svg|xml|txt)$/.test(r))
  const smXml = await (await fetch(`${APP_URL}/sitemap.xml`)).text()
  const sitemap = new Set([...smXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(SITE, '') || '/'))
  const all = [...new Set([...built, ...sitemap])].sort()
  console.log(`== ${all.length} routes (${built.length} built, ${sitemap.size} in the sitemap)`)
  pass(sitemap.size > 50 && built.length > 80, `route lists are not empty (${sitemap.size} sitemap, ${built.length} built)`)

  const bad = (label, list) => pass(list.length === 0, `${label}${list.length ? ': ' + list.slice(0, 8).join(', ') + (list.length > 8 ? ` (+${list.length - 8})` : '') : ''}`)
  const status = [], lang = [], title = [], h1 = [], noindexInMap = [], gated = [], missing = []
  const head = {}
  const rel = (u) => u.replace(SITE, '') || '/'
  for (const r of all) {
    const res = await fetch(APP_URL + r, { redirect: 'manual' })
    const h = await res.text()
    const inMap = sitemap.has(r)
    const noindex = /<meta name="robots" content="noindex/.test(h)
    // The root redirects by browser language (root-language.js covers it).
    if (r === '/') { if (res.status !== 307) status.push(`/ ${res.status}`); continue }
    // A built page that is not published yet (an article before its date) answers 404 and stays out of the sitemap.
    if (res.status === 404 && !inMap && noindex && r.startsWith('/articles/')) { gated.push(r); continue }
    if (res.status !== 200) { status.push(`${r} ${res.status}`); continue }
    if (!/^(en|fr)$/.test(grab(h, /<html[^>]*\slang="([^"]+)"/) || '')) lang.push(r)
    if (!(grab(h, /<title>([^<]*)<\/title>/) || '').trim() || /undefined|NaN/.test(grab(h, /<title>([^<]*)<\/title>/))) title.push(r)
    if (inMap && (h.match(/<h1[\s>]/g) || []).length !== 1) h1.push(r)
    if (inMap && noindex) noindexInMap.push(r)
    if (!inMap && !noindex) missing.push(r)
    head[r] = {
      canonical: rel(grab(h, /<link rel="canonical" href="([^"]+)"/) || '-'),
      alt: Object.fromEntries([...h.matchAll(/<link rel="alternate" hrefLang="(en|fr)" href="([^"]+)"/g)].map((m) => [m[1], rel(m[2])])),
      lang: grab(h, /<html[^>]*\slang="([^"]+)"/),
      title: grab(h, /<title>([^<]*)<\/title>/),
      description: grab(h, /<meta name="description" content="([^"]*)"/),
    }
  }
  bad('every route answers 200 (the root 307)', status)
  bad('every page sets <html lang> to en or fr', lang)
  bad('every page has a title, with no undefined or NaN', title)
  bad('every sitemap page has exactly one h1', h1)
  bad('no sitemap page is marked noindex', noindexInMap)
  bad('every indexable page is in the sitemap', missing)
  bad('every sitemap page names itself as canonical', [...sitemap].filter((r) => head[r] && head[r].canonical !== r).map((r) => `${r} -> ${head[r].canonical}`))
  const pairs = []
  for (const r of sitemap) {
    const a = head[r]?.alt
    if (!a || !Object.keys(a).length) continue
    if (a[head[r].lang] !== r) pairs.push(`${r} lists ${a[head[r].lang]} for its own language`)
    for (const [l, t] of Object.entries(a)) {
      if (t === r) continue
      if (!head[t]) pairs.push(`${r} -> ${t} (not a page)`)
      else if (head[t].lang !== l || head[t].alt[head[r].lang] !== r) pairs.push(`${r} -> ${t} (does not point back)`)
    }
  }
  bad('hreflang pairs point at each other', pairs)
  // What a search result shows: a title that fits (60 characters with the site name) and a description of
  // 70 to 160 characters, each of the page's own. One page, one main phrase; the pharmacy pages carry theirs.
  const dec = (t) => (t || '').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&')
  const longTitle = [], badDesc = []
  for (const r of sitemap) {
    if (!head[r]) continue
    const t = dec(head[r].title), d = dec(head[r].description)
    if (t.length > 60) longTitle.push(`${r} (${t.length})`)
    if (d.length < 70 || d.length > 160) badDesc.push(`${r} (${d.length})`)
  }
  bad('every sitemap title fits a search result (60 characters or fewer)', longTitle)
  bad('every sitemap description is 70 to 160 characters', badDesc)
  const byDesc = {}
  for (const r of sitemap) if (head[r]) (byDesc[`${head[r].lang} ${dec(head[r].description)}`] ||= []).push(r)
  bad('no two sitemap pages in one language share a description', Object.values(byDesc).filter((rs) => rs.length > 1).map((rs) => rs.join(' ')))
  const phrase = [['/activities/pharmacy', /pharmacy stock management software/i], ['/fr/activites/pharmacie', /gestion de stock pharmacie/i]]
  bad('the pharmacy pages carry their search phrase in the title and the description', phrase.filter(([r, re]) => !(head[r] && re.test(dec(head[r].title)) && re.test(dec(head[r].description)))).map(([r]) => r))
  const seen = {}
  // A word can be the same in both languages (Agriculture), so titles are compared within one language.
  for (const r of sitemap) if (head[r]) (seen[`${head[r].lang} ${head[r].title}`] ||= []).push(r)
  bad('no two sitemap pages in one language share a title', Object.entries(seen).filter(([, rs]) => rs.length > 1).map(([t, rs]) => `"${t}": ${rs.join(' ')}`))
  if (gated.length) console.log(`   (not published yet, 404 and out of the sitemap: ${gated.join(', ')})`)

  const robots = await fetch(`${APP_URL}/robots.txt`)
  const rt = await robots.text()
  pass(robots.status === 200 && /^Allow: \/$/m.test(rt) && !/^Disallow: \/$/m.test(rt), 'robots.txt allows the whole site')
  pass(rt.includes(`Sitemap: ${SITE}/sitemap.xml`), 'robots.txt names the sitemap')
  const nf = await fetch(`${APP_URL}/no-such-page`)
  const nfh = await nf.text()
  pass(nf.status === 404 && /<meta name="robots" content="noindex/.test(nfh), 'an unknown address answers 404 and is noindex')

  const b = await playwright().chromium.launch(LAUNCH)
  for (const [tag, w, h] of [['desktop', 1440, 900], ['phone', 390, 844]]) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: w < 500 })
    await ctx.addInitScript(() => localStorage.setItem('sentria-skip-intro', '1'))
    const p = await ctx.newPage()
    let errs = []
    p.on('pageerror', (e) => errs.push(e.message.slice(0, 120)))
    p.on('console', (m) => {
      if (m.type() === 'error' && !IGNORED_ERRORS.test(m.text()) && !/status of 404/.test(m.text())) errs.push(m.text().slice(0, 120))
    })
    const errPages = [], wide = []
    for (const r of TEMPLATES) {
      errs = []
      await p.goto(APP_URL + r, { waitUntil: 'load' })
      await p.waitForTimeout(700)
      if (errs.length) errPages.push(`${r} (${errs[0]})`)
      const over = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth)
      if (over > 0) wide.push(`${r} +${over}px`)
      await p.screenshot({ path: `${SHOTS}/routes-${tag}-${r.replace(/\//g, '_') || 'root'}.png` })
    }
    bad(`${tag}: no page errors on ${TEMPLATES.length} template pages`, errPages)
    bad(`${tag}: no sideways scroll on ${TEMPLATES.length} template pages`, wide)
    await ctx.close()
  }
  await b.close()
  console.log(results.fails ? `\n${results.fails} FAILED` : '\nALL PASSED')
  process.exit(results.fails ? 1 : 0)
})()
