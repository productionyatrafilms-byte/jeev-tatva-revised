# paryapti.html — Build Instructions

Source: Jeev Tatv — file key `pw95uivDeZb1DeQcgfq1yy`
Base frame size: **1920 x 1080** (px -> vw divides by 1920)
Base template: `basic-template.html` — content goes in `.main-container > .stage`

**STATUS: built (only the "Types of Paryapti" flow was supplied)**

## Navigation

← from: `index.html` bubble "Paryapti", side tab 3 on every page
→ to: `index.html#home` (home, intro/menu), back button (types, slides, table).

One page, five states on `.stage[data-state]`:

| State | Frames | Notes |
|---|---|---|
| `intro` | 152:503 | zoomed-in pink lotus bud, "3. Paryapti/Capability", auto -> `menu` after 2.4s |
| `menu` | 155:769 | zoomed out, open lotus with embryo + aura, 4 pills |
| `types` | 155:1388, 160:466, 181:11780 | 6 embryo circles with label pills around the lotus |
| `slides` | 176:7217, 170:685, 174:3658, 174:4250, 174:4842, 174:5434, 174:6026 | forest scene, Swiper inside a fixed circle (Food, Body, Senses, Respiration, Speech, Mind) |
| `table` | 176:10763 | chart (6 Jeev types x 6 Paryapti, checkmarks, totals) slides up |

Flow (inferred): intro -> click bud -> menu -> pill "Types of Paryapti" -> types -> click a circle -> slides (that slide) -> next on slide 6 -> table. Prev on slide 1 and the back button step back through history.

Pill "Types of Paryapti" -> types flow; on the six-points screen, clicking the lotus in the CENTRE -> table (the lotus is not clickable on the menu; only the pill 'Types of Paryapti' opens the six points) (back returns to the menu). Pills "Characteristics", "Paryapti and Jeev" and "Paryapta and Aparyapta" have no frames yet and do nothing. The six points have no table link: prev is hidden on point 1, next on point 6.

## Assets (assets/images/par-*.png)
par-sky, par-sun, par-water (rendered plate), par-cloud, par-mountains (rendered plate), par-trees (Asset 70), par-garden(+flip), par-grass(+flip), par-aura (multiply), par-flower-closed / par-flower-open (vector -> PNG), par-type-1..6 (embryo circles), par-chart-* (header icons), par-chart-ring, par-check-on/off, chart-spacer-par.png.
Fonts: Poetsen One, Passion One, Momo Trust Display.

## Open questions
1. Frames for the other three pills.
2. Garden/grass layers in `intro` and `menu` use the `types` placement (their own Figma frames were not readable).
3. Table grid lines (dashed) not reproduced.
4. Intro text is copied as in Figma: "aryapti means a special capability..." (missing P).
5. Hindi/Gujarati copy (English placeholders).

## Added frames (third batch)

Screens inside the forest scene (`data-state="slides"` + `data-screen`):

| Screen | Frames | Notes |
|---|---|---|
| `ch` | 242:1178, 242:2353 | "Characteristics", Swiper of 2 text points inside the fixed circle (prev hidden on 1, next hidden on 2) |
| `pj` / `pjt` | 251:5296, 248:3551, 248:4228, 248:4982 | circle with the "Paryapti and Jeev" pill; clicking it slides the pill up to the title position (714,65) while the framed table slides up. Three tables (Ekendriya + 4 Paryapti / 4 Jeev types + 5 Paryapti / Sangni Panchendriya + 6 Paryapti) with arrows (prev hidden on the first, next on the last). Built from layout data (Figma rate limit stopped design-context reads), icons reused from the Praan and chart assets. |
| `pa` | 252:6689, 251:5962 | "Paryapta and Aparyapta" text + 2 pills |
| `pa1` / `pa2` | 252:6557 / 252:6648 | Paryapta Jeev (tree) / Aparyapta Jeev (ladybug): photo circle + caption box |

Menu pills now: Characteristics -> `ch`, Paryapti and Jeev -> `pj`, Types of Paryapti -> six points, Paryapta and Aparyapta -> `pa`. The pink back button replaces the Figma white "BACK" button on pa1/pa2 for consistency.
