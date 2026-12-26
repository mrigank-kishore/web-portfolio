// The stories: what the problem was, the one decision that mattered, and what happened.
// The home page tells them in full. Each case study opens with the drawing of its own.
// Same rules as profile.ts: every fact comes from LinkedIn or the resume, with no employer-internal numbers.
// Each story is the short version of a case study (case-studies.ts), so change the two together.
//
// A story plays along a line from 0 (an idea) to 1 (running). A beat is the caption for one stretch of that line.

export interface Beat {
  at: number
  /** Where pressing the caption stops. By default, just before the next one starts. */
  until?: number
  /** The numbered marker in the drawing that this caption explains. */
  step?: number
  text: string
}

export interface Story {
  /** Which scene plays it (components/story/scenes.ts). */
  id: string
  /** Its case study. */
  slug: string
  /** Its line in the opening drawing, and when that drawing reaches it. */
  teaser: { at: number; text: string }
  title: string
  before: string
  decision: string
  after: string
  link: string
  /** What the handle is called for screen readers, and what it says once the story is over. */
  slider: string
  end: string
  beats: Beat[]
  note?: string
}

export const stories: Story[] = [
  {
    id: 'road',
    slug: 'edge-ai-traffic-platform',
    teaser: { at: 0, text: 'Four working MVPs in three months' },
    title: 'From a concept to four working MVPs, in three months',
    before:
      'A startup wanted AI to watch over traffic, including at roadside sites with no reliable internet.',
    decision: 'The decision: one platform with four uses, not four separate tools.',
    after:
      'I set the product strategy, designed the platform, built the MVPs hands-on and recruited the first engineers.',
    link: 'Read the full story',
    slider: 'Move through the traffic story',
    end: '9:50 pm',
    beats: [
      { at: 0, text: 'There’s no reliable internet here, so video can’t go to the cloud to be checked.' },
      { at: 0.2, step: 1, text: 'So the AI sits at the roadside. It reads number plates and checks them against a hotlist.' },
      { at: 0.43, step: 2, text: 'Further on it spots a crash, and sends pictures and clips to responders.' },
      { at: 0.68, step: 3, text: 'The video is cut into small chunks and stored more than once, ready to play back.' },
      { at: 0.84, step: 4, text: 'Someone asks on WhatsApp what happened, in plain words, and gets an answer.' },
    ],
    note: 'An example night, showing how the four MVPs fit together.',
  },
  {
    id: 'bill',
    slug: 'cloud-migration-cost',
    teaser: { at: 0.22, text: 'Up to 80% less to run' },
    title: 'Same services, up to 80% less to run',
    before: 'At First Advantage, 500+ services were spread across data centres and Azure, and costly to run.',
    decision: 'The decision: redesign them for the cloud, not just move them.',
    after: 'I led the architecture of the move to AWS. It was done within 12 months.',
    link: 'Read the full story',
    slider: 'Move through the migration story',
    end: 'Month 12',
    beats: [
      { at: 0, text: 'Each square is one service. Its size is what it costs to run, so the orange is the bill.' },
      { at: 0.1, text: 'On the way we redesigned them, instead of moving them as they were. That’s what cut the cost.' },
      { at: 0.5, until: 0.85, text: 'The same services now run on AWS, for up to 80% less.' },
      { at: 0.86, until: 0.92, text: 'They run in two regions at once. If one fails, the other carries on.' },
    ],
    note: 'Drawn to scale for the full 80%: both AWS regions together fill a fifth of the old area.',
  },
  {
    id: 'teams',
    slug: 'platform-for-40-teams',
    teaser: { at: 0.39, text: '40+ teams building on one platform' },
    title: 'Dig once, and 40+ teams can build',
    before: 'Teams at First Advantage needed a secure place to build and run products on AWS and Azure.',
    decision: 'The decision: do the groundwork once, for everyone, with the rules built in.',
    after: 'I designed the foundations and built the developer platform on top.',
    link: 'Read the full story',
    slider: 'Move through the platform story',
    end: '40+ teams',
    beats: [
      { at: 0, text: 'On its own, every team digs for the same three things: networking, security and pipelines.' },
      { at: 0.25, text: 'So we dug once. One foundation, with the same standards on AWS and Azure.' },
      { at: 0.5, text: 'The rules are part of the ground, so teams don’t queue for a review board.' },
      { at: 0.84, text: '40+ teams build on it, and the next one starts on ready ground.' },
    ],
    note: 'Each building is one team.',
  },
]

export const shortStories: Story[] = [
  {
    id: 'data',
    slug: 'real-time-data-platform',
    teaser: { at: 0.56, text: 'Data in minutes, not hours' },
    title: 'Data in minutes, not hours',
    before: 'At First Advantage, reports ran on data that was already hours old.',
    decision: 'The decision: let it flow all day, instead of arriving in a few big batches.',
    after: 'The platform handles terabytes a day for 15+ teams.',
    link: 'Read the data story',
    slider: 'Move through the morning',
    end: '1:00 pm',
    beats: [],
  },
  {
    id: 'rag',
    slug: 'enterprise-rag-assistant',
    teaser: { at: 0.73, text: 'AI answers from company files' },
    title: 'I built it, took it live, then handed it over',
    before: 'Internal operations teams at First Advantage needed answers from the company’s own documents.',
    decision: 'The decision: put a working tool in their hands first, then bring in a team to run it.',
    after:
      'I built it on Azure and took it to production. Once an AI team was in place to support it and take on new work, I handed it over.',
    link: 'Read the assistant story',
    slider: 'Move through the assistant story',
    end: 'Handed over',
    beats: [],
  },
  {
    id: 'paas',
    slug: 'internal-paas',
    teaser: { at: 0.9, text: 'Infrastructure without tickets' },
    title: 'Infrastructure in minutes, without a ticket',
    before:
      'Teams at Tech Mahindra wanted to prototype and build microservices quickly, but infrastructure meant a ticket and a wait.',
    decision:
      'The decision: one shared Kubernetes platform, where each team gets its own space once the right people approve.',
    after:
      'Machines scaled with demand, and sharing them cut compute costs. It was cloud-agnostic by design, and we ran it on AWS. I led it from idea to adoption.',
    link: 'Read the platform story',
    slider: 'Move through the infrastructure story',
    end: 'Ready',
    beats: [],
  },
]

export const getStory = (slug: string) => [...stories, ...shortStories].find((story) => story.slug === slug)!

// The career staircase: what was added to the work, and where. Dates are the LinkedIn ones, as year-month.
export const careerSteps = [
  { label: 'Writing code', from: '2007-12' },
  { label: 'Solution architecture', from: '2012-06' },
  { label: 'Platforms run as products', from: '2017-10' },
  { label: 'Cloud, data and AI', from: '2019-03' },
]

export const jobs = [
  { name: 'Wipro, Patni, IBM', period: '2007–12', from: '2007-12' },
  { name: 'Capgemini', period: '2012–17', from: '2012-06' },
  { name: 'Tech Mahindra', period: '2017–19', from: '2017-10' },
  { name: 'First Advantage', period: '2019–26', from: '2019-03' },
  { name: 'Traffic AI startup', period: '2026', from: '2026-08' },
  { name: 'Comviva', period: 'Now', from: '2026-11' },
]

// One plain line per open-source project. Names and links come from profile.labs.
export const labLines: Record<string, string> = {
  AIAgentOrchestrationPlatform: 'Draw a multi-agent workflow in the browser, then run it',
  'airgap-rag-copilot': 'Ask questions of private documents, fully offline',
  'Mig, the assistant on this site': 'Answers only from this site, and links the pages it used',
}
