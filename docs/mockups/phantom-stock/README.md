# Phantom stock

A design reference for the pharmacy alert that says the records and the shelf
disagree. Two `.wc-card` cards, per `docs/DESIGN.md` section 15: the audit list
and the full priority panel. Rendered at 1440 and 390 px; no sideways scroll at
390.

The cards are a design, not a screenshot of the product. Both carry
"Not live yet." as section 10 requires, because none of this is on `main` yet.
Every row now has an alert behind it on the working branches:

| Row in the list | Alert key | Built |
| --- | --- | --- |
| Sold with no matching stock movement | `health.stock.frozen` | Yes |
| Recorded stock below zero | `health.stock.negative` | Yes |
| Counted quantity against the record | `health.stock.count_gap` | Yes |
| Recorded 48, expected 14 after sales and deliveries | `health.stock.unexplained` | Yes, with a `delivered_qty` column |
| Drifts down about 4% each month | `health.stock.drift` | Yes, no extra column needed |

The priority panel shows `health.stock.frozen`. It read `stock.drift.detected`
while the cards were drawn, before any of these keys existed; that name was
never real and was corrected here. `health.stock.drift` is a different check:
it reports a steady leak measured across uploads.

English only, as the other mockups in this folder are. The copy rule about
English and French moving together covers the site, not a design reference.
