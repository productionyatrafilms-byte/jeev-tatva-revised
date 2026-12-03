# praan.html — Build Instructions

Source: Jeev Tatv — file key `pw95uivDeZb1DeQcgfq1yy`
Base frame size: **1920 x 1080** (px -> vw divides by 1920)
Base template: `basic-template.html` — content goes in `.main-container > .stage`

**STATUS: built**

---

## Navigation

← from: `characteristics.html` side tab 2 (and tab 2 on every page)
→ to: `index.html#home` via the home button; tabs 1 -> `characteristics.html`, 3/4 -> not provided (`#`).

16 Figma frames = ONE page in three phases, driven by `data-state` on `.stage`:

| State | Frames | Notes |
|---|---|---|
| `intro` | 118:75 | zoomed in, meditating figure in the sun |
| `types` | 118:438 | zoomed out, "2 Types of Praan" with two pills + chevron |
| `slides` | 128:204 … 141:1155 (14 frames) | Swiper, one slide per frame |

Slides (14): 1 Touch (128:204), 2 Taste (135:291), 3 Smell (135:340), 4 Vision (135:389), 5 Hearing (135:438), 6 Man Bal (135:536), 7 Vachan Bal (135:591), 8 Kaay Bal (135:646), 9 Shwasoshwas (135:701), 10 Ayushya (135:756) — title "1. Dravya Praan"; 11 Darshan (141:1035), 12 Gyan (141:1075), 13 Charitra (141:1115), 14 Virya (141:1155) — title "2. Bhaav Praan".

Flow (inferred, no prototype data): load in `intro` -> auto after 2.4s -> `types` -> click chevron or "1. Dravya Praan" (slide 1) or "2. Bhaav Praan" (slide 11) -> `slides`.
Prev arrow hidden on slide 1, next arrow hidden on slide 14.

---

## 0. Assets (assets/images/)

| File | Use |
|---|---|
| sky-orange.png | `idu2Asset 50 1` |
| hills-orange.png | `Asset 60 1` |
| leaves-intro.png | `Asset 59 1` (intro/types only) |
| ground-leaves.png | `Asset 58 1` |
| sun-disc.png, grass-silhouette.png, chevron-down.png | SVG -> PNG |
| praan-<name>.png x14 | slide photo circles (include glow ring, 920x920 box over an 802 circle) |
| arrow-next/prev, home-button, tab-circle-1..4 | shared with characteristics page |

Fonts: Poetsen One, Passion One, Momo Trust Display (all already in /fonts/).

---

## 1. Palette

```
--praan-title:   #b82521   cream plate title
--praan-intro:   #940e5b   intro copy
--praan-types:   #a73831   "2 Types of Praan"
--praan-caption: #b75630   Dravya captions
--praan-caption-light: #fff0c3   Bhaav captions + coral title text
--pill-bg: #7e1451   --pill-border: #ff8b84
--coral-plate: rgba(212,90,69,0.72)  --coral-border: #fff4d2
```

---

## 2. Structure

```
.stage[data-state]
├── img.stage-spacer 1920x1080
├── .layer-sky  .sun  .layer-hills
├── .photo-swiper (14 slides, each .photo-circle)
├── .layer-leaves  .layer-grass  .layer-ground
├── .intro-text  .types-heading  .pill-dravya  .pill-bhaav  .chevron
├── .title-cream  .title-coral  .caption x14
├── .arrow-prev  .arrow-next  .home-btn  .side-tab x4
```

## 3. Geometry per state

Sky A(-470,-241,2871) B(-31,0,1982) C(-299,-194,2526); sun A(659,343,601) B(771,572,363) C(554,222,802); hills A(-447,538,2817) B(-71,560,2072) C(-1057,433,4024); ground A(-346,450,2613) B(-87,400,2094) C(-10,442,1930); grass A(-250,904,2420) B(-10,764,1939) C(-10,763,1939).
Titles: cream plate A(658,38,602x148, 70px) B(762,78,396x103, 55px); coral plate C(564,78,792x103, border 6).
Pills 320x78: A(-447,485)/(1914,482) -> B(360,482)/(1239,482). Chevron B(934,883,58).
Arrows C: prev (364,486), next (1448,486). Captions Dravya centre y 962 (Passion One 48 `#b75630`), Bhaav centre y 940 (`#fff0c3`).

## 4. Open questions

1. Interactions are inferred (no prototype data).
2. Hindi/Gujarati copy for every text (English placeholders).
3. Pages for side tabs 3 and 4.
4. Glow around the sun in `types` state (SVG-only insets) not reproduced.

---

## 5. Added frames (second batch)

| State | Frame | Notes |
|---|---|---|
| `menu` | 118:572 | Chevron on the types screen slides the dark vignette up (`dark-vignette.png`) while the ground/grass/leaves move out the top. Pills "Characteristics" (106,501) and "Praan and Jeev" (1515,493), 308x74. |
| `chars` | 209:12794, 219:821, 219:899, 219:976 | Second Swiper (`.chars-swiper`), title "Characteristics", own arrows at (236,486) / (1576,486). Prev arrow on slide 1 returns to `menu`; next hidden on slide 4. |
| `jeev` | 227:1062 | Title "Praan and Jeev" (690,44,540x103), big sun + meditator, bigger leaves (-362,401,2644). |
| `table` | 235:976 | Chart slides up from y=1090 to y=162 (auto after 1.8s from `jeev`). 6 columns x 10 rows + totals, built as absolutely positioned text with exported grid lines. |

Flow: types -> (chevron) -> menu -> "Characteristics" -> chars; menu -> "Praan and Jeev" -> jeev -> (auto) -> table.

Open: auto-advance from `jeev` to `table`, and no way back from `jeev`/`table` except the home button, are assumptions.
