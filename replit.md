# Art Floral Aribau

Landing page profesional para Art Floral Aribau, una floristería en Barcelona (Sarrià-Sant Gervasi). Single-page con navegación por anchors, diseño tipo lookbook premium.

## Run & Operate

- `pnpm --filter @workspace/art-floral-aribau run dev` — run the frontend (port from env)
- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite + Tailwind CSS + shadcn/ui + Framer Motion
- Fonts: Playfair Display (headings) + Inter (body) via Google Fonts
- DB: PostgreSQL + Drizzle ORM (not used for this static landing page)
- Build: Vite (CJS bundle for API, static for frontend)

## Where things live

- `artifacts/art-floral-aribau/` — the landing page React app
- `artifacts/art-floral-aribau/public/images/` — real product photos (photo-01 to photo-28)
- `artifacts/art-floral-aribau/src/pages/Home.tsx` — the main single page
- `artifacts/art-floral-aribau/vercel.json` — Vercel deploy config
- `artifacts/api-server/` — Express API server (health endpoint only for now)

## Architecture decisions

- Static frontend-only landing page — no backend needed for this use case.
- Images served from `public/images/` so Vercel can serve them as static assets.
- AI-generated images used for hero/backgrounds; real photos only in product grid.
- Vercel deployment: `vercel.json` rewrites all routes to `index.html` for SPA.
- BASE_PATH and PORT have defaults so `vite build` works without env vars (needed for Vercel).

## Product

Art Floral Aribau landing page with: hero, featured products grid, about section, visit us (map + hours), customer reviews, and contact footer. All in Spanish. Rating: 4.8★ / 44 Google reviews. Phone: +34 601 07 39 04.

## User preferences

- Language: Spanish (for copy/content)
- Deploy target: Vercel

## Gotchas

- Google Fonts @import must be the FIRST line in index.css before @import "tailwindcss".
- Real photos get `filter: saturate(0.92) contrast(1.02)` for visual consistency.
- AI images and real photos must NEVER be mixed in the same grid.
- For Vercel: BASE_PATH defaults to "/" and PORT defaults to 4173 in vite.config.ts.

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
