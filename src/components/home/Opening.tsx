import { profile } from '@/data/profile'
import { shortStories, stories } from '@/data/stories'
import Stage from '../story/Stage'
import Systems from '../story/drawings/Systems'

export default function Opening() {
  return (
    <section id="top" data-story="opening" data-bp="<Opening /> · server component" className="opening">
      <div className="intro pad">
        <h1>
          I take systems from <span className="idea">first&nbsp;idea</span> to&nbsp;production<i>.</i>
        </h1>
        <div className="lead">
          <p>
            I’m an architect and technology leader in {profile.location}. I shape the product, design the architecture, build the
            first version myself, and scale it into something many teams can use.
          </p>
          <div className="actions">
            <a className="btn btn-main" href={`mailto:${profile.email}`} data-goatcounter-click="hero-email">
              Email me
            </a>
            <a className="btn" href="/resume/" data-goatcounter-click="hero-resume">
              Resume
            </a>
          </div>
        </div>
      </div>
      <Stage slider="Move from idea to running" end="Running">
        <Systems />
      </Stage>
      <div className="pad">
        <ol className="beats">
          {[...stories, ...shortStories].map(({ slug, teaser }) => (
            <li key={slug} data-at={teaser.at}>
              <a href={`#work-${slug}`}>{teaser.text}</a>
            </li>
          ))}
        </ol>
        <p className="key">An outline is still an idea. Solid means it’s running. Drag the orange handle to move through each story.</p>
      </div>
    </section>
  )
}
