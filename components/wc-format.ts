import type { SiteCurrency } from "@/content/prices"

/* Money in the visitor's currency, with the site's locale rules. Count-up uses the same format. */
export function money(n: number, currency: SiteCurrency, lang: "en" | "fr"): string {
  return new Intl.NumberFormat(lang === "fr" ? "fr-FR" : "en-US", { style: "currency", currency, maximumFractionDigits: 0 }).format(n)
}

export function num(n: number, lang: "en" | "fr"): string {
  return new Intl.NumberFormat(lang === "fr" ? "fr-FR" : "en-US", { maximumFractionDigits: 0 }).format(n)
}

/* Example rates from USD, for the example figures only. Not live rates. */
export const RATE: Record<SiteCurrency, number> = {
  USD: 1, EUR: 0.92, XOF: 600, XAF: 600, KES: 130, NGN: 1500, GHS: 15,
  UGX: 3700, TZS: 2600, CDF: 2800, MAD: 10, GBP: 0.79, BRL: 5.5,
}

/* A USD example figure in the visitor's currency, rounded by its own size so a
   small amount keeps its precision and a large one does not read as exact. */
export function convert(usd: number, currency: SiteCurrency): number {
  const v = usd * RATE[currency]
  const step = v >= 10_000 ? 50 : v >= 1_000 ? 10 : 1
  return Math.round(v / step) * step
}

/* The same figure, already formatted. */
export function exMoney(usd: number, currency: SiteCurrency, lang: "en" | "fr"): string {
  return money(convert(usd, currency), currency, lang)
}

/* Copy carries money as a {m:<usd>} token so one string serves every market.
   This fills each token with the visitor's currency. Text without a token is
   returned unchanged. */
export function fillMoney(text: string, currency: SiteCurrency, lang: "en" | "fr"): string {
  return text
    .replace(/\{ms:(\d+(?:\.\d+)?)\}/g, (_, n: string) => exMoneyShort(Number(n), currency, lang))
    .replace(/\{m:(\d+(?:\.\d+)?)\}/g, (_, n: string) => exMoney(Number(n), currency, lang))
}

/* The same figure in a compact form, for a stat or a chart label: "$300",
   "180 k XOF". Used where the full number would not fit. */
export function exMoneyShort(usd: number, currency: SiteCurrency, lang: "en" | "fr"): string {
  return new Intl.NumberFormat(lang === "fr" ? "fr-FR" : "en-US", {
    style: "currency", currency, notation: "compact", maximumFractionDigits: 0,
  }).format(convert(usd, currency))
}

/* A compact figure split for the count-up animation: the number it counts to
   and the suffix shown after it ("", "k" or "M"). */
export function exCount(usd: number, currency: SiteCurrency): { n: string; k: string } {
  const v = convert(usd, currency)
  if (v >= 1_000_000) return { n: String(Math.round(v / 100_000) / 10), k: "M" }
  if (v >= 1_000) return { n: String(Math.round(v / 1_000)), k: "k" }
  return { n: String(Math.round(v)), k: "" }
}
