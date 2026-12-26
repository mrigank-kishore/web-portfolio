# TODO

Backlog for portfolio.migbuilds.com. Plan and rules: `docs/portfolio-plan.md`, `AGENTS.md`. Background: `REQUIREMENTS.md`.

Legend: **[me]** = needs something from Mrigank first.

## Quick fixes

- [x] Add a favicon and a small "MV" monogram. It's navy on orange since the new look.
- [x] Add a professional photo, in About.
- [x] Give the case-study, resume and 404 pages, and the social preview images, the new home page's look.
- [x] Retell the internal PaaS story: infrastructure on demand without a ticket, on Kubernetes. Retell the RAG assistant story: in production for internal operations, then handed over.
- [x] Shorten the Work cards on the home page to outcome + one line + link, now that case-study pages exist (the full problem/solution text lives on the case-study page).
- [x] Fix the hero proof strip being read twice by screen readers (the strip was removed; the metro map carries the numbers).

## Look and feel

- [x] ~~Living architecture diagram in the hero~~: replaced by the metro-map hero (see Done).
- [x] Vary the section rhythm so the page isn't one long card grid: Work as large outcome rows, What I do as a compact grid, Labs on a contrasting dark band.
- [x] Richer footer: LinkedIn, GitHub, Medium, email; "Built and hosted by me: Next.js, GitHub Pages, Cloudflare"; last-updated date from the build.

## Personality

- [x] **Mig** ("Ask my work"): a chat on every page. The service is at `ask.migbuilds.com`, see `worker/README.md`.
- [x] Command palette (Ctrl/⌘ + K): jump to sections and case studies, copy email, switch theme.
- [x] Blueprint mode easter egg: the Konami code (↑↑↓↓←→←→BA) switches the site to a blueprint view (grid paper, outlines, labels showing how the page is built). Nod to "coder and gamer".
- [x] "Last shipped" line, generated at build time: latest public GitHub activity and newest Medium post; refreshed by the weekly rebuild.
- [ ] Decision records in case studies, ADR-style ("Decision: re-architect instead of lift-and-shift, because…"). **[me]** in your own words.

## Content

- [ ] "What I'd do differently" section for each case study. **[me]** in your own words.
- [x] Quote 2–3 LinkedIn recommendations (three in `profile.recommendations`).
- [x] Optional case study: internal PaaS for microservices at Tech Mahindra.
- [ ] On hold: case study on the Comviva engineering knowledge platform. Don't start or draft it until the owner says so. (The short resume entry was updated on 20 Dec 2026.)
- [x] Deploy the Worker change that tells Mig which page the visitor is on (`npm run deploy:ask`).
- [ ] Showcase the open-source cross-service impact-analysis project and its benchmark. **[me]** once it's public.
- [ ] Remove the "Beyond one repo — Starting soon" entry once part 1 is on Medium (the feed then lists parts automatically).
- [x] New work-led resume (no titles, no years, no phone number) at `/resume/`, generated from the site data, with a "Save as PDF" button; linked from the hero.
- [x] Exact timeline periods, from LinkedIn.
- [ ] *Work with me* section (built in the plan, switched off). **[me]** when outside work is approved.

## Domain and ops

- [x] Redirect `migbuilds.com` and `www.migbuilds.com` to the portfolio with a Cloudflare Redirect Rule (301, keeps path and query).
- [ ] Commit `src/data/medium-feed.json` after local builds now and then, so articles older than Medium's ~10-item feed stay in the repo.
- [ ] Check Search Console in a week: sitemap status "Success", 6+ pages indexed.

## Done

- [x] One look on every page: case studies open with their drawing from the home page, the resume prints on two sheets, and the 404 page is "still an idea".
- [x] Home page rebuilt around stories: six systems as drawings that play from idea to running, can be dragged, and work on phones. It replaces the metro-map hero; the old components are kept but unused.
- [x] Metro theme through the whole site: a line colour per area of work, the timeline and case studies as routes, clearer dark theme.

- [x] Metro-map hero: five lines of work (Product, Engineering, Platform, Data and AI, Cloud and edge) ending at "In production", stations linking to evidence, current work pinned "now"; list version on phones.
- [x] Software engineering added as a fifth area in What I do.
- [x] Metro-themed 404 page ("This station isn't on the map yet").
- [x] Phase 0: content made current and work-led; phone number and keyword chatbot removed; mobile nav and theme fixes.
- [x] Phase 1: new structure and design system; no hide-until-scroll animation.
- [x] Phase 2: case-study pages, diagrams, SEO, social previews.
- [x] Phase 3: six case studies, Medium writing feed, weekly rebuild.
- [x] Google Search Console verified and sitemap submitted.
- [x] GoatCounter analytics on (mrigank.goatcounter.com).
