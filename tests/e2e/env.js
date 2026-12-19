// Shared settings for the browser suites. Override with environment variables:
//   E2E_URL     the app to test (default http://localhost:3300)
//   E2E_CHROME  a Chromium binary (default: the one Playwright manages)
//   E2E_SHOTS   where screenshots go (default tests/e2e/shots, git-ignored)
const fs = require('fs')
const path = require('path')

const SHOTS = process.env.E2E_SHOTS || path.join(__dirname, 'shots')
fs.mkdirSync(SHOTS, { recursive: true })

// The cloud sandbox ships its own Chromium. The stable link comes first; the numbered
// folders are the fallback, because the build number and the folder name both change.
function cloudChrome() {
  const root = '/opt/pw-browsers'
  const tries = ['chromium']

  try {
    for (const name of fs.readdirSync(root)) {
      if (/^chromium-\d+$/.test(name)) tries.push(name)
    }
  } catch {
    return undefined
  }

  for (const name of tries) {
    for (const suffix of ['', '/chrome-linux64/chrome', '/chrome-linux/chrome']) {
      const candidate = path.join(root, name) + suffix
      if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) return candidate
    }
  }

  return undefined
}

const chrome = process.env.E2E_CHROME || cloudChrome()

function playwright() {
  try {
    return require('playwright')
  } catch (e) {
    return require('/opt/node-tools/node_modules/playwright')
  }
}

const results = { fails: 0 }
const pass = (ok, label) => {
  if (!ok) results.fails++
  console.log(`   ${ok ? 'PASS' : 'FAIL'} ${label}`)
}

// Calls to other sites (Calendly, fonts) are not reachable in every sandbox; they are not the app's errors.
// requestStorageAccess, Stripe's fraud script and the reCAPTCHA frame (with its CSP report) come from the Calendly booking widget; the app uses none of them.
const IGNORED_ERRORS = /ERR_TUNNEL_CONNECTION_FAILED|ERR_NAME_NOT_RESOLVED|ERR_INTERNET_DISCONNECTED|calendly|permissions policy violation: payment|requestStorageAccess: Permission denied|m\.stripe\.(com|network)|recaptcha\.net/i

module.exports = {
  APP_URL: process.env.E2E_URL || 'http://localhost:3300',
  LAUNCH: chrome ? { executablePath: chrome } : {},
  SHOTS,
  playwright,
  pass,
  results,
  IGNORED_ERRORS,
  LEGACY: path.join(__dirname, '..', '..', 'legacy', 'index.html'),
}
