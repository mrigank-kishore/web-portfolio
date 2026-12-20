import { Boxes, Code, Database, Layers, Rocket } from 'lucide-react'
import { profile } from '@/data/profile'
import { lineColor } from '@/data/metro'

const icons = {
  products: Rocket,
  engineering: Code,
  platforms: Layers,
  modernisation: Boxes,
  'data-ai': Database,
}

// Cards show the first few skills; the resume lists them all.
const SKILLS_SHOWN = 5

// Compact grid: one card per area, so this section reads differently from the large Work rows above it.
export default function WhatIDo() {
  return (
    <section id="what-i-do" data-bp="<WhatIDo /> · server component" className="section">
      <p className="eyebrow">What I do</p>
      <h2 className="section-title">Five kinds of problems I take on</h2>
      <p className="section-intro">
        I work hands-on from architecture to code, and I’m comfortable in the room with clients and leadership.
      </p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {profile.pillars.map((pillar) => {
          const Icon = icons[pillar.id as keyof typeof icons] ?? Boxes
          const color = lineColor(pillar.id)
          return (
            <article key={pillar.id} className="card flex flex-col p-5 border-t-4" style={{ borderTopColor: color }}>
              <div className="flex items-center gap-3 mb-2">
                <span style={{ color }}>
                  <Icon size={24} aria-hidden="true" />
                </span>
                <h3 className="text-lg font-semibold leading-snug">{pillar.title}</h3>
              </div>
              <p className="text-[var(--text-secondary)] mb-3">{pillar.summary}</p>
              <ul className="space-y-1 mb-3 text-sm text-[var(--text-secondary)]">
                {pillar.problems.map((problem) => (
                  <li key={problem} className="flex gap-2">
                    <span aria-hidden="true" style={{ color }}>→</span>
                    {problem}
                  </li>
                ))}
              </ul>
              <p className="text-sm text-[var(--text-primary)] border-l-2 pl-3 mb-4" style={{ borderColor: color }}>{pillar.evidence}</p>
              <ul className="mt-auto flex flex-wrap gap-1.5" aria-label={`${pillar.title} skills`}>
                {pillar.skills.slice(0, SKILLS_SHOWN).map((skill) => (
                  <li key={skill} className="tag text-xs px-2.5 py-0.5">
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          )
        })}
      </div>
    </section>
  )
}
