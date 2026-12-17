# TODO

Backlog for portfolio.migbuilds.com. Plan and rules: `docs/portfolio-plan.md`, `AGENTS.md`. Background: `REQUIREMENTS.md`.

Legend: **[me]** = needs something from Mrigank first.

## Quick fixes

- [x] Add a favicon and a small "MV" monogram (teal), also used next to the name in the nav. `/favicon.ico` currently returns 404.
- [ ] Add a professional photo, in About or the hero. **[me]** send the photo.
- [x] Shorten the Work cards on the home page to outcome + one line + link, now that case-study pages exist (the full problem/solution text lives on the case-study page).
- [x] Fix the hero proof strip being read twice by screen readers (the strip was removed; the metro map carries the numbers).

## Look and feel

- [x] ~~Living architecture diagram in the hero~~: replaced by the metro-map hero (see Done).
- [x] Vary the section rhythm so the page isn't one long card grid: Work as large outcome rows, What I do as a compact grid, Labs on a contrasting dark band.
- [x] Richer footer: LinkedIn, GitHub, Medium, email; "Built and hosted by me: Next.js, GitHub Pages, Cloudflare"; last-updated date from the build.

## Personality

- [ ] **Ask my work**: a real AI assistant that answers from the site content and cites the case study it used. Cloudflare Worker + Workers AI (free tier), rate-limited, site stays on GitHub Pages. **[me]** Cloudflare account access / API token.
- [x] Command palette (Ctrl/⌘ + K): jump to sections and case studies, copy email, switch theme.
- [x] Blueprint mode easter egg: the Konami code (↑↑↓↓←→←→BA) switches the site to a blueprint view (grid paper, outlines, labels showing how the page is built). Nod to "coder and gamer".
- [x] "Last shipped" line, generated at build time: latest public GitHub activity and newest Medium post; refreshed by the weekly rebuild.
- [ ] Decision records in case studies, ADR-style ("Decision: re-architect instead of lift-and-shift, because…"). **[me]** in your own words.

## Content

- [ ] "What I'd do differently" section for each case study. **[me]** in your own words.
- [ ] Quote 2–3 LinkedIn recommendations. **[me]** OK from each recommender.
- [x] Optional case study: internal PaaS for microservices at Tech Mahindra.
- [ ] Case study on the agentic SDLC / code knowledge work, as a pattern only. **[me]** written approval from Comviva first.
- [ ] Showcase the open-source cross-service impact-analysis project and its benchmark. **[me]** once it's public.
- [ ] Remove the "Beyond one repo — Starting soon" entry once part 1 is on Medium (the feed then lists parts automatically).
- [x] New work-led resume (no titles, no years, no phone number) at `/resume/`, generated from the site data, with a "Save as PDF" button; linked from the hero.
- [ ] Confirm exact periods for Capgemini and the early-career years. **[me]**
- [ ] *Work with me* section (built in the plan, switched off). **[me]** when outside work is approved.

## Domain and ops

- [ ] Redirect `migbuilds.com` and `www.migbuilds.com` to the portfolio with a Cloudflare Redirect Rule (the bare domain doesn't respond today).
- [ ] Commit `src/data/medium-feed.json` after local builds now and then, so articles older than Medium's ~10-item feed stay in the repo.
- [ ] Check Search Console in a week: sitemap status "Success", 6+ pages indexed.

## Done

- [x] Metro-map hero: five lines of work (Product, Engineering, Platform, Data and AI, Cloud and edge) ending at "In production", stations linking to evidence, current work pinned "now"; list version on phones.
- [x] Software engineering added as a fifth area in What I do.
- [x] Metro-themed 404 page ("This station isn't on the map yet").
- [x] Phase 0: content made current and work-led; phone number and keyword chatbot removed; mobile nav and theme fixes.
- [x] Phase 1: new structure and design system; no hide-until-scroll animation.
- [x] Phase 2: case-study pages, diagrams, SEO, social previews.
- [x] Phase 3: six case studies, Medium writing feed, weekly rebuild.
- [x] Google Search Console verified and sitemap submitted.
- [x] GoatCounter analytics on (mrigank.goatcounter.com).
