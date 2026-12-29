# Portfolio — Tianyu (Frontend Developer · Vue Specialist)

A single-page freelance portfolio built with **Vue 3 + TypeScript + Vite**. Editorial print aesthetic: warm paper, ink, vermilion accent, Fraunces + IBM Plex.

## Before You Deploy — Replace Placeholders

Open `src/data.ts` and replace every value marked `// TODO`:

| Field | Replace with |
|---|---|
| `site.email` | Your real email address |
| `site.github` | Your GitHub profile URL |
| `site.upwork` | Your Upwork profile URL |
| `site.fiverr` | Your Fiverr profile URL |
| `projects[0].links` | ShopAdmin live demo URL + GitHub repo URL |
| `projects[1].links` | Save & Note GitHub repo URL (install guide link) |

Also copy the real screenshots into `public/screenshots/`:

- `public/screenshots/admin-dashboard.png` ← `../demo-admin/screenshots/dashboard.png`
- `public/screenshots/ext-popup.png` ← `../demo-chrome-ext/screenshots/popup-notes.png`

## Run Locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build to dist/
npm run preview  # preview the production build
```

## Sections

1. **Hero** — positioning, key facts (UTC+8, 24h reply, async/text-first)
2. **Selected work** — two project spreads with screenshots and links
3. **Services** — five fixed-scope packages with starting prices
4. **Process** — how async, text-first delivery works
5. **Contact** — email, GitHub, Upwork, Fiverr

## Project Structure

```
portfolio/
├── index.html
├── vercel.json
├── src/
│   ├── main.ts
│   ├── App.vue                  # page sections + scroll reveal
│   ├── data.ts                  # all copy, links, projects, services
│   ├── components/ProjectFeature.vue
│   └── styles/main.css          # design tokens + all styles
└── public/screenshots/          # project images
```

## Screenshots

| Hero | Work |
|---|---|
| ![Hero](screenshots/hero.png) | ![Work](screenshots/work.png) |

| Services | Contact |
|---|---|
| ![Services](screenshots/services.png) | ![Contact](screenshots/contact.png) |

## Deploy

Vercel / Netlify / Cloudflare Pages:

- Build command: `npm run build`
- Output directory: `dist`

After the first deploy, point your domain (optional) and add the live URL to your Upwork/Fiverr profiles.

## Accessibility & Performance Notes

- Semantic landmarks, skip-free anchor navigation, visible `:focus-visible` outlines
- Respects `prefers-reduced-motion` (disables marquee, stamp spin, reveal, hover shifts)
- No runtime dependencies beyond Vue; fonts loaded via Google Fonts with system fallbacks
