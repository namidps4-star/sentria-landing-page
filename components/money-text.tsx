"use client"

import { useLang } from "./lang"
import { useSiteCurrency } from "./site-currency"
import { fillMoney } from "./wc-format"

/* Copy that carries a money token, printed in the visitor's currency.
   {m:<usd>} gives the full figure, {ms:<usd>} the compact one. The server
   renders the fallback currency; the browser swaps it once it has read the
   country cookie, the same way the prices do. */
export function M({ t, lang }: { t: string; lang?: "en" | "fr" }) {
  const pageLang = useLang()
  const currency = useSiteCurrency()
  return <>{fillMoney(t, currency, lang ?? pageLang)}</>
}
