import type { CSSProperties } from 'react'
import { profile } from '@/data/profile'
import { jobs, labLines } from '@/data/stories'
import mediumFeed from '@/data/medium-feed.json'
import Stage from '../story/Stage'
import Career from '../story/drawings/Career'
import { moment, round } from '../story/geometry'

// Each caption stands under the step it belongs to. The last two jobs start too close together, so they share a column.
const starts = jobs.slice(0, 4).map(({ from }) => moment(from))
const edges = [...starts, starts[3] + 0.23, 1]
const columns = edges
  .slice(1)
  .map((edge, i) => `${round((edge - edges[i]) * 100)}fr`)
  .join(' ')

const external = { target: '_blank', rel: 'noopener noreferrer' }

const monthYear = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' })

// Upcoming items (from profile.ts) first, then published Medium articles, newest first.
const writing = [
  ...profile.writing.map(({ title, url, venue, status }) => ({ title, url, meta: `${venue}, ${status.toLowerCase()}` })),
  ...mediumFeed.map(({ title, url, date }) => ({ title, url, meta: monthYear(date) })),
]

export default function About() {
  return (
    <section id="about" data-story="about" data-bp="<About /> · server component" className="story about">
      <div className="head pad">
        <h2>From developer to architect, still writing code</h2>
        {/* eslint-disable-next-line @next/next/no-img-element -- already sized and compressed */}
        <img src="/portrait.webp" alt={profile.name} width={480} height={600} loading="lazy" decoding="async" />
        <div>
          <p>
            I started on enterprise portals in 2007 and moved through integration, cloud platforms and data to AI.{' '}
            <strong>I still build the first version myself when there isn’t one yet.</strong> I also run client workshops, support
            pre-sales, and recruit and mentor engineers.
          </p>
          <a className="more" href="/resume/">
            See the full resume
          </a>
        </div>
      </div>
      <Stage slider="Move through the years" end="Now">
        <Career />
      </Stage>
      <div className="pad">
        <ol className="beats" style={{ '--columns': columns } as CSSProperties}>
          {jobs.map(({ name, period, from }) => (
            <li key={name} data-at={moment(from)}>
              <strong>{name}</strong> {period}
            </li>
          ))}
        </ol>
        <div className="lists">
          <div id="labs">
            <h3>Open source</h3>
            <ul>
              {profile.labs.map(({ name, url, description }) => (
                <li key={name}>
                  <a href={url} {...external} data-goatcounter-click={`lab-${name}`}>
                    {name}
                  </a>
                  <span>{labLines[name] ?? description}</span>
                </li>
              ))}
            </ul>
          </div>
          <div id="writing">
            <h3>Writing</h3>
            <ul>
              {writing.map(({ title, url, meta }) => (
                <li key={title}>
                  {url ? (
                    <a href={url} {...external} data-goatcounter-click="writing-article">
                      {title}
                    </a>
                  ) : (
                    <strong>{title}</strong>
                  )}
                  <span>{meta}</span>
                </li>
              ))}
            </ul>
            <a className="more" href={profile.medium} {...external}>
              More on Medium
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
