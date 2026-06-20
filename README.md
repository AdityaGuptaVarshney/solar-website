# SOLARA — Solar Landing Page (Tesla-style layout)

A faithful recreation of the tesla.com/solarpanels **layout and visual style** —
full-screen video hero followed by stacked full-bleed panels (heading at top,
feature columns + paired CTA pills at the bottom), a 4-slide "Sleek & Durable"
carousel, a night "grid-down" backup section, an app section, a process section,
and a final order CTA — rebuilt in **React + Vite** with **all-original copy** for
the SOLARA brand. No Three.js.

## ⚠️ Media / assets notice (read before any real use)

The image and video URLs currently point at **Tesla's CDN**
(`digitalassets.tesla.com`). They are **Tesla's copyrighted, trademarked assets**
and are referenced here only to reproduce the layout for preview. **You must
replace every URL with your own or properly-licensed photography and video before
any public or commercial use** — using Tesla's media/branding on a real business
site is infringement, and the hotlinks may also stop working at any time.

All asset URLs are centralized in **`src/data/content.js`** (the `MEDIA` / `img()`
helpers and the `*.media` / `*.video` fields). Swap them there in one place. The
expected slots, with responsive desktop / tablet / mobile variants:

```
hero    video + poster
save    full-bleed photo
sleek   4 carousel slides
install full-bleed photo
grid    full-bleed photo (night)
app     full-bleed photo (app)
power   full-bleed photo
end     full-bleed photo (final CTA)
```

## Getting started

```bash
npm install
npm run dev        # http://localhost:5173

npm run build      # production build to dist/
npm run preview    # serve the build

# Verify in headless Chrome (console errors + mobile overflow + screenshots)
npm run preview &
npm run shoot http://localhost:4173
```

`npm run shoot` drives Chrome via the DevTools Protocol (Puppeteer): captures
console/page errors, checks each breakpoint for horizontal overflow, and writes
desktop / tablet / mobile + per-section screenshots to `.shots/`. It auto-detects
system Chrome/Edge (override with `PUPPETEER_EXECUTABLE_PATH`).

## Editing content

All copy lives in **`src/data/content.js`** — headings, intros, feature columns,
carousel slides, CTAs, nav, and footer links. Each section is data-driven:

- `Hero` → `HERO`
- `Panel data={…}` → `SAVE`, `INSTALL`, `GRID`, `APP`, `POWER`, `END`
- `SleekCarousel` → `SLEEK`

Each section has a `theme` of `'dark'` (dark text, for bright photos) or `'light'`
(white text, for darker photos), which also flips the legibility scrims.

## Structure

```
src/
  components/  Header, Hero, Panel, SleekCarousel, Buttons, Footer, Reveal
  hooks/       useMediaQuery (reduced-motion etc.)
  lib/         gsap (subtle scroll reveals)
  styles/      index.css (tokens + base + buttons), sections.css (layout)
  data/        content.js (ALL copy + media URLs)
```

## Tech

React 18 · Vite 5 · GSAP (lightweight scroll reveals only). Native smooth scroll.
Font: Inter (a clean substitute for Tesla's Gotham).

_Brand and copy are original placeholders for a demo; media must be replaced (see above)._
