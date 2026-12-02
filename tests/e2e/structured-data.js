// Structured data (JSON-LD) of the home pages. Read from the server HTML, which is what a crawler sees.
// The application's prices must be the plan table's, every FAQ question and answer in the data must also be
// visible text on the page, and no other page may carry FAQ or application markup.
const fs = require('fs')
const path = require('path')
const { APP_URL, pass, results } = require('./env')

const prices = fs.readFileSync(path.join(__dirname, '..', '..', 'content', 'prices.ts'), 'utf8')
const usd = prices.match(/USD:\s*\[\s*([\d_]+)\s*,\s*([\d_]+)\s*\]/).slice(1).map((n) => Number(n.replace(/_/g, '')))

const blocks = (html) => [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map((m) => JSON.parse(m[1]))
const nodes = (html) => blocks(html).flatMap((b) => b['@graph'] || [b])
const decode = (s) => s.replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ')
const visible = (html) => decode(html.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ')).replace(/[\s  ]+/g, ' ')
const norm = (s) => s.replace(/[\s  ]+/g, ' ').trim()

;(async () => {
  for (const lang of ['en', 'fr']) {
    console.log(`== /${lang}`)
    const html = await (await fetch(`${APP_URL}/${lang}`)).text()
    const all = nodes(html)
    const types = all.map((n) => n['@type'])
    pass(['Organization', 'WebSite', 'SoftwareApplication', 'FAQPage'].every((t) => types.includes(t)), `the page carries ${types.join(', ')}`)
    pass(types.filter((t) => t === 'FAQPage').length === 1 && types.filter((t) => t === 'SoftwareApplication').length === 1, 'one application and one FAQ block, no duplicates')

    const app = all.find((n) => n['@type'] === 'SoftwareApplication')
    pass(app.inLanguage === lang && app.applicationCategory === 'BusinessApplication' && !!app.description, `application: language ${app.inLanguage}, category, description`)
    const offers = Object.fromEntries(app.offers.map((o) => [o.name, o]))
    const free = lang === 'fr' ? 'Découverte' : 'Discovery'
    pass(offers[free]?.price === 0 && offers.Pro?.price === usd[0] && offers.Business?.price === usd[1], `prices are the plan table's: ${free} 0, Pro ${offers.Pro?.price}, Business ${offers.Business?.price} (table ${usd.join(' and ')})`)
    pass(app.offers.every((o) => o.priceCurrency === 'USD' && o.priceSpecification.billingDuration === 'P1M'), 'every offer is monthly, in the fallback currency')

    const faq = all.find((n) => n['@type'] === 'FAQPage')
    const items = (html.match(/class="faq-item"/g) || []).length
    pass(faq.inLanguage === lang && faq.mainEntity.length === items && items >= 4, `${faq.mainEntity.length} questions in the data, ${items} on the page`)
    const text = visible(html)
    const missing = []
    for (const q of faq.mainEntity) {
      if (!text.includes(norm(q.name))) missing.push(`Q: ${q.name.slice(0, 40)}`)
      if (!text.includes(norm(q.acceptedAnswer.text))) missing.push(`A: ${q.acceptedAnswer.text.slice(0, 40)}`)
    }
    pass(missing.length === 0, `every question and answer is visible text on the page${missing.length ? ': ' + missing.join(' | ') : ''}`)
    pass(!/\{pro\}|\{business\}/.test(JSON.stringify(faq)), 'no price placeholder is left in the answers')
  }

  console.log('== other pages carry none of it')
  for (const p of ['/privacy', '/fr/terms', '/activities/pharmacy', '/fr/activites/pharmacie', '/africa', '/articles', '/sectors/healthcare']) {
    const t = nodes(await (await fetch(APP_URL + p)).text()).map((n) => n['@type'])
    pass(!t.includes('FAQPage') && !t.includes('SoftwareApplication'), `${p}: ${t.join(', ') || 'no structured data'}`)
  }

  console.log(results.fails ? `\n${results.fails} FAILED` : '\nALL PASSED')
  process.exit(results.fails ? 1 : 0)
})()
