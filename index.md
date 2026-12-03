# index.html — Build Instructions

Source: Jeev Tatv — file key `pw95uivDeZb1DeQcgfq1yy`
Base frame size: **1920 x 1080** (px -> vw divides by 1920)
Base template: `basic-template.html` — content goes in `.main-container > .stage`

**STATUS: built (fonts blocked — see 0.2)**

---

## Navigation

← from: none (entry page)
→ to: none

Three Figma frames are **three states of one page**, driven by `data-state` on `.stage`:

| State | Frame | Node |
|---|---|---|
| `start` | START | 81:341 |
| `landing` | LANDDING PAGE | 81:59 |
| `home` | HOME PAGE | 81:1031 |

Flow: page loads in `start` -> click **Start** -> scene zooms out to `landing` -> after the zoom, lotuses bloom and the four bubbles grow out of the sun to `home` -> `.back-btn` returns to `start`.
The flow is inferred from the frames (Figma MCP exposes no prototype links) — see section 5.

---

## 0. Assets

### 0.1 — Images (all in `assets/images/`)

| File | Layer / use | Source |
|---|---|---|
| sky-clouds.png | `idu2Asset 50 1` sky | Figma PNG |
| hills-back.png | layer `4` | Figma PNG |
| pond-lotus-base.png | layer `3` (pond) | Figma PNG |
| trees-mid.png | layer `2` | Figma PNG |
| foliage-front.png | layer `1` | Figma PNG |
| sun.png | `Ellipse 1` | SVG rendered to PNG, 3x |
| water-shadow-wide / narrow.png | `Ellipse 6` / `Ellipse 7` | SVG -> PNG |
| lotus-bud-1..6.png | landing + start lotus art | vector group -> PNG, 2x, cropped |
| lotus-bloom-1..6.png | home lotus art | vector group -> PNG, 2x, cropped |
| bubble-large / medium / small.png | `Ellipse 2/4`, `3`, `5` | SVG -> PNG, 3x |
| start-button.png | `Component 1` / Mask group | SVG -> PNG |
| back-button.png | `back button` | SVG -> PNG |

Missing: none. `sky.png`, `pond.png`, `treesbg.png` were already in the folder and are untouched/unused.

### 0.2 — Fonts

| Family | Used for | File in /fonts/ |
|---|---|---|
| Passion One | "Jeev Tatv" title | `PassionOne-Regular.ttf` — **MISSING** |
| Poetsen One | bubble labels | `PoetsenOne-Regular.ttf` — **MISSING** |
| Rounded Mplus 1c Bold | "Start" | `RoundedMplus1c-Bold.ttf` — **MISSING** |

Not installed locally; CSS already points at these filenames.

---

## 1. Palette

```
--sky:          #b2f3ff    body fallback
--title-bg:     #75e0f9    start title plate
--title-bg-sm:  rgba(63,208,244,0.52)   landing/home title plate
--title-from:   #f3e45c    title gradient top
--title-to:     #c11a31    title gradient bottom (89.9%)
--bubble-text:  #b82521
--start-text:   #cc7542
```

---

## 2. Structure

```
.main-container
└── .stage[data-state]
    ├── img.stage-spacer        1920x1080
    ├── .layer-sky   .sun   .layer-hills
    ├── .layer-pond  (pond img, 2 water shadows, 6 lotuses bud+bloom)
    ├── .bubble x4
    ├── .layer-trees  .layer-foliage
    ├── .title
    ├── .start-btn   .back-btn
```

Content extent: full frame (art bleeds edge to edge) -> spacer 1920x1080, vertical % = y/1080.

---

## 3. Frame 81:341 — start

  3.1- sky 1972x1070 centered at 3126 wide: left `-603`, top `-308`, w `3126`
  3.2- sun 724: left 598, top 356
  3.3- hills-back: left -1154.1, top -627 (img top), w 4299
  3.4- pond group: w 4201.24, left -1104.62; lotuses and water shadows scale with it
  3.5- trees-mid w 3221 left -639.1 top -378; foliage-front w 3264 left -676.1 top -378
  3.6- title plate 778x189 at (571,105), radius 72, `#75e0f9`, text Passion One 128, line-height 146.8
  3.7- Start button 188x158 centered at (866,460); label Rounded Mplus 1c Bold 48, `#cc7542`
  3.8- on click of Start -> state `landing`

## 4. Frame 81:59 — landing

  4.1- sky w 1972 at (-26,5); sun 347 at (787,446); hills-back w 1992 at (0,-1)
  4.2- pond w 1992 at (0,-1); trees-mid w 1948 at (-1,0); foliage-front w 1978 at (-31,0)
  4.3- title 424x103 at (748,148), text 75
  4.4- bubbles collapsed to ~20px near (916..1004, 878..908), labels 1px (grow in `home`)

## 5. Frame 81:1031 — home

  5.1- same layers as landing; title top 122; lotus art swaps bud -> bloom
  5.2- bubbles (Poetsen One `#b82521`): Characteristics of Jeev 240 at (513,316) text 28; Praan 160 at (858,271) text 28; Paryapti 204 at (952,454) text 36; Types of Jeev 240 at (1168,262) text 28
  5.3- back button 51.66 at (76,55) -> state `start`

## 6. Open questions

1. Click targets / transitions are not in the Figma data; Start -> landing -> home auto-advance is assumed. Confirm.
2. Hindi and Gujarati copy for: Jeev Tatv, Characteristics of Jeev, Praan, Paryapti, Types of Jeev, Start. English is used as placeholder in those spans.
3. Do the bubbles link anywhere?
4. Font files (0.2).
