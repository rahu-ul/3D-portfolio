# Rahul Sharma — Portfolio ("Engineering in Motion")

A recruiter-first portfolio with one restrained 3D moment: a sculpture of modular metal components (a tiny distributed system) with a warm "request" packet travelling through it. Everything essential is plain HTML you can read by scrolling; no 3D object ever has to be touched.

## Stack
React 19 · TypeScript · Vite · Three.js via React Three Fiber + Drei · plain CSS design system (`src/styles/tokens.css`).
No animation library: reveals use CSS + IntersectionObserver, so there is nothing extra to ship.

## Commands
```bash
npm install            # install
npm run dev            # local dev server
npm run build          # typecheck + production build to dist/
npm run preview        # serve the production build
npm run lint           # ESLint
npm test               # Vitest (LRU cache, mini KV engine, page smoke test)
```

## Deploy to Vercel
1. Push this folder to a GitHub repo (replacing the old portfolio repo is fine).
2. In Vercel: **Add New → Project → import the repo**. Framework preset: Vite (also set in `vercel.json`). Deploy.
3. If you add a custom domain, update the URL in `index.html` (canonical, `og:*`, JSON-LD), `public/robots.txt`, `public/sitemap.xml` and `src/config/site.ts`.

## Structure
```
src/config     identity, links, navigation (single source of truth)
src/data       projects, metrics, skills (all verified against the resume)
src/sections   Hero, Impact, Work, Lab ("Under the Hood"), About, Skills, Contact
src/viz        RapidKV pipeline, terminal, cache-aside, cache lab, Shopora map
src/scene      lazy WebGL scene, SVG poster fallback
src/lib        LRUCache and MiniKv (tested logic behind the interactive demos)
src/hooks      media queries, in-view, scroll-spy, WebGL detection
src/styles     tokens, base, layout, hero, work, sections
```

## Behaviour notes
- **3D loading:** the three.js chunk (~260 kB gzip) loads after the page is idle, never blocks first paint, and is not preloaded. An SVG poster fills the space until it is ready.
- **Fallbacks:** no WebGL or a GL error → poster stays. `prefers-reduced-motion` → a single still frame, no float/parallax/reveals. Touch devices drift slowly instead of following the cursor. Rendering pauses when the hero is off screen or the tab is hidden, and pixel ratio adapts to frame rate.
- **Honesty:** the terminal and cache lab are in-browser simulations and are labelled as such. Latencies replay the measured PlayHub values (244.71 ms / 23 ms). Shopora shows no scale metrics, because the real data is still small.
- To edit content, change files in `src/data` and `src/config`.
