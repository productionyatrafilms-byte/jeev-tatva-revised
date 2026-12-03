# types.html — Build Instructions

Source: Jeev Tatv — file key `pw95uivDeZb1DeQcgfq1yy`, base frame 1920 x 1080 (px -> vw divides by 1920)
Base template: `basic-template.html` — content goes in `.main-container > .stage`

**STATUS: rebuilt from the real Figma layers.** The earlier screenshot-based build is kept in
`backup/types-v1/` (with a README on how to restore it).

## One scene, two zoom levels
Every frame is the same set of layers. `data-state="landing"` holds the landing positions
(frame 275:1010), `data-state="inner"` the zoomed ones (frame 275:1340 and all later frames).
Each layer animates `left / top / width` between the two (parallax: every layer scales differently).

| Layer | Landing (x, y, w) | Zoomed (x, y, w) |
|---|---|---|
| sky | -2, 0, 1922 | -563, -269, 3046 |
| sun / circle | 819, 360, 283 | 541, 207, 838 |
| mountain | -16, 304, 1953 | -949, 306, 3720 (blur 2px) |
| hills (svg, turned 178.16deg + flip) | -68, 820, 2055 | -917, 1249, 3655 |
| single rock | 1587, 741, 139 | 2025, 1109, 247 |
| 4 rock groups (238 -> 423 wide) | in the meadow | below the screen |
| forest | -111, -82, 2191 | -381, -219, 2749 (blur 2.8px) |

Order (back to front): sky, sun, circle content, mountain, hills, rocks, forest, UI.
The circle content (photos / text) sits between the sun and the mountain, so the hills hide its
bottom exactly like the artwork. Only the inside visuals slide (Swiper); the circle stays.

## Frames -> screens
| Node | Screen |
|---|---|
| 275:1010 | landing (4 rocks) |
| 275:1340 | circle open, no content yet (caption waits below the screen at y 1130) |
| 275:1067 / 1146 / 1194 / 1242 / 1292 | Sansari Jeev, slides 1-5 (photo + caption 652,840 615x193) |
| 278:1416 | Sukshma and Badar, empty circle |
| 278:1396 / 1496 / 1544 / 1592 / 1640 | Sukshma and Badar text slides 1-5 (55px) |
| 281:1716 / 281:1696 / 281:1787 | Panchendriya (empty / Sangni / Asangni) — parents of the nodes 281:1706 / 281:1797 |
| 281:1863 / 281:1842 | Paryapta and Aparyapta (empty / text + Summary) |
| 281:1943 | table |

## Assets (`assets/images/types/`)
`scene/` sky, sun (svg), sun-white (svg), mountain, hills (+ zoomed svg), rock, grass, big-rock, forest;
`sansari/1-5.png`, `panchendriya/1-2.png` (circle photos with ring); `controls/arrow-prev|next.svg`.
Shared: `common/arrow-button.png`, `common/table-icons/`, rings and tab discs are CSS (`shapes.css`).

## Fonts
Poetsen One (titles), Passion One (body, captions, table, rock labels), Momo Trust Display (tab numbers).
