# characteristics.html — Build Instructions

Source: Jeev Tatv — file key `pw95uivDeZb1DeQcgfq1yy`
Base frame size: **1920 x 1080** (px -> vw divides by 1920)
Base template: `basic-template.html` — content goes in `.main-container > .stage`

**STATUS: built (fonts blocked — see 0.2)**

---

## Navigation

← from: `index.html` (bubble "Characteristics of Jeev")
→ to: `index.html` via the home button. Side tabs 2/3/4 point to pages not provided yet (`#`).

Four Figma frames = four slides of ONE Swiper slider (`.points-swiper`):

| Slide | Frame | Node |
|---|---|---|
| 1 Jeev has knowledge | POINT PAGE | 81:255 |
| 2 Jeev possesses Praan | POINT PAGE | 101:61 |
| 3 Jeev experiences happiness and sorrow | POINT PAGE | 101:1139 |
| 4 Jeev are classified into 2 types | POINT PAGE | 101:1496 |

Prev arrow hidden on slide 1, next arrow hidden on slide 4 (Swiper disabled class).
The rocks + tree-trunk scene (node 101:1508) is intentionally NOT built (removed on request).

---

## 0. Assets

### 0.1 — Images

| File | Layer / use |
|---|---|
| sky-clouds.png | `idu2Asset 50 1` |
| circle-sun-large.png | `Ellipse 1` 795 circle (SVG -> PNG) |
| hills-back.png | layer `4` |
| trees-mid.png / foliage-front.png | layers `5` / `6` |
| top-foliage.png | `Asset 56 1` (+ mirrored copy `top-foliage-flip.png` for `Asset 56 2`) |
| arrow-next.png / arrow-prev.png | `Group 3` / `Group 4` |
| home-button.png | `home button` |
| tab-circle-1..4.png | side tab number discs |

Not built (parked off-canvas at y>1083, hidden): pond group `3`, bubbles, lotuses.

### 0.2 — Fonts

| Family | Used for | File in /fonts/ |
|---|---|---|
| Protest Strike | slide text 48 | `ProtestStrike-Regular.ttf` — MISSING |
| Poetsen One | title plate 55 | `PoetsenOne-Regular.ttf` |
| Passion One | tab labels 32/36 | `PassionOne-Regular.ttf` |
| Momo Trust Display | tab numbers 36 | `MomoTrustDisplay-Regular.ttf` — MISSING |

Language pill: the shared global `#langSelect` is kept (project rule: never touch), so it keeps the template look rather than the Figma white pill.

---

## 1. Palette

```
--slide-text:   #b75630   slide copy
--title-text:   #b82521   title plate text
--tab-label:    #4d4d4d   side tab labels
```

---

## 2. Structure

```
.stage
├── img.stage-spacer 1920x1080
├── .layer-sky
├── .points-circle (circle img + .swiper.points-swiper, clipped round)
├── .layer-hills
├── .layer-trees  .layer-foliage  .top-foliage x2
├── .title-plate
├── .home-btn  .arrow-prev  .arrow-next
└── .side-tabs (4 tabs, tab 1 active/expanded)
```

---

## 3. Frame 81:255 — slide 1

  3.1- circle 795 at (563,280)
  3.2- slide text Protest Strike 48 (2.5vw, line-height 3.0208vw), `#b75630`, centered, text centre y=625 (52.5 above circle centre); slide pitch ~995px
  3.3- title plate 792x103 at (564,112), radius 72, radial cream gradient, text Poetsen One 55 `#b82521`: "1. Characteristics of Jeev"
  3.4- home 80x72 at (66,44); next arrow 107 at (1448,561); prev arrow 107 at (364,561)
  3.5- side tabs 310x76 at x=1610, y=387/477/567/657; active tab 1 expanded to show label
  3.6- on click next/prev -> Swiper slide; home -> `index.html#home`

## 4. Frames 101:61 / 101:1139 — slides 2, 3: same scene, text strip moved one pitch each.

## 5. Frame 101:1496 — slide 4: slide-4 text box 818 wide wraps in 4 lines (rocks scene omitted).

## 6. Open questions

1. Pages for tabs 2–4 (Praan, Paryapti, Types of Jeev) not supplied.
2. Rocks/tree-trunk scene removed on request.
3. Hindi / Gujarati copy for all text (English placeholders used).
4. Font files for Protest Strike and Momo Trust Display (not downloaded yet).

---

## Update: new Figma layout (rectangular video box)

- The cream circle slider is gone. The Characteristics page is now: sun (static) then overlay.
- **Sun** (`.sun`, the original 795px circle at 563,280) stays at its original position, no animation. 0.6s after load `.stage.is-ready` is added and the **overlay** (title, home, video box, text box, arrows, left shortcuts) fades in over 0.9s.
- **Video box** (`.visual-box`, Figma VIDEO 762:7932, 811x586 at 555,231): Swiper of `assets/videos/characteristics/1..4.mp4`. Active slide `preload="auto"` and plays, the rest `preload="none"` and paused.
- **Text box** (754:7039, 797x177 at 562,864): second Swiper driven by the video Swiper (controller).
- **Title** (101:51) now at top 55px; **arrows** 107px at x 471 / 1448, y 486; **home** 80x72 at 66,44.
- **Point shortcuts** (767:8715) moved to the LEFT edge: 4 tabs 310x76, gap 8, from y 376. Active tab expanded; the others slide out on hover.
