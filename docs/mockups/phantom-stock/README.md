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

## The draft on the page

`on-page-en.html` and `on-page-fr.html` (shared `on-page.css`) show the same two
cards as a homepage section, with the bottom of Cockpit (section 10, ink) above
it and the top of Pricing (section 11, sand) below, so the ground rhythm can be
judged: ink, near-white, sand. The grey and lime chips in the corners name each
band; they are mockup furniture, not page copy.

Rendered at 1440 and 390 px (`on-page-<lang>-<width>.png`). No sideways scroll
at 390 in either language; the document measures exactly 390.

Proposed slot: section 10.5, between Cockpit and Pricing. The section adds a
fifth row to the list, `health.stock.count_gap`, so all five checks appear.

Open copy decision: four of the five checks are gated on the
`anomaly_detection` capability, which is Business and up. The draft carries no
tier line, because that gate is not decided. If it stays, the section needs one.

## Variant 2: the shell layout

`on-page-v2-en.html`, `on-page-v2-fr.html` and `on-page-v2.css`, built on a
reference the founder supplied: one outer white shell holding a light pane and
a dark pane, a two-tone headline (grey line, then ink line), a row of outlined
chips, one dark pill button with a small round mark, and a wireframe figure
with floating pill labels.

Two things from the reference were deliberately not copied:

- The blue gradient. The palette is lime and ink; `docs/DESIGN.md` section 11
  bans blue-purple gradients. The wedge is lime.
- The radar triangle. Three axes say nothing about stock. The figure is the
  same wireframe grammar put to the section's own job: a flat dashed line for
  the recorded stock, a falling lime line for what sales and deliveries say it
  should be, and the widening wedge between them, which is the gap.

Below 620 px the floating labels collide with the lines, so they become a
legend under the figure. Checked at 1440 and 390 in both languages: no sideways
scroll, document exactly 390 at phone width.

**This breaks a never-use rule.** `docs/DESIGN.md` section 11 bans cards inside
cards, and the shell is a card holding two cards. It is the reference's whole
structure, so it cannot be kept without the break. If this variant ships, the
rule needs an entry in section 11's open conflicts, like the frosted-glass one
at item 0. Variant 1 does not break it.

## Variant 3: variant 2's shell with the real content

`on-page-v3-*.html`, `on-page-v3.css`. The shell of variant 2 carrying the two
cards of variant 1 word for word: the five ranked rows on the left pane, the
priority panel on the right. The card HTML is lifted from the variant 1 files,
so the content cannot drift between the two.

It inherits variant 2's break of the cards-inside-cards rule, and it is long:
1696 px tall at 1440 px, against 888 for variant 4.

## Variant 4: the short read

`on-page-v4-*.html`, `on-page-v4.css`. Built after the founder asked for
something understood at a glance. Text on the left, one card on the right: a
stacked figure, a pill naming the gap, two figures (how many products to count,
how much money is at stake) and three products with their amounts. 888 px tall
at 1440.

## Variant 5: nothing to decode

`on-page-v5-*.html`, `on-page-v5.css`. No chart. One product, two bars of equal
length: what the file records, and what its own sales and deliveries give. The
hatched part of the second bar is the stock nobody can account for, labelled on
the bar. Then the gap in boxes and in money, and the other products that do not
add up.

## Variant 6: the reading, on the graph

`on-page-v6-*.html`, `on-page-v6.css` (which imports variant 4's). Variant 4's
card with variant 5's plain reading moved onto the figure itself: a dashed dark
line ending in "48 boxes, your file records", a falling lime line ending in
"14 boxes, its sales and deliveries give", and the hatched space between them
carrying "34 boxes missing". No legend to decode.

Below 560 px the two end labels become legend rows under the graph, each
showing the line it names, and the graph widens into the space they leave.
Checked at 1440 and 390 in both languages: no sideways scroll.

## Variant 7: the premium treatment

`on-page-v7-*.html`, `on-page-v7.css` (which imports variant 4's). Built after
the founder said the card read like a plain report next to the sales-report
reference. What the reference has and variant 6 did not:

- a soft tinted wash under the figure, running to the card's edges;
- one flowing ribbon instead of a plotted line, with a vertical gradient from
  pale to deep lime and a blurred copy beneath it for falloff;
- thin white gridlines cutting through the ribbon;
- white pills floating on the figure carrying the numbers, in tabular figures,
  a bold number and a grey word;
- heavier figures below (weight 700, tighter tracking) against the grey rows.

The ribbon is one shape, not stacked bands. The reference's bands are separate
series; ours would be decoration, so the depth comes from a gradient instead
and the picture invents no data. The flat top edge is what the file records,
the falling edge is what the product's own sales and deliveries give, and the
body between them is the gap.

**Two rules to weigh.** `docs/DESIGN.md` section 11 bans a glowing halo behind
an element: the wash is a tinted ground under a figure rather than a halo
around an object, but it is close enough that it belongs in section 11's open
conflicts if this variant ships. The card also keeps the layered shadow of
variant 4, which section 11 item 2 already settled as elevation, not a halo.

Below 620 px the gridline numbers no longer clear each other, so the graph
keeps its shape alone and three readings go under it, each with the colour it
names. The axis stays with the graph.

### Variant 7's figures

The graph carries its numbers the way the reference carries its own. Three
gridlines cross the ribbon, and each holds a pair of white pills: the file's
own figure along the top, what the product's sales and deliveries give along
the bottom. Nothing to read but the numbers, with one small grey label at the
start of each row saying whose figures they are.

The top row reads 48, 48, 48 and the bottom 35, 20, 14. That is the point of
the picture: the file never moves while the product's own movements fall away
under it.

Every figure on the card is set in a mono face (JetBrains Mono, added to the
Google Fonts request the mockups already make) with tabular numerals and a
slashed zero: the gridline pills, the two figures, the row amounts and the
numbers inside the small grey lines. Words stay in Poppins. The round
placeholders are gone: 89 350 became 96,884 XOF, 3 030 became 3,047 products,
and the three rows read 61,302 / 13,248 / 8,573 XOF.

English groups thousands with a comma, as the reference does. French keeps a
space, because a comma is the decimal mark there; a mono space is a full
character advance and reads as a break, so the gap is set in CSS (`.sp`)
instead of a space character.

Shipping this means a fifth type family on the site. `docs/DESIGN.md`
section 4 lists four; it would need the mono added, with what it is for.
