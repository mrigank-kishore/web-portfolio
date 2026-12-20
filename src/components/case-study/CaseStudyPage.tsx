import type { ReactNode } from 'react'
import { caseStudies, type CaseStudy } from '@/data/case-studies'
import { profile } from '@/data/profile'
import { getStory } from '@/data/stories'
import Page from '../site/Page'
import StoryDrawing, { Captions } from '../story/StoryDrawing'
import StoryPlayer from '../story/StoryPlayer'
import { Symbols } from '../story/drawings/kit'
import Diagram from './Diagram'
import './case-study.css'

/** The project's own story: the title, then the drawing from the home page. */
function Opening({ study }: { study: CaseStudy }) {
  const story = getStory(study.slug)
  const long = story.beats.length > 0
  const area = profile.projects.find(({ slug }) => slug === study.slug)?.pillar
  const label = profile.pillars.find(({ id }) => id === area)?.title

  const title = (
    <div>
      <p className="trail">
        <a href="/#work">All work</a>
        <span>Case study{label && `: ${label}`}</span>
      </p>
      <h1>{study.title}</h1>
    </div>
  )
  const summary = (
    <div>
      <p>{study.summary}</p>
      <p className="when">
        {study.setting} · <span>{study.period}</span>
      </p>
    </div>
  )

  return long ? (
    <section id={`work-${story.slug}`} data-story={story.id} data-bp="<Opening /> · drawn at build time" className={`story story-${story.id} case-opening`}>
      <div className="head pad">
        {title}
        {summary}
      </div>
      <StoryDrawing story={story} />
      <Captions story={story} />
    </section>
  ) : (
    <section id={`work-${story.slug}`} data-story={story.id} data-bp="<Opening /> · drawn at build time" className="case-opening case-beside pad">
      <div className="words">
        {title}
        {summary}
      </div>
      <div className="short">
        <StoryDrawing story={story} />
      </div>
    </section>
  )
}

function Part({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2>{title}</h2>
      {children}
    </section>
  )
}

/** A list with the site's own marks: an outline for what was still open, solid for what was built. */
function Marked({ items, as }: { items: string[]; as: 'open' | 'built' | 'running' }) {
  return (
    <ul className={`marked ${as}`}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

export default function CaseStudyPage({ study }: { study: CaseStudy }) {
  const others = caseStudies.filter(({ slug }) => slug !== study.slug)

  return (
    <Page>
      <Symbols />
      <article>
        <Opening study={study} />

        <dl data-bp="<dl> · outcomes" className="results pad">
          {study.outcomes.map(({ value, label }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value.split(/(?<=→ )/).map((piece) => <span key={piece}>{piece}</span>)}</dd>
            </div>
          ))}
        </dl>

        <div data-bp="<Part /> · context, problem, role" className="parts pad">
          <Part title="Context">
            <p className="large">{study.context}</p>
          </Part>
          <Part title="The problem">
            <Marked items={study.problem} as="open" />
          </Part>
          <Part title="My part">
            <Marked items={study.myPart} as="built" />
          </Part>
        </div>

        <section data-bp="<Diagram /> · plain SVG" className="approach pad">
          <h2>Approach and architecture</h2>
          <Diagram id={study.diagram} caption={study.diagramCaption} />
          <div className={study.approach.length === 3 ? 'steps three' : 'steps'}>
            {study.approach.map(({ heading, body }) => (
              <div key={heading}>
                <h3>{heading}</h3>
                <p>{body}</p>
              </div>
            ))}
          </div>
        </section>

        <div data-bp="<Part /> · outcome, stack" className="parts pad">
          <Part title="Outcome">
            <Marked items={study.results} as="running" />
          </Part>
          <Part title="Stack">
            <div>
              <ul className="dotted stack">
                {study.stack.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              {study.stackNote && <p className="aside">{study.stackNote}</p>}
            </div>
          </Part>
          {study.related && (
            <Part title="Related writing">
              <ul className="links">
                {study.related.map(({ url, label }) => (
                  <li key={url}>
                    <a href={url} target="_blank" rel="noopener noreferrer">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </Part>
          )}
        </div>
      </article>

      <nav aria-labelledby="more-work" data-bp="<nav> · the other case studies" className="more-work pad">
        <h2 id="more-work">More work</h2>
        <ul className="links">
          {others.map(({ slug, title, summary }) => (
            <li key={slug}>
              <a href={`/work/${slug}/`}>{title}</a>
              <span>{summary}</span>
            </li>
          ))}
        </ul>
      </nav>
      <StoryPlayer />
    </Page>
  )
}
