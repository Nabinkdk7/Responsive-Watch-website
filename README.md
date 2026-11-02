# Responsive Watch Website — Entus

A premium, fully responsive landing page for a luxury watch store, built with **plain HTML, CSS and vanilla JavaScript** — no frameworks, no build step.

## Highlights

- **High-quality imagery** — modern, high-resolution watch photography (see [IMAGE_LICENSES.md](IMAGE_LICENSES.md)), with `width`/`height` set to prevent layout shift and `loading="lazy"` below the fold.
- **Mobile-first responsive design** — fluid `clamp()` typography, CSS Grid/Flexbox layouts, and breakpoints at 620 / 780 / 861 px.
- **Premium visual system** — custom properties (CSS variables) for the full palette, Playfair Display + Inter pairing, gold accent styling, dark highlight band and promo panel.
- **Smooth, accessible interactions** — scroll-reveal animations via `IntersectionObserver` that fully respect `prefers-reduced-motion`; mobile menu with proper `aria-expanded`/`aria-hidden` state, outside-click close, and 44 px touch targets.
- **Cross-browser** — vendor-prefixed `backdrop-filter`, standard flex/grid with safe fallbacks, no experimental APIs.

## Structure

```
├── index.html          # Semantic, accessible markup
├── style.css           # Mobile-first design system
├── main.js             # Nav toggle, header shadow, scroll reveal
└── images/             # Optimized JPG + SVG assets
```

## Run locally

No build required — open `index.html` in a browser, or serve the folder:

```bash
npx serve .
```

## Image credits

All photography is sourced under the [Unsplash License](https://unsplash.com/license) — free for commercial and personal use, no attribution required. Full asset list in [IMAGE_LICENSES.md](IMAGE_LICENSES.md).
