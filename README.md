# Sitharth Varsan — Portfolio

A fast, dark-first personal portfolio for an AI / Data Science student. Vanilla
JS + Vite + Tailwind on the front end, with two serverless functions (AI chat
and a profile endpoint) deployed on Vercel.

**Live:** _add your Vercel URL here_

---

## Stack

| Area        | Choice |
|-------------|--------|
| Build       | [Vite 6](https://vitejs.dev) |
| Styling     | [Tailwind CSS 3](https://tailwindcss.com) + CSS custom-property design tokens |
| UI          | Vanilla JS ES modules (no framework), componentised under `src/ui/` |
| AI chat     | Vercel serverless function → Google Gemini REST API |
| Contact     | [EmailJS](https://www.emailjs.com) (client-side) |
| Hosting     | [Vercel](https://vercel.com) |

Design is **dark-first** with a light theme via `[data-theme]`, one accent
colour, glassmorphism surfaces, and an animated aurora backdrop. Every motion
effect is gated behind `prefers-reduced-motion`.

---

## Local development

```bash
npm install
npm run dev        # http://localhost:5173
```

### Scripts

| Script | Purpose |
|--------|---------|
| `npm run dev` | Start the Vite dev server with HMR |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run optimize:images` | Re-compress / resize PNGs in `public/` in place (safe to re-run) |

> The serverless functions in `api/` run on Vercel, not in the Vite dev server.
> Use `vercel dev` if you want to exercise the chat endpoint locally.

---

## Environment variables

Copy `.env.example` and set these in the **Vercel dashboard** (Project →
Settings → Environment Variables). `.env` is gitignored.

| Variable | Scope | Notes |
|----------|-------|-------|
| `GEMINI_API_KEY` | **Server only** | Secret. Used by `api/ask.js`. Never exposed to the browser. |
| `GEMINI_MODEL` | Server, optional | Defaults to `gemini-1.5-flash`. |
| `VITE_EMAILJS_PUBLIC_KEY` | Client (build) | Public by design (EmailJS public key). |
| `VITE_EMAILJS_SERVICE_ID` | Client (build) | Public by design. |
| `VITE_EMAILJS_TEMPLATE_ID` | Client (build) | Public by design. |

`VITE_*` vars are inlined at build time, so they must be present in Vercel's
build environment. If the EmailJS vars are unset, the contact form degrades
gracefully and points visitors to the email link instead.

---

## Project structure

```
api/
  ask.js            Serverless Gemini chat (rate-limited, timeout-guarded)
  profile.js        PROFILE context string shared with the chat
public/
  assets/…          Certificates (PDF), project images, tech logos
src/
  main.js           Entry: renders content, then wires interactions
  styles/main.css   Tailwind + design tokens + component/effect layers
  data/             projects, skills, certificates, journey/radar data
  ui/               nav, reveal, modal, skills, projects, certificates,
                    contact, chat, palette, effects, hero (neural canvas),
                    radar, timeline, marquee, heatmap
scripts/
  optimize-images.mjs   One-time image optimiser (sharp)
```

### Optional visual modules

These are tagged `data-module="…"` in `index.html` so they can be removed
cleanly (delete the section, its `src/ui/*.js`, its data, the nav link, and the
init call in `src/main.js`):

- `marquee` — scrolling tech-logo band
- `radar` — skills proficiency radar
- `timeline` — education / milestones
- `heatmap` — contribution-style activity grid (**mock data** — swap
  `mockYear()` in `src/ui/heatmap.js` for the GitHub contributions API)

The hero neural-network canvas lives in `src/ui/hero.js` and pauses when
off-screen or the tab is hidden.

---

## Deployment (Vercel)

1. Import the repo into Vercel.
2. Framework preset: **Vite** (or leave as-is — `vercel.json` sets the build
   command and output directory).
3. Add the environment variables above.
4. Deploy. `api/*.js` are detected as serverless functions automatically;
   `api/ask.js` is given a 30s max duration in `vercel.json`.

---

## Accessibility

- Semantic landmarks, skip link, visible focus rings.
- Form inputs have associated labels; icon-only buttons have `aria-label`s.
- Decorative layers (aurora, grain, marquee, hero canvas) are `aria-hidden`.
- Text colours meet WCAG AA contrast in both themes.
- All animation respects `prefers-reduced-motion`.
