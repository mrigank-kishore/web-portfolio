import type { Story } from '@/data/stories'
import { getCaseStudy } from '@/data/case-studies'
import StoryDrawing, { Captions } from '../story/StoryDrawing'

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
export function LongStory({ story }: { story: Story }) {
  return (
    <section id={`work-${story.slug}`} data-story={story.id} data-bp={`<LongStory ${story.id} /> · drawn at build time`} className={`story story-${story.id}`}>
      <div className="head pad">
        <h2>{story.title}</h2>
        <div>
          <Telling story={story} />
          <StoryLink story={story} />
        </div>
      </div>
      <StoryDrawing story={story} />
      <Captions story={story} />
    </section>
  )
}

/** A short story: a small drawing on the shared line, with the telling under it. */
export function ShortStory({ story }: { story: Story }) {
  return (
    <article id={`work-${story.slug}`} data-story={story.id} data-bp={`<ShortStory ${story.id} />`} className="short">
      <StoryDrawing story={story} />
      <h3>{story.title}</h3>
      <Telling story={story} />
      <StoryLink story={story} />
    </article>
  )
}
