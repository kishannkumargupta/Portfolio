# Kishan Kumar Gupta — Portfolio

Personal portfolio website for Kishan Kumar Gupta, Software Engineer & GenAI
Engineer. A single-page site built with plain **React + Vite + TypeScript +
Tailwind CSS** — no server-rendering framework, no router, no unused UI
library. Every file in `src/` is something the site actually uses.

## How it's put together

- `index.html` — the single HTML page. Has the `<head>` tags (title,
  description, favicon, fonts) and one `<div id="root">` that React mounts into.
- `src/main.tsx` — the entry point. Finds `#root` and renders `<App />` into it.
- `src/App.tsx` — the top-level component. Renders the background, navbar,
  and every section (Hero, About, Experience, Projects, ...) in order, wrapped
  in a small error boundary so one broken section can't blank the whole page.
- `src/components/portfolio/` — one component per section of the page.
- `src/data/portfolio.ts` — all the actual content (name, experience,
  projects, links, skills). Edit this file to update what the site says.
- `src/hooks/use-portfolio.ts` — two small custom hooks: `useTypewriter`
  (the animated hero text) and `useReveal` (fade-in-on-scroll effect via
  `IntersectionObserver`).
- `src/styles.css` — Tailwind + the site's color theme.

There is no routing library — it's one page, so `App.tsx` just renders every
section directly. There's no state-management library — the components only
use React's built-in `useState`/`useEffect`.

## Development

You need Node.js installed.

```sh
npm install
npm run dev
```

## Build

```sh
npm run build      # outputs a static site to dist/
npm run preview    # preview that build locally
```

## Deployment

This builds to a plain static `dist/` folder — deploy it anywhere that
serves static files (Netlify, Vercel, GitHub Pages, etc.). On Netlify:
connect the GitHub repo, set the build command to `npm run build` and the
publish directory to `dist`.

## Resume file

Put your resume PDF at `public/resume.pdf` — the "Download Resume" buttons
already link to `/resume.pdf`, so it'll work automatically once the file is
there.
