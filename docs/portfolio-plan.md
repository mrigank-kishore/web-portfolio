# Portfolio plan: portfolio.migbuilds.com v2

Draft for review, revised 20 Dec 2026. Status: Phases 0–3 live (six case studies, writing feed, command palette, blueprint mode, resume page, assistant). The home page was rebuilt around stories on 20 Dec 2026 and the other pages then got the same look, so the home page part of section 4 and the fonts and colours in section 6 are history: see "Look, Stories, Personality and Build Data" in `AGENTS.md` for how it works now. Open items needing the owner are in `TODO.md`.

Sources: LinkedIn profile (read 17 Dec 2026), resume PDF in `public/`, public GitHub repos, published Medium articles and LinkedIn posts. Anything not in those sources is marked *confirm*.

## Decided so far

- **Judge by the work, not by titles or years.** No years-of-experience figure anywhere, and no job titles in the timeline. Each entry says what was built or led, where, and when.
- **Not limited to cloud and AI.** The site covers products, platforms, modernisation, and data and AI.
- **Consulting and advisory are left out for now.** The *Work with me* section is built but switched off by a data flag, so it can be turned on later without a redesign.
- **The 2026 startup stays unnamed.** It gets a full case study with generic diagrams, as on LinkedIn. Demo clips are used only if you may share them.

## 1. Why change it

The live site is a restyled copy of an older resume. It shows First Advantage as the current role, misses the two most recent roles, and reduces the recent work to a few bullets. LinkedIn already tells a newer story. The site should tell the same story, with more depth and proof than LinkedIn can hold.

| Problem on the live site | Where |
| --- | --- |
| Current role shown as First Advantage, 2019–Present. Comviva (Nov 2026–) and the startup role (Aug–Oct 2026) are missing | Experience, hero, resume PDF |
| No GitHub AI projects, Medium articles or the announced series | Whole site |
| Leads with a title and "16+ years" rather than the work | Hero, about |
| AWS Solutions Architect – Associate shown with no dates (it expired in 2023) | Certifications |
| Phone number published | Contact, resume PDF |
| The keyword "AI assistant" chatbot gives wrong answers (a question about "email" gets the AI-work answer), which is a poor signal for someone who builds AI systems | Chatbot |
| Theme button says "Dark" when the page is already dark; 7 nav links and no mobile menu | Navigation |
| Template look (neon green headings, purple gradient name); the hero is a wall of text | Design |
| `npm run export` fails on Next 14; CI uses Node 18; no lockfile | Tooling |

## 2. Positioning

**Role line**, one of these (A recommended):

| Option | Text | Why |
| --- | --- | --- |
| A | Architect & technology leader | Broad and true: describes how you work, not one stack |
| B | Principal Architect & Technology Leader | Same, with the seniority word recruiters search for |
| C | Builder of products, platforms and AI systems | Closest to the migbuilds name; more personal |

Whichever is chosen, the page `<title>` and metadata carry the searchable terms: *Principal Architect · Product, Platform, Data & AI*.

**Value line (draft):** From a first MVP to platforms used by 40+ engineering teams, I design and build products, platforms, data and AI systems that hold up in production.

**Status line:** Now: building an engineering knowledge platform at Comviva that helps AI agents understand large software systems.

**Proof strip (work only, no years):** 500+ microservices moved to AWS · up to 80% cloud cost cut · 40+ teams on one platform · TB-scale data in minutes, not hours · 4 working AI MVPs in 3 months

Four pillars, each backed by evidence:

| Pillar | What it covers | Evidence |
| --- | --- | --- |
| Products from zero to one | Product strategy, build-vs-buy, MVPs, first hires | Traffic-AI startup: vision to 4 working MVPs; product leader for an internal PaaS at Tech Mahindra; early portals for the Government of India and Airtel |
| Platforms that scale and stay governed | Landing zones, IDPs and golden paths, Kubernetes, policy-as-code, FinOps | Multi-cloud platform for 40+ teams; IDP work at First Advantage and Tech Mahindra |
| Modernisation and cost | Migration waves, multi-region active-active, resilience, cost | 500+ microservices to AWS in 12 months; up to 80% cost cut |
| Data and AI in production | Real-time data, RAG, agents, MCP, evals, edge and air-gapped AI | TB-scale data platform for 15+ teams; enterprise RAG assistant; visual AI at the edge; engineering knowledge platform for AI agents; two public AI repos |

**How I work** (one line under the pillars): hands-on from architecture to code, with pre-sales, client workshops, writing, mentoring and hiring alongside.

Tone: plain English, evidence first, every number says where it comes from. No marketing words.

## 3. Audiences

| Who | Usually arrives from | Needs within 30 seconds | Goes on to |
| --- | --- | --- | --- |
| Hiring leaders and recruiters | LinkedIn, a shared resume | What you've built, current work, proof numbers, resume | Case studies, timeline |
| Founders and CTOs | LinkedIn posts, referrals | Evidence you can build a first version and the platform under it | Startup case study, labs, contact |
| Enterprise engineering leaders (platform, modernisation, AI adoption) | Articles, talks | Problems like theirs, solved, with outcomes | Case studies, writing, contact |
| Engineers and the community | Medium series, GitHub | The ideas and the code | Writing, open source |

## 4. Site structure

A scannable one-page home, plus static detail pages for depth.

**Navigation:** Work · What I do · Writing · About · Contact, with a mobile menu.

**Home (`/`)**

1. **Hero:** name, role line, value line, proof strip, status line. Calls to action: *See the work* (primary), *Resume (PDF)*, LinkedIn, GitHub.
2. **What I do:** the four pillars as cards, each with typical problems and a link to its proof. These describe capability, not services for sale.
3. **Selected work:** five or six case-study cards, each leading with its outcome, linking to `/work/<slug>/`.
4. **Open source and labs:** public GitHub AI projects.
5. **Writing:** published articles and the series.
6. **About:** short bio and a work-led timeline from 2008 to now.
7. **Credentials:** certifications and 2–3 short recommendations.
8. **Contact:** email and LinkedIn.
9. **Work with me (off for now):** engagement formats behind a data flag. Turned on later.

**Case study pages (`/work/<slug>/`)**, all with the same shape: context → problem → my part → approach and architecture (diagram) → outcome (numbers with their source) → stack → what I'd do differently.

## 5. Content inventory

### Case studies (in priority order)

| # | Working title | Pillar | Source | Public framing | Status |
| --- | --- | --- | --- | --- | --- |
| 1 | Edge-AI traffic platform, from vision to 4 MVPs in 3 months | Products | LinkedIn (Aug–Oct 2026), own design docs | Unnamed startup; generic diagrams; demo clip only if permitted | To write |
| 2 | 500+ microservices to AWS in 12 months, up to 80% cost cut | Modernisation | LinkedIn, resume | First Advantage named, as on LinkedIn; no figures beyond what is already public | To write |
| 3 | One platform for 40+ teams: landing zones, hub-and-spoke networking, IDP | Platforms | LinkedIn, resume, IDP article | As above | To write |
| 4 | Real-time data platform: TB-scale daily, hours to 5–10 minutes, 15+ teams | Data and AI | LinkedIn | As above | To write |
| 5 | Enterprise RAG assistant: from first build to production and hand-over | Data and AI | LinkedIn | As above | To write |
| 6 | Internal PaaS for microservices on AWS | Products | LinkedIn, resume | Tech Mahindra named; multi-tenant CI/CD, adoption | Optional |
| 7 | Grounding coding agents in a code knowledge graph | Data and AI | Current work | Pattern only: no employer product, repo or customer names, and no internal numbers until approved. Later backed by the public open-source project | Waits for approval |

### Open source and labs

- **AIAgentOrchestrationPlatform**: visual multi-agent workflow builder. LangGraph runtime built from saved JSON, React Flow editor, FastAPI, Langfuse tracing, Ollama or hosted models, Telegram channel. Has a demo GIF.
- **airgap-rag-copilot**: fully offline RAG. TEI embeddings, Qdrant, vLLM, parent-child chunking, incremental ingestion.
- **Later:** the planned open-source cross-service impact-analysis project and its public benchmark.
- The 2017–2020 repos stay on GitHub but aren't featured.

### Writing

- *How Internal Developer Platforms (IDPs) Are Changing Enterprise Architecture Governance* (Medium)
- *How AI Is Becoming the Governance Layer Inside Your CI/CD Pipeline* (Medium)
- *Beyond one repo: AI coding for microservices*, the 10-part series announced on LinkedIn. Each part is linked as it's published.
- Medium URLs still need collecting.

### Timeline (work-led, no titles)

Periods are year ranges. Resume and LinkedIn disagree on some dates, so each period is *confirm* until you check it.

| Period | Organisation | What I built or led |
| --- | --- | --- |
| 2026 – now | Comviva | An engineering knowledge platform for AI-assisted software development |
| 2026 | Stealth startup, traffic AI | Product strategy and architecture, then 4 working MVPs built hands-on: number-plate recognition, visual AI incident detection, video platform, WhatsApp video Q&A. Air-gapped edge-to-cloud design; recruited and led the first engineers |
| 2019 – 2026 | First Advantage (Sterling) | Multi-cloud platform for 40+ teams; 500+ microservices moved to AWS with up to 80% cost cut; multi-region active-active; TB-scale real-time data platform; enterprise RAG assistant |
| 2017 – 2019 | Tech Mahindra | Product lead for an internal PaaS for microservices on AWS; architecture for Telia, Verizon and AT&T; pre-sales |
| *confirm* – 2017 | Capgemini | Digital transformation on the IBM stack, pre-sales and solution design; Cochlear, Dr. Reddy's, J&J, HP |
| 2008 – *confirm* | Wipro, Patni, IBM | Portals for the Government of India (FIU), Airtel and Neptune Orient Lines |

### Credentials

- **Show:** Databricks Academy Accreditation – AWS Databricks Platform Architect (May 2026); Databricks Fundamentals (May 2026); Data Science Specialization, IIT Roorkee (2021); IBM Certified Application Developer – Cloud Platform (2016).
- **AWS Certified Solutions Architect – Associate:** issued 2020, expired 2023. Show it with those dates or drop it; never present it as current.
- Add new certifications only once they're passed.
- **Recommendations:** 6 received on LinkedIn. Quote 2–3 short ones; they're public, so no separate OK is needed.

### Work with me (built, switched off)

Formats ready for later, with no pricing: advisory session, architecture or cost review, fractional technology leadership, workshops and talks. Hidden until you turn it on.

## 6. Design direction

- **Calm and editorial, not a template.** Neutral background, one accent colour, a strong type scale. Light and dark both first-class: follow the system setting, and the toggle shows the right state.
- **Proof first.** Numbers as a strip; each case-study card leads with its outcome.
- **Diagrams as the visual language.** One consistent, generic SVG style for architecture diagrams. No screenshots or diagrams from employers.
- **Motion:** subtle, respects reduced-motion settings, and never hides content until a scroll animation fires.
- **Mobile:** a sheet menu, a single column, generous tap targets.
- **Accessibility:** AA contrast, visible focus, semantic headings, alt text.
- **Fonts:** Inter plus one display face used consistently. Playfair Display is loaded today but unused; use it or drop it.

## 7. Technical plan

- **Content as typed data:** split `src/data/profile.ts` into profile, timeline, pillars, work, labs and writing. Write case studies as Markdown/MDX in `content/work/`, rendered at build time.
- **Feature flag:** `engagements.enabled = false` in the data hides *Work with me* until you switch it on.
- **Routes:** `/` and `/work/[slug]/` via `generateStaticParams`. Keep `output: 'export'`, `trailingSlash: true`, and no `basePath`.
- **Source of truth:** LinkedIn, this plan and your confirmed dates, until the resume PDF is regenerated. Update `AGENTS.md` to match, including the "no titles, no years" rule.
- **Chatbot:** remove it, along with `public/profile.json`. Optional later: a real *Ask about my work* assistant grounded on the site content, only if it is genuinely good. It needs a small serverless endpoint, because a static site can't keep an API key secret.
- **SEO:** per-page metadata, Open Graph images, JSON-LD (Person, ProfilePage), `sitemap.xml`, `robots.txt`, canonical URL `https://portfolio.migbuilds.com`.
- **Analytics:** privacy-friendly and cookie-less (GoatCounter, Plausible or Cloudflare Web Analytics). Count resume downloads, contact clicks and case-study reads.
- **Resume:** regenerate the PDF in the same work-led style, rename it `mrigank-varma-resume.pdf`, and leave the phone number out.
- **Contact:** email and LinkedIn. Remove the phone number from the site.
- **Tooling:** fix the theme toggle (`resolvedTheme`) and the mobile nav; remove the `export` script; Node 20+ in CI; upgrade Next 14.0.0 to 14.2.x or 15; commit `package-lock.json`; run `npm run lint` in CI.
- **Domain:** `migbuilds.com` itself didn't respond when checked. Redirect it to the portfolio, or keep it for a later brand.
- **Writing feed (later):** pull the Medium RSS feed at build time, with a weekly scheduled rebuild in GitHub Actions.

## 8. Phases

| Phase | Scope | Done when |
| --- | --- | --- |
| 0. Make it true | Work-led timeline with Comviva and the startup; drop titles and years; date the AWS certification; remove the phone number and the chatbot; fix the theme toggle and mobile nav; new resume PDF | Nothing on the site is out of date or contradicts LinkedIn |
| 1. Reposition | New hero, What I do, Selected work cards, Labs, Writing, About, contact. New visual design | A visitor can tell within 30 seconds what you build and how well |
| 2. Proof | Three case-study pages (startup 0→1, migration and cost, platform for 40+ teams), diagrams, Open Graph images, SEO, analytics | Three of the four pillars have a deep case study |
| 3. Grow | Remaining case studies, the writing feed for the series, the open-source project showcase, recommendations, switching on *Work with me* when ready, the optional real assistant | Ongoing |

## 9. Still open

1. **Role line:** A, B or C in section 2 (A recommended)?
2. **Periods:** confirm the start and end years in the timeline, especially Capgemini and the early-career years.
3. **Startup demo:** may the site show demo clips or screenshots, or diagrams only?
4. **Recommendations:** decided, quote 2–3 short ones from the public LinkedIn profile.
5. **Resume PDF:** regenerate it now in the work-led style, as part of Phase 0?
