# Mrigank Kishore Varma - Portfolio

Source for [portfolio.migbuilds.com](https://portfolio.migbuilds.com/), a work-led portfolio built with Next.js and exported as a static site to GitHub Pages.

## What's on the site

- **Home page** (`/`): six systems told as drawings that play, an introduction to the assistant, recommendations, career, open source, writing and contact.
- **Mig** (every page): an AI assistant that answers from this site only, links its sources and can play the matching drawing.
- **Case studies** (`/work/<slug>/`): the drawing from the home page, then the problem, approach, architecture diagram and outcome for each piece of work.
- **Resume** (`/resume/`): generated from the same data as the site, with a "Save as PDF" button. It prints on two sheets.
- **Command palette**: Ctrl/⌘ + K to jump around, copy the email address or switch theme.
- **Blueprint mode**: an easter egg showing how the page is built. Enter the Konami code (↑↑↓↓←→←→BA).
- Light and dark themes, following the system setting by default.

## Tech stack

- Next.js 14 (App Router, static export), React 18 and TypeScript
- Tailwind CSS, next-themes and Lucide icons
- Satori and resvg for social preview images
- GoatCounter for cookie-less analytics
- GitHub Actions and GitHub Pages

## Getting started

Needs Node.js 22.18 or later.

```bash
npm ci
npm run dev
```

The dev server runs at `http://localhost:3000`.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the dev server |
| `npm run lint` | Runs ESLint |
| `npm run build` | Refreshes the generated data, then builds the static site into `out/` |
| `npm run writing` | Updates `src/data/medium-feed.json` from the Medium feed |
| `npm run activity` | Updates `src/data/activity.json` with the latest public GitHub activity and build date |
| `npm run test:ask` | Tests the "Ask my work" assistant service |
| `npm run og` | Generates `public/og/` and `public/favicon.ico` |

`npm run build` runs `writing`, `activity` and `og` automatically. If Medium or GitHub can't be reached, the saved data is kept and the build carries on. The two JSON files are committed, so a local build can leave them modified; the images and favicon are gitignored.

`npm start` doesn't work with a static export. To preview a build, serve `out/` with any static file server.

## Editing content

| To change | Edit |
| --- | --- |
| Profile, timeline, projects, skills, labs and certifications | `src/data/profile.ts` |
| Case-study pages | `src/data/case-studies.ts` |
| Stories and captions, on the home page and the case studies | `src/data/stories.ts` |
| Site URL and analytics | `src/data/site.ts` |
| Colours, type and shared styles | `src/components/site/site.css` |

Medium articles appear automatically; only add upcoming or non-Medium writing to `profile.ts`. Read the content rules in [AGENTS.md](AGENTS.md) before editing.

## Project structure

```
.github/workflows/   Build and deploy workflow
docs/                The v2 plan
public/              CNAME and other static files
scripts/             Build-time data and image generators
src/
├── app/             Routes, metadata, sitemap and global styles
├── components/      The shared look, the drawings, and a folder for each kind of page
└── data/            All site content and settings
worker/              "Ask my work" assistant (Cloudflare Worker, see its README)
```

## Deployment

`.github/workflows/deploy.yml` lints, builds and publishes `out/` to the `gh-pages` branch:

- on every push to `main`
- every Monday at 09:00 IST, to pick up new Medium posts
- on demand, from the Actions tab

Pull requests are linted and built but not deployed. In the repository settings, GitHub Pages must be set to deploy from the `gh-pages` branch, `/ (root)`.

Keep `public/CNAME`: each deploy replaces the whole `gh-pages` branch, so without it the custom domain would be lost. The site is served from the domain root, so `next.config.js` has no `basePath`.

## More documentation

- [AGENTS.md](AGENTS.md): rules for editing the site
- [REQUIREMENTS.md](REQUIREMENTS.md): requirements and background
- [docs/portfolio-plan.md](docs/portfolio-plan.md): positioning, structure and phases
- [TODO.md](TODO.md): backlog

## License

MIT
