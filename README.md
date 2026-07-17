# Cadence — Agentic CRM Landing Page

A single-page marketing site for **Cadence**, a fictional agentic CRM company. Built with plain HTML, CSS, and JavaScript — no frameworks, no build step — and deployable to Vercel as a static site.

## Design

"Command deck" aesthetic: editorial **Fraunces** serif typography on deep onyx, acid-chartreuse accents, **Space Mono** for data details, film-grain overlay, and a floating agent-dashboard mockup with live sparklines.

- Hero with animated agent command-deck and rotating fleet feed
- Logo marquee, problem/solution "shift" cards with animated strikethrough
- Four-agent fleet cards (Prospector, Nurturer, Scribe, Sentinel)
- Count-up proof metrics, testimonial, 3-step how-it-works
- Angled ticker band, 3-tier pricing, email-capture CTA with validation
- **Dual theme**: onyx (dark) ⇄ paper (light), persisted to `localStorage`
- Scroll-progress bar, IntersectionObserver reveals, `prefers-reduced-motion` support, responsive down to mobile

## Run locally

No dependencies. Serve the folder with any static server:

```bash
npm start          # python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Deploy to Vercel

Zero-config — the repo deploys as a static site. `vercel.json` adds security headers and immutable caching for `css/` and `js/` assets.

```bash
npx vercel          # preview deploy
npx vercel --prod   # production
```

Or import the repo in the Vercel dashboard; it will be detected as "Other" with no build command and the repo root as the output directory.

## Structure

```
index.html      all page markup (semantic sections, inline SVG icons)
css/styles.css  design tokens (onyx/paper themes), layout, animations
js/main.js      theme toggle, reveals, count-ups, feed rotation, form validation
vercel.json     headers + caching rules
```
