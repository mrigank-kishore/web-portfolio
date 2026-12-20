import type { ReactNode } from 'react'
import type { Story } from '@/data/stories'
import { getCaseStudy } from '@/data/case-studies'
import Stage from './Stage'

/** The link to the case study. Its name is added for screen readers, so the links don't all read the same. */
function StoryLink({ story }: { story: Story }) {
  return (
    <a className="more" href={`/work/${story.slug}/`}>
      {story.link}
      <span className="sr-only">: {getCaseStudy(story.slug)?.title}</span>
    </a>
  )
}

function Telling({ story }: { story: Story }) {
  return (
    <p>
      {story.before} <strong>{story.decision}</strong> {story.after}
    </p>
  )
}

/** One of the three long stories: the headline and the decision, the drawing, then its captions along the line. */
export function LongStory({ story, children }: { story: Story; children: ReactNode }) {
  return (
    <section id={`work-${story.slug}`} data-story={story.id} data-bp={`<LongStory ${story.id} /> · drawn at build time`} className={`story story-${story.id}`}>
      <div className="head pad">
        <h2>{story.title}</h2>
        <div>
          <Telling story={story} />
          <StoryLink story={story} />
        </div>
      </div>
      <Stage slider={story.slider} end={story.end}>
        {children}
      </Stage>
      <div className="below">
        <div className="pad">
          <ol className="beats">
            {story.beats.map((beat) => (
              <li key={beat.at} data-at={beat.at} data-until={beat.until}>
                <button type="button" className={beat.step ? 'numbered' : undefined}>
                  {beat.step && <b>{beat.step}</b>}
                  <span data-text>{beat.text}</span>
                </button>
              </li>
            ))}
          </ol>
          {story.note && <p className="note">{story.note}</p>}
        </div>
      </div>
    </section>
  )
}

/** A short story: a small drawing on the shared line, with the telling under it. */
export function ShortStory({ story, children }: { story: Story; children: ReactNode }) {
  return (
    <article id={`work-${story.slug}`} data-story={story.id} data-bp={`<ShortStory ${story.id} />`} className="short">
      <Stage slider={story.slider} end={story.end}>
        {children}
      </Stage>
      <h3>{story.title}</h3>
      <Telling story={story} />
      <StoryLink story={story} />
    </article>
  )
}
