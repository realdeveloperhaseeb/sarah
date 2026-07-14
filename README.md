# Nimble Penguin — website

An improved, animated rebuild of [nimblepenguin.com](https://www.nimblepenguin.com/) —
Advisory · Coaching · Consulting.

Built with **plain HTML, CSS and JavaScript** (no build step, no frameworks).

## What's inside

| File | Purpose |
|------|---------|
| `index.html` | All page markup |
| `styles.css` | Design system, layout, animations |
| `script.js` | Nav, scroll reveals, counters, tabs, 3D tilt, testimonial carousel |
| `assets/` | Brand logo, hero, secondary and headshot images |

## Design

- **Palette** (sampled from the brand logo): navy `#1a3a82`, bright blue `#017cc1`, on white.
- **Fonts**: Montserrat (display) + Poppins (body) — the same families as the source site.

## Enhancements over the original

- Animated gradient-mesh hero with floating badges and count-up stats
- Scroll-progress bar and cursor glow
- Scroll-reveal animations throughout (IntersectionObserver)
- Interactive **tabs** for "Who I work with"
- Responsive **service grid** with hover accents
- Auto-playing, swipeable **testimonial carousel** with dots
- 3D tilt cards, industry marquee, animated FAQ accordion
- Fully responsive + `prefers-reduced-motion` support

## Run locally

Just open `index.html` in a browser, or serve the folder:

```bash
npx serve .
```

## Deploy

Static site — deploys to Vercel as-is (no configuration needed).
