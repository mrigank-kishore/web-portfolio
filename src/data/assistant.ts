// What the "Ask my work" assistant may know: the site's own public content, as short titled sources.
// Published as /assistant.json on every build; the Worker (worker/) reads it from there,
// so a content change reaches the assistant without redeploying the Worker.
//
// Current-employer work is left out on purpose: the assistant must not describe or rephrase it.

import { profile } from './profile'
import { caseStudies } from './case-studies'
import mediumFeed from './medium-feed.json'

export interface Source {
  title: string
  url: string
  text: string
}

const CURRENT_EMPLOYER = 'Comviva'
const CURRENT_WORK = /engineering knowledge|agentic SDLC|knowledge graph/i
const withoutCurrentWork = (text: string) =>
  text
    .replace(/\.$/, '')
    .split('; ')
    .filter((part) => !CURRENT_WORK.test(part))
    .join('; ')

export function assistantSources(): Source[] {
  return [
    ...caseStudies.map((study) => ({
      title: study.title,
      url: `/work/${study.slug}/`,
      text: [
        study.summary,
        `Where and when: ${study.period}.`,
        `Context: ${study.context}`,
        `Problem: ${study.problem.join(' ')}`,
        `Mrigank's part: ${study.myPart.join(' ')}`,
        `Approach: ${study.approach.map((step) => `${step.heading}: ${step.body}`).join(' ')}`,
        `Results: ${study.results.join(' ')}`,
        `Stack: ${study.stack.join(', ')}.`,
      ].join('\n'),
    })),
    {
      title: 'What I do',
      url: '/resume/#what-i-do',
      text: profile.pillars
        .map((pillar) => `${pillar.title}: ${pillar.summary} Evidence: ${withoutCurrentWork(pillar.evidence)}. Skills: ${pillar.skills.join(', ')}.`)
        .join('\n'),
    },
    {
      title: 'Open source and labs',
      url: '/#labs',
      text: profile.labs.map((lab) => `${lab.name}: ${lab.description} Shows: ${lab.shows} Stack: ${lab.stack.join(', ')}.`).join('\n'),
    },
    {
      title: 'Writing',
      url: '/#writing',
      text: [
        ...mediumFeed.map((article) => `Published on Medium, ${article.date}: ${article.title}`),
        ...profile.writing.map((item) => `${item.status}: ${item.title} (${item.venue})`),
      ].join('\n'),
    },
    {
      title: 'Resume and timeline',
      url: '/resume/',
      text: [
        profile.summary,
        ...profile.strengths,
        ...profile.timeline.map((item) =>
          item.organisation === CURRENT_EMPLOYER
            ? `${item.organisation}, ${item.period}: current work, not covered by this assistant.`
            : `${item.organisation}, ${item.period}: ${item.summary} ${item.achievements.join(' ')}`,
        ),
        `Certifications: ${profile.certifications.map((c) => `${c.name}, ${c.issuer} (${c.dates})`).join('; ')}.`,
        `Education: ${profile.education}.`,
      ].join('\n'),
    },
    {
      title: 'Contact',
      url: '/#contact',
      text: `Based in ${profile.location}. Email: ${profile.email}. LinkedIn: ${profile.linkedinLabel}. GitHub: ${profile.github}. Medium: ${profile.medium}.`,
    },
  ]
}
