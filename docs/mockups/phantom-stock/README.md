# Phantom stock

A design reference for the pharmacy alert that says the records and the shelf
disagree. Two `.wc-card` cards, per `docs/DESIGN.md` section 15: the audit list
and the full priority panel. Rendered at 1440 and 390 px; no sideways scroll at
390.

The cards are a design, not a screenshot of the product. Both carry
"Not live yet." as section 10 requires. What is behind each row today, in the
backend repo:

| Row in the list | Alert key | Built |
| --- | --- | --- |
| Sold with no matching stock movement | `health.stock.frozen` | Yes |
| Recorded stock below zero | `health.stock.negative` | Yes |
| Counted quantity against the record | `health.stock.count_gap` | Yes |
| Recorded 48, expected 14 after sales and deliveries | none | No: needs opening stock, deliveries and sales reconciled over a period, which the pipeline does not do |
| Drifts down about 4% each month | none | No |

The priority panel shows `health.stock.frozen`. It read `stock.drift.detected`
while the cards were drawn, before any of the three keys existed; that name was
never real and was corrected here.

English only, as the other mockups in this folder are. The copy rule about
English and French moving together covers the site, not a design reference.
