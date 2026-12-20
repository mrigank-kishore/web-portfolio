# Requirements and background

What this site must do, and what is known about its owner, gathered from the sources below.
Use this with `docs/portfolio-plan.md` (the plan) and `AGENTS.md` (rules for edits).

> This repo is public. Only information that is already public, or that the owner chose to publish,
> belongs here. Private career planning (compensation, timelines, employment terms, family details)
> is deliberately **not** copied in; see "Private sources" at the end.

## Purpose

A personal site at `https://portfolio.migbuilds.com` that shows what Mrigank Kishore Varma has built,
judged by the work rather than by titles or years. It should work for hiring leaders, founders and CTOs,
enterprise engineering leaders, and the engineering community, and later for consulting and advisory.

## Requirements

### Content
- Work-led: no job titles in the timeline and no years-of-experience figure anywhere.
- Not limited to cloud and AI: five areas are products from zero to one, software engineering (microservices,
  APIs, event-driven systems, MCP), platforms that scale and stay governed, modernisation and cost, and data
  and AI in production.
- Current work is shown as "now", not as where everything leads.
- Every number comes from a public source (LinkedIn or the resume) and says what it measures.
- Current-employer work (Comviva) is described as a pattern only, with no product, repo or customer names and no internal numbers
  and no internal numbers, until written approval.
- The 2026 startup stays unnamed ("early-stage startup, traffic AI").
- No phone number on the site or in any published resume.
- Consulting and advisory offers are off for now (a *Work with me* section exists in the plan, switched off).
- "What I'd do differently" and decision notes must be in the owner's own words.
- Tone: plain English, evidence first, no marketing words.

### Experience
- Readable on mobile and desktop, in light and dark themes (follows the system, with a toggle).
- No content hidden until a scroll animation fires; respects reduced-motion settings.
- Generic diagrams only: no employer screenshots or internal diagrams.

### Technical
- Static export on GitHub Pages; custom domain kept by `public/CNAME`.
- Domain `migbuilds.com` registered at Spaceship, DNS managed on Cloudflare.
- SEO: canonical URLs, sitemap, robots, structured data, social preview images. Google Search Console verified.
- Privacy-friendly analytics (GoatCounter, cookie-less).
- No server, API routes or secrets in the site itself; anything dynamic (such as an AI assistant) goes in a
  separate small service, such as a Cloudflare Worker.

## About the owner

### Positioning
- Role line on the site: "Architect & technology leader". LinkedIn headline: "Principal Cloud & AI Architect |
  Platform Engineering & IDPs | AWS · Azure | GenAI/RAG & Edge AI | 80% Cloud Cost Cut · 500+ Microservices Migrated".
- Hands-on from architecture to code; also pre-sales, client workshops, technical writing, recruiting and mentoring.
- Based in Pune, India.
- Contact: mrigank.online@gmail.com · linkedin.com/in/mrvarma · github.com/mrigank-kishore · medium.com/@mrigank.online

### Timeline (from LinkedIn and the resume)

| Period | Organisation | Work |
| --- | --- | --- |
| Nov 2026 – now | Comviva | Engineering knowledge platform for AI-assisted software development: connects source code, APIs, events and documentation for AI agents. First version built; available to subject experts for evaluation |
| Aug – Oct 2026 | Early-stage startup, traffic AI (freelance) | Product strategy, architecture and hands-on build: 4 MVPs (number-plate recognition, visual AI incident detection with NVIDIA Cosmos Reason 2B, video platform, WhatsApp video Q&A); air-gapped, IoT-enabled edge-to-cloud design; campus recruitment |
| Mar 2019 – Jun 2026 | First Advantage (Sterling) | Multi-cloud platform for 40+ teams; 500+ microservices to AWS in 12 months with up to 80% cost reduction; multi-region active-active; TB-scale real-time data platform (15+ teams, 5–10 min latency); RAG assistant on Azure OpenAI and AI Search; IDP; architecture governance |
| Oct 2017 – Mar 2019 | Tech Mahindra | Product lead for an internal PaaS for microservices on AWS; architecture for Telia, Verizon, AT&T; pre-sales |
| Jun 2012 – Oct 2017 | Capgemini | Digital transformation on the IBM stack; pre-sales; Cochlear, Dr. Reddy's, J&J, HP |
| Dec 2007 – Feb 2012 | Wipro, Patni, IBM | Portals for the Government of India (FIU), Airtel, Neptune Orient Lines |

Education: BCA, West Bengal University of Technology (2004 – 2007). LinkedIn lists "coder and gamer" under activities.

### Credentials
- Databricks Academy Accreditation – AWS Databricks Platform Architect (May 2026)
- Databricks Academy Accreditation – Databricks Fundamentals (May 2026)
- Data Science Specialization, IIT Roorkee (2021)
- AWS Certified Solutions Architect – Associate (2020, expired 2023; shown with dates)
- IBM Certified Application Developer – Cloud Platform V1 (2016)
- Essentials of Couchbase NoSQL Technology (2016; not shown on the site)

### Public work
- GitHub: `AIAgentOrchestrationPlatform` (visual LangGraph multi-agent builder with React Flow, FastAPI,
  Langfuse, Ollama, Telegram) and `airgap-rag-copilot` (offline RAG with TEI, Qdrant, vLLM).
- Medium: "How Internal Developer Platforms (IDPs) Are Changing Enterprise Architecture Governance" (May 2026)
  and "How AI Is Becoming the Governance Layer Inside Your CI/CD Pipeline" (May 2026).
- Announced on LinkedIn: a 10-part series, "Beyond one repo: AI coding for microservices", plus an
  open-source, self-hosted platform for cross-service impact analysis and work-packet generation.
- LinkedIn: 6 recommendations received. They're public, so short quotes are fine without asking (owner's decision, Dec 2026).

### Known discrepancies (resolved by "judge by the work")
- First Advantage title: "Cloud Architect" (LinkedIn) vs "Principal Architect" (resume). Site shows no titles.
- Capgemini start: 2012 in both. LinkedIn lists two roles there, from Jun 2012 and from May 2014; the site shows one period.
- Experience: 16+ (resume) vs 17+ (LinkedIn). Site shows no years figure.

## Sources

| Source | Read | Used for |
| --- | --- | --- |
| LinkedIn profile, posts and certifications | 17 Dec 2026 | Timeline, numbers, headline, credentials, series announcement |
| Old resume PDF (removed from the site) | 17 Dec 2026 | Earlier roles, skills, early-career detail |
| Public GitHub repos (`mrigank-kishore`) | 17 Dec 2026 | Labs section |
| Medium RSS (`@mrigank.online`) | 17 Dec 2026 | Writing section (refreshed on every build) |
| Conversations with the owner | Dec 2026 | All decisions listed under Requirements |

## Private sources (not copied here)

These informed the plan but stay private. Read them directly if needed; don't copy their contents into this repo.
- Claude doc "Career Roadmap: Next Jump (Dec 2026 – May 2027)": career direction and positioning.
- Claude doc "Open-source and writing plan": the open-source project and article series, including clean-room rules.
- Local writing notes for the "Intent needs a map" series: drafts and approval status.
