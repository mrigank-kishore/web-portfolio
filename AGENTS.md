# AGENTS.md

## Purpose
This repository contains a statically exported Next.js 14 portfolio site for Mrigank Kishore Varma. Agents working here should preserve the portfolio's core goals:

- Keep the site professional, concise, and work-led: judge by the work, not by titles or years.
- Maintain compatibility with GitHub Pages static hosting.
- Prefer small, targeted edits over broad redesigns unless explicitly requested.

## Stack
- Next.js 14 App Router
- React 18
- TypeScript
- Tailwind CSS
- `next-themes`
- GitHub Pages deployment via static export

## Project Layout
- `src/app/`
  - App shell, metadata, global styles, and the home page entrypoint.
- `src/components/`
  - Shared components, and the home page in `home/`.
- `src/data/profile.ts`
  - Main in-app profile content source used by the UI.
- `REQUIREMENTS.md`
  - Site requirements and public background on the owner, with sources. Public repo: never add private career details.
- `TODO.md`
  - The backlog. Tick items off here when they ship.
- `docs/portfolio-plan.md`
  - The agreed v2 plan: positioning, structure, content inventory and phases.
- `.github/workflows/deploy.yml`
  - GitHub Pages build and deploy workflow.

## Case Studies, SEO and Analytics
- Case studies live in `src/data/case-studies.ts` and render at `/work/<slug>/`. A project card links to its case study only when one exists.
- Diagrams are SVG in `src/components/diagrams/Diagram.tsx`, drawn with the theme's CSS variables. Keep them generic: no employer names, products or screenshots.
- Social preview images are generated into `public/og/` by `scripts/generate-og.mjs` before every build (`prebuild`). They're build output and are gitignored. The script needs Node 22.18+.
- `src/app/sitemap.ts` and `robots.ts` list every page; add new routes there.
- Analytics is GoatCounter (cookie-less), switched on by `site.analytics.goatcounterCode` in `src/data/site.ts`. An empty value turns it off.
- Published Medium articles come from `src/data/medium-feed.json`, refreshed by `scripts/fetch-writing.mjs` before every build and by the weekly scheduled CI run. The script keeps older articles and leaves the file alone if Medium can't be reached. Only upcoming or non-Medium writing goes in `profile.writing`.
- Don't write "what I'd do differently" sections for the owner: that has to be in their own words.

## Home Page, Personality and Build Data
- The home page lives in `src/components/home/`, with its words in `src/data/stories.ts` and its styles in `home.css`. Each system is a drawing that stands on one orange line: an outline is still an idea, a solid shape is running.
- Drawings are server-rendered finished. `StoryPlayer.tsx` then rewinds each one, plays it once while it is in view, and lets people drag the handle, use the arrow keys or press a caption (`engine.ts`). What moves is in `scenes.ts`, and the numbers the server and browser share are in `geometry.ts`. With reduced motion or no scripts, the drawings stay finished.
- The previous home page (`Hero`, `MetroMap`, `Work`, `WhatIDo`, `Labs`, `Writing`, `About` and `AskMyWork` in `src/components/`) is kept but not used. The line colours below still apply to the case studies.
- The previous hero is a metro map (`src/components/MetroMap.tsx`) drawn from `src/data/metro.ts`: lines are areas of work, stations are real work and link to evidence, and every line ends at "In production". Current work is a station marked `now`, never the terminus. Phones get the list version.
- Each area of work keeps its line colour everywhere (map, *What I do*, Work rows, case-study routes): use `lineColor()` from `metro.ts` and the `--line-*` variables. Line colours are for lines and markers, never text; teal `--accent` stays for links, buttons and "now".
- `CommandPalette.tsx` (Ctrl/⌘ + K) and `BlueprintMode.tsx` (Konami code) are client components. Blueprint mode labels anything with a `data-bp` attribute; add one to new sections.
- `src/data/activity.json` ("Last shipped" and build date) and `src/data/medium-feed.json` are refreshed by scripts before every build. `public/favicon.ico` and `public/og/` are generated, not committed.
- `/resume/` is generated from the same data; keep it free of titles, years and the phone number.

## Source Of Truth
Site content lives in `src/data/`: `profile.ts` is the main source, with case-study pages in `case-studies.ts`, the home page stories in `stories.ts`, the menu in `site.ts` and the metro lines in `metro.ts`. The same facts can appear in more than one of these, so update them together.

Content comes from the LinkedIn profile, `docs/portfolio-plan.md` and dates the owner has confirmed. The old resume PDF was removed because it was out of date. Its work-led replacement is the generated `/resume/` page.

## Content Rules
- Follow `docs/portfolio-plan.md`.
- No job titles in the timeline and no years-of-experience figure anywhere. Describe what was built or led.
- Timeline periods use the dates on the owner's LinkedIn profile.
- No phone number on the site.
- Current-employer work is described as a pattern only: no product, repo or customer names and no internal numbers without written approval.
- The 2026 startup stays unnamed.
- Keep tone executive, credible, and outcome-focused.
- Prefer measurable impact over vague claims.
- Do not invent certifications, employers, dates, or metrics.
- Preserve the overall one-page portfolio flow unless a structural redesign is requested.

## UI Rules
- Maintain responsiveness for mobile and desktop.
- Preserve dark/light theme support.
- No hide-until-scroll animations: all content must be visible in the static HTML. Keep motion to the home page stories and small hover and transition effects, and respect reduced-motion settings.
- Page sections are server components. The only client components are `Navigation.tsx`, `CommandPalette.tsx`, `BlueprintMode.tsx`, `AskMyWork.tsx`, `PrintButton.tsx`, `theme-provider.tsx`, and in `home/`: `Header.tsx`, `Ask.tsx`, `StoryPlayer.tsx` and `drawings/Bill.tsx`. Prefer native HTML (such as `<details>`) over client state.
- Use the CSS variables and component classes in `src/app/globals.css` (`.card`, `.tag`, `.btn-primary`, `.section-title`) rather than one-off colours.
- Reuse existing visual patterns before introducing new ones.
- Avoid generic filler content and placeholder percentages unless they are meaningful.

## Static Export Constraints
This app is configured for GitHub Pages in `next.config.js` with:
- `output: 'export'`
- `trailingSlash: true`
- `images.unoptimized: true`

The site is served from the custom domain `portfolio.migbuilds.com` at the root path, so there is intentionally no `basePath`. Do not re-add one.

The domain is set by `public/CNAME`, which the build copies into `out/`. The deploy workflow replaces the whole `gh-pages` branch, so this file must stay in `public/` or each deploy will remove the custom domain.

Because of this:
- Prefer relative asset and fetch paths when possible.
- Keep asset paths working at the domain root; avoid hardcoding the old `/web-portfolio` prefix.
- Do not introduce features that require a server, API routes, SSR-only behavior, or middleware unless the user explicitly wants to change hosting/runtime assumptions.

## Editing Guidance
- Keep changes modular and localized.
- Prefer updating existing sections over adding duplicate sections.
- If content changes affect metadata, update `src/app/layout.tsx`.
- If navigation labels or anchors change, update the menu in `src/data/site.ts` and the target section ids together.
- If a resume download is added back, verify the link works when served from the domain root.

## Assistant ("Ask my work")
The old keyword chatbot was removed in Phase 0; don't bring back a fake assistant. "Ask my work" is a real one: `home/Ask.tsx` calls the Cloudflare Worker in `worker/`, which answers only from `src/data/assistant.ts` and cites its sources. See `worker/README.md`.
- Emptying `site.assistant.url` in `src/data/site.ts` hides it.
- Keep current-employer work out of `assistant.ts`.
- Run `npm run test:ask` after changing `worker/`.

## Verification
Before finishing substantial changes, run these when available:

```bash
npm run build
npm run lint
```

If the environment does not have Node.js/npm available, state that clearly in the handoff.

## Deployment Notes
- Main deployment path is GitHub Pages via `.github/workflows/deploy.yml`.
- The workflow expects the static site output in `out/`.
- Avoid changes that break `npm run build` or static export behavior.

## Good Agent Behavior For This Repo
- Read the affected component and related data file before editing.
- Mention any assumptions made when deriving content from LinkedIn or the plan.
- Flag contradictions between sources and visible UI copy instead of silently choosing one.
