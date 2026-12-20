// The hero's metro map: each line is an area of work, each station a piece of real work.
// Every line ends at the shared terminus, "In production". Current work is a station with `now`.
// Stations link to the evidence (a case study or a section), so the map is also navigation.

export interface Station {
  label: string
  href: string
  now?: boolean
}

export interface MetroLine {
  id: string
  name: string
  color: string
  stations: Station[]
}

export const terminus = { label: 'In production', note: ['where it all', 'ends up'] }

// Which line each "What I do" area (pillar id in profile.ts) runs on, so its colour is the same everywhere.
const pillarLines: Record<string, string> = {
  products: 'product',
  engineering: 'engineering',
  platforms: 'platform',
  modernisation: 'cloud-edge',
  'data-ai': 'data-ai',
}

export const lineColor = (pillarId?: string) =>
  pillarId && pillarLines[pillarId] ? `var(--line-${pillarLines[pillarId]})` : 'var(--accent)'

export const metroLines: MetroLine[] = [
  {
    id: 'product',
    name: 'Product',
    color: 'var(--line-product)',
    stations: [
      { label: 'Gov portals', href: '/#about' },
      { label: 'Internal PaaS', href: '/work/internal-paas/' },
      { label: '4 MVPs, 3 months', href: '/work/edge-ai-traffic-platform/' },
    ],
  },
  {
    id: 'engineering',
    name: 'Engineering',
    color: 'var(--line-engineering)',
    stations: [
      { label: 'Microservices', href: '/work/internal-paas/' },
      { label: 'APIs', href: '/#labs' },
      { label: 'Event streams', href: '/work/real-time-data-platform/' },
      { label: 'MCP servers', href: '/#writing' },
    ],
  },
  {
    id: 'platform',
    name: 'Platform',
    color: 'var(--line-platform)',
    stations: [
      { label: 'IDP', href: '/work/platform-for-40-teams/' },
      { label: 'Landing zones', href: '/work/platform-for-40-teams/' },
      { label: '40+ teams', href: '/work/platform-for-40-teams/' },
    ],
  },
  {
    id: 'data-ai',
    name: 'Data and AI',
    color: 'var(--line-data-ai)',
    stations: [
      { label: 'TB-scale data', href: '/work/real-time-data-platform/' },
      { label: 'Hours to minutes', href: '/work/real-time-data-platform/' },
      { label: 'Enterprise RAG', href: '/work/enterprise-rag-assistant/' },
      { label: 'Agentic SDLC', href: '/#about', now: true },
    ],
  },
  {
    id: 'cloud-edge',
    name: 'Cloud and edge',
    color: 'var(--line-cloud-edge)',
    stations: [
      { label: '500+ services', href: '/work/cloud-migration-cost/' },
      { label: 'Up to 80% cost cut', href: '/work/cloud-migration-cost/' },
      { label: 'Air-gapped edge AI', href: '/work/edge-ai-traffic-platform/' },
    ],
  },
]
