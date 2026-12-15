# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this repo actually is

A single static single-page personal portfolio site for Ahashan, living in **`portfolio/`** (the only workspace). It has no backend: the contact form posts to a formsubmit.co endpoint and the chatbot (`src/components/Chatbot.tsx`) is rule-based keyword matching, not an LLM. Vercel builds and deploys the portfolio (`vercel.json`).

> The old monorepo scaffolding (Express API server, Drizzle/Postgres DB layer, OpenAPI codegen `lib/*` packages, `artifacts/`, `scripts/`, replit files, `attached_assets/`) has been **removed** — the repo is now just the portfolio app under a thin root workspace.

## Package manager: npm

Driven by **npm workspaces** — root `package.json` has `"workspaces": ["portfolio"]`, there's a committed `package-lock.json`, all root scripts shell out to `npm`, and Vercel runs `npm install`. Use `npm`.

## Commands

Run from the repo root:

```bash
npm run dev        # start portfolio dev server (PORT=3000, base "/")
npm run build      # vite build -> portfolio/dist/public
npm run typecheck  # tsc -p portfolio/tsconfig.json --noEmit
npm run serve      # vite preview
```

These delegate to the `portfolio` workspace (`npm run --workspace portfolio <script>`).

There is **no test runner and no linter configured** in this repo — do not assume `npm test` or eslint exist. Verification is typecheck + build.

## BASE_PATH / routing gotcha

The site can be served under a base path via the `BASE_PATH` env var (`vite.config.ts` reads `process.env.BASE_PATH`, default `/`). Both Vercel and GitHub Pages (the repo is the user-site `mr-ahabib.github.io`, served at root) deploy at `/`, so no base-path override is needed. This flows through two places that must stay in sync:
- Vite's `base` option (asset URLs).
- Wouter's router base in `App.tsx`: `<WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>`.

The recent commit history ("path fixed") is entirely about getting this base-path config right for Vercel. When touching routing or deploy config, verify both the Vite base and the Wouter base together.

## Portfolio architecture

- The site is a **research portfolio** (converted from a developer portfolio in Dec 2026). Single route (`/`) rendering `src/pages/Portfolio.tsx`, which composes ordered section components from `src/components/sections/`: Hero, About, Research (interests), Publications, Experience, Projects ("Applied systems"), Education, Skills, Honours, Contact — plus `layout/Navbar`, `layout/Footer`, and the floating rule-based `Chatbot`.
- **Content is hardcoded inside the section components and the Chatbot's `getResponse`.** Shared links, research-interest labels and Google Scholar metrics live in `src/lib/profile.ts` (`CITATIONS`, `METRICS_AS_OF` — update both when Scholar changes). The publication list in `sections/Publications.tsx` mirrors the Google Scholar profile; the Hero metrics and the Chatbot's publication answer must be kept in sync with it by hand.
- `components/Logo.tsx` is the site logo, chosen by the user from a sheet of options: a "neural chip" mark (a chip whose side pins fan out to network nodes, drawn with strokes in `currentColor`) beside the stacked AHASHAN / HABIB wordmark in Space Grotesk. `public/favicon.svg` is a simplified version of the same mark; change the two together.
- `components/ProfileLinks.tsx` is the single list of external profiles (Google Scholar, Semantic Scholar, ORCID, LinkedIn, GitHub), reused by Hero, Contact and Footer. Add or change a profile there.
- **Copy tone:** the user wants the text to read as written by a person, not AI — short plain first-person sentences, concrete facts, no em-dash flourishes or marketing phrasing.
- `components/Section.tsx` provides the shared `Section` wrapper (sticky label column + content) and the `Reveal` fade-in. New sections should use it.
- UI is **shadcn/ui (new-york style)** in `src/components/ui/` over Radix primitives. `components.json` defines aliases; `@/*` → `src/*`.
- Styling is **Tailwind CSS v4** (via `@tailwindcss/vite`, no `tailwind.config.js`). Theme tokens are HSL CSS variables in `src/index.css`.
- Animations use **framer-motion** (subtle fades only). React 19, Vite 7, wouter for routing. `lenis` and `recharts` remain in `package.json` but the page no longer uses them directly.

## Design system (visual conventions)

The look is **light, professional, academic** — ink on warm paper with a single deep-blue accent. The earlier dark neon/cyberpunk design (terminal hero, particle background, HUD cut corners, bug game, mascot, splash screen) was removed at the user's request; do not reintroduce it.

- **Theme:** light only. `next-themes` is forced to `light` in `App.tsx`; tokens are defined once on `:root` in `index.css`. Use tokens (`bg-card`, `text-foreground`, `border-border`, `text-primary`…), not hardcoded colours.
- **Full-width layout:** every band uses `.container-wide` (fluid gutters, capped at 1840px) so content spans the screen — do not add `max-w-6xl`/`max-w-7xl` page containers. Keep prose readable by splitting wide areas into columns rather than letting lines run long.
- **Fonts:** **Source Serif 4** (`--font-display`, headings), **Inter** (`--font-sans`, body), **JetBrains Mono** (`--font-mono`, small meta labels and dates).
- **Utilities in `index.css`** (prefer these): `.container-wide`, `.eyebrow` (mono uppercase kicker), `.chip`, `.link`, `.card` / `.card-hover`, `.btn` + `.btn-primary` / `.btn-outline`, `.band-dark`, `.text-gradient`, `.marker`.
- **Section pattern:** `Section` with a numbered eyebrow, serif title, optional lead and an outlined ghost numeral on the left; content on the right as `.card`s.
- **Navy bands:** `.band-dark` re-points the colour tokens, so anything token-styled inside turns dark automatically. Used for the hero metrics band and the Contact section (`<Section dark>`), which runs into the navy footer. Keep it to those; the page is otherwise light.
- **Accents:** blue→azure gradient is used sparingly (`.text-gradient` on the hero name, `.btn-primary`, research icon tiles); `.marker` underlines key phrases in the hero.
- **Hero photo:** a plain 4:5 framed photo with a one-line caption under it. The user chose this from a sheet of options after finding a tilted gradient backing card with floating info cards odd, so do not tilt it or float things over it.

## TypeScript

`portfolio/tsconfig.json` is a standalone config (es2022, bundler resolution, `strict`, `noEmit`, `@/*` → `src/*`). Typecheck with `npm run typecheck` (→ `tsc -p portfolio/tsconfig.json --noEmit`); bundling is done by vite/esbuild, not `tsc`.
