import { Boxes, Database, Layers, Rocket } from 'lucide-react'
import { profile } from '@/data/profile'

const icons = {
  products: Rocket,
  platforms: Layers,
  modernisation: Boxes,
  'data-ai': Database,
}

export default function WhatIDo() {
  return (
    <section id="what-i-do" className="section">
      <p className="eyebrow">What I do</p>
      <h2 className="section-title">Four kinds of problems I take on</h2>
      <p className="section-intro">
        I work hands-on from architecture to code, and I’m comfortable in the room with clients and leadership.
      </p>
      <div className="grid gap-6 md:grid-cols-2">
        {profile.pillars.map((pillar) => {
          const Icon = icons[pillar.id as keyof typeof icons]
          return (
            <article key={pillar.id} className="card flex flex-col">
              <div className="flex items-center gap-3 mb-3">
                <span className="rounded-lg bg-[var(--accent-soft)] p-2 text-[var(--accent)]">
                  <Icon size={22} aria-hidden="true" />
                </span>
                <h3 className="text-xl font-semibold">{pillar.title}</h3>
              </div>
              <p className="text-[var(--text-secondary)] mb-4">{pillar.summary}</p>
              <ul className="space-y-1 mb-4 text-[var(--text-secondary)]">
                {pillar.problems.map((problem) => (
                  <li key={problem} className="flex gap-2">
                    <span aria-hidden="true" className="text-[var(--accent)]">→</span>
                    {problem}
                  </li>
                ))}
              </ul>
              <p className="text-sm text-[var(--text-primary)] border-l-2 border-[var(--accent)] pl-3 mb-5">
                {pillar.evidence}
              </p>
              <ul className="mt-auto flex flex-wrap gap-2" aria-label={`${pillar.title} skills`}>
                {pillar.skills.map((skill) => (
                  <li key={skill} className="tag">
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
